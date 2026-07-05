import { PFLEGEBERICHT_KATEGORIE_LABEL } from '../domain/types';
import type { PflegeberichtKategorie } from '../domain/types';

export function KategoriePill({ kategorie }: { kategorie: PflegeberichtKategorie }) {
  return <span className={`kategorie-pill kategorie-pill--${kategorie}`}>{PFLEGEBERICHT_KATEGORIE_LABEL[kategorie]}</span>;
}
