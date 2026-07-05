interface AiBadgeProps {
  modell?: string;
}

// Sichtbare KI-Kennzeichnung jedes generierten Vorschlags – Umsetzung der
// Transparenzpflicht aus Art. 13 AI Act direkt im UI-Baustein, nicht nur als
// Text irgendwo auf der Seite.
export function AiBadge({ modell }: AiBadgeProps) {
  return (
    <span className="ai-badge" title={modell ? `Erzeugt von: ${modell}` : undefined}>
      KI-Vorschlag
    </span>
  );
}
