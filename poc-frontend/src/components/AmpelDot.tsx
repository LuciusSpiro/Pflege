import type { AmpelStatus } from '../domain/types';

const LABEL: Record<AmpelStatus, string> = {
  gruen: 'Vollständig',
  gelb: 'Prüfen',
  rot: 'Lücke',
};

export function AmpelDot({ status }: { status: AmpelStatus }) {
  return (
    <span className={`ampel-dot ampel-dot--${status}`}>
      <span className="ampel-dot__circle" aria-hidden="true" />
      {LABEL[status]}
    </span>
  );
}
