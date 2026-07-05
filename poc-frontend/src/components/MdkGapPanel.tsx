import type { MdkLueckenpruefung } from '../domain/types';
import { AmpelDot } from './AmpelDot';

export function MdkGapPanel({ pruefung }: { pruefung: MdkLueckenpruefung }) {
  const anzahl = { gruen: 0, gelb: 0, rot: 0 };
  for (const k of pruefung.kriterien) anzahl[k.status] += 1;

  return (
    <div className="mdk-panel">
      <div className="mdk-panel__summary">
        <AmpelDot status="gruen" /> {anzahl.gruen}
        <AmpelDot status="gelb" /> {anzahl.gelb}
        <AmpelDot status="rot" /> {anzahl.rot}
        <span className="mdk-panel__timestamp">
          Geprüft am {new Date(pruefung.durchgefuehrtAm).toLocaleString('de-DE')}
        </span>
      </div>
      <ul className="mdk-panel__liste">
        {pruefung.kriterien.map((k) => (
          <li key={k.id} className="mdk-panel__item">
            <AmpelDot status={k.status} />
            <div>
              <strong>{k.bezeichnung}</strong>
              <p>{k.hinweis}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
