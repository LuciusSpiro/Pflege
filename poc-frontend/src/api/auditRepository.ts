import { v4 as uuid } from 'uuid';
import type { AuditEventType, AuditLogEintrag } from '../domain/types';
import { delay, delayCompute, readCollection, writeCollection } from './localDb';

const COLLECTION = 'audit_log';

// Bewusst als "append-only" gebaut: es gibt kein update()/delete(), nur
// append() und Lesezugriffe. Das spiegelt die AI-Act-Anforderung aus
// Art. 12 (Ereignisprotokollierung) und Art. 26 (Aufbewahrungspflicht durch
// den Betreiber) – siehe docs/CareConnect_Bewertung_und_PoC-Konzept.md, 3.6.
export const auditRepository = {
  async listAll(): Promise<AuditLogEintrag[]> {
    return delayCompute(() => [...readCollection<AuditLogEintrag>(COLLECTION)].sort((a, b) => b.timestamp.localeCompare(a.timestamp)));
  },
  async listByPatient(patientId: string): Promise<AuditLogEintrag[]> {
    return delayCompute(() =>
      readCollection<AuditLogEintrag>(COLLECTION)
        .filter((e) => e.patientId === patientId)
        .sort((a, b) => b.timestamp.localeCompare(a.timestamp)),
    );
  },
  async append(eintrag: {
    typ: AuditEventType;
    patientId: string;
    akteur: string;
    details: Record<string, unknown>;
  }): Promise<AuditLogEintrag> {
    const items = readCollection<AuditLogEintrag>(COLLECTION);
    const neu: AuditLogEintrag = {
      id: uuid(),
      timestamp: new Date().toISOString(),
      ...eintrag,
    };
    writeCollection(COLLECTION, [...items, neu]);
    return delay(neu, 50);
  },
};
