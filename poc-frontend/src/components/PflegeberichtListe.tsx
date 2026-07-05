import type { PflegeberichtEintrag } from '../domain/types';
import { KategoriePill } from './KategoriePill';

export function PflegeberichtListe({ eintraege }: { eintraege: PflegeberichtEintrag[] }) {
  if (eintraege.length === 0) {
    return <p className="hinweis-leer">Noch keine Berichtseinträge vorhanden.</p>;
  }

  return (
    <ul className="pflegebericht-liste">
      {eintraege.map((eintrag) => (
        <li key={eintrag.id} className="pflegebericht-liste__item">
          <div className="pflegebericht-liste__kopf">
            <KategoriePill kategorie={eintrag.kategorie} />
            <span className="pflegebericht-liste__zeit">{new Date(eintrag.timestamp).toLocaleString('de-DE')}</span>
          </div>
          <p className="pflegebericht-liste__text">{eintrag.text}</p>
          <span className="pflegebericht-liste__ersteller">– {eintrag.erstellerKuerzel}</span>
        </li>
      ))}
    </ul>
  );
}
