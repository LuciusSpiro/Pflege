import { useMutation, useQueryClient } from '@tanstack/react-query';
import { pflegeberichtRepository } from '../api/pflegeberichtRepository';
import { usePflegebericht } from '../hooks/queries';
import { PflegeberichtForm } from './PflegeberichtForm';
import { PflegeberichtListe } from './PflegeberichtListe';

export function PflegeberichtTab({ patientId }: { patientId: string }) {
  const queryClient = useQueryClient();
  const { data: eintraege = [], isLoading } = usePflegebericht(patientId);

  const erfassenMutation = useMutation({
    mutationFn: (input: Parameters<typeof pflegeberichtRepository.append>[0]) => pflegeberichtRepository.append(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['pflegebericht', patientId] }),
  });

  return (
    <div className="tab-panel">
      <h3>Pflegebericht erfassen</h3>
      <PflegeberichtForm
        disabled={erfassenMutation.isPending}
        onErfassen={(input) => erfassenMutation.mutate({ patientId, ...input })}
      />

      <h3 className="tab-panel__unterueberschrift">Verlaufsdokumentation</h3>
      {isLoading ? <p>Lade…</p> : <PflegeberichtListe eintraege={eintraege} />}
    </div>
  );
}
