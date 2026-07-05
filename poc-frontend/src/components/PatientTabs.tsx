export type PatientTabKey = 'uebersicht' | 'pflegebericht' | 'medikamente' | 'pflegeplanung' | 'mdk';

const TABS: { key: PatientTabKey; label: string }[] = [
  { key: 'uebersicht', label: 'Übersicht' },
  { key: 'pflegebericht', label: 'Pflegebericht' },
  { key: 'medikamente', label: 'Medikamente' },
  { key: 'pflegeplanung', label: 'Pflegeplanung' },
  { key: 'mdk', label: 'MDK-Prüfung' },
];

export function PatientTabs({ aktiv, onWechseln }: { aktiv: PatientTabKey; onWechseln: (tab: PatientTabKey) => void }) {
  return (
    <div className="patient-tabs">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          type="button"
          className={aktiv === tab.key ? 'patient-tabs__item patient-tabs__item--aktiv' : 'patient-tabs__item'}
          onClick={() => onWechseln(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
