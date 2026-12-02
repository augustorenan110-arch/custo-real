import { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, XCircle, Loader2, MapPin, ExternalLink } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import CameraCapture from '@/components/hr/CameraCapture';
import { getPositionBoa, reverseGeocode, mapsUrl } from '@/lib/geo';

const KIND_LABEL = {
  entrada: 'Entrada',
  intervalo_inicio: 'Início do intervalo',
  intervalo_fim: 'Fim do intervalo',
  saida: 'Saída',
};

export default function PunchPanel({ employee, defaultKind = 'entrada' }) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [kind, setKind] = useState(defaultKind);
  // Localização travada: capturada UMA ÚNICA VEZ ao abrir a tela. Nunca re-buscada.
  const [loc, setLoc] = useState(null);
  const queryClient = useQueryClient();

  // Captura a localização + endereço uma só vez (ao montar). Reusa sempre a mesma.
  useEffect(() => {
    let active = true;
    setLoc({ loading: true });
    (async () => {
      const pos = await getPositionBoa();
      if (!active) return;
      if (!pos) { setLoc(null); return; }
      const addr = await reverseGeocode(pos.lat, pos.lng);
      if (!active) return;
      setLoc({
        lat: pos.lat,
        lng: pos.lng,
        accuracy: pos.accuracy,
        rua: addr?.rua || '',
        bairro: addr?.bairro || '',
        cidade_uf: addr?.cidade_uf || '',
        endereco: addr?.endereco || `Lat ${pos.lat.toFixed(5)}, Lng ${pos.lng.toFixed(5)}`,
        lowGps: pos.accuracy > 50,
      });
    })();
    return () => { active = false; };
  }, []);

  async function punch(file) {
    setBusy(true);
    setResult(null);
    try {
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
      // Usa SEMPRE a localização travada. Não chama getPosition de novo aqui.
      const lat = loc?.lat ?? null;
      const lng = loc?.lng ?? null;
      const accuracy = loc?.accuracy ?? null;
      const { data } = await base44.functions.invoke('punchClock', {
        employee_id: employee.id,
        selfie_uri: file_uri,
        lat,
        lng,
        kind,
        accuracy,
      });
      setResult({
        ...data,
        hasLocation: !!loc,
        lat,
        lng,
        accuracy,
        // Mesmo endereço da tela inicial (travado). Nunca busca de novo.
        rua: loc?.rua || '',
        bairro: loc?.bairro || '',
        cidade_uf: loc?.cidade_uf || '',
        endereco: loc?.endereco || '',
      });
      queryClient.invalidateQueries({ queryKey: ['timeEntries'] });
    } catch (e) {
      const motivo = e?.response?.data?.error || '';
      const rostoNaoReconhecido =
        /rosto|face|reconhec|confian|match|semelh/i.test(motivo) || e?.code === 'face_not_recognized';
      setResult({
        accepted: false,
        reason: rostoNaoReconhecido
          ? 'Rosto não reconhecido, tente novamente.'
          : motivo || 'Não foi possível registrar o ponto.',
      });
    } finally {
      setBusy(false);
    }
  }

  if (busy) {
    return (
      <div className="flex flex-col items-center gap-3 py-12 text-sm text-muted-foreground">
        <Loader2 className="h-7 w-7 animate-spin text-primary" />
        Conferindo o rosto…
      </div>
    );
  }

  if (result) {
    const ok = result.accepted;
    const temEndereco = result.hasLocation && (result.endereco || result.rua);
    return (
      <div className="space-y-4 text-center">
        {ok ? <CheckCircle2 className="mx-auto h-14 w-14 text-success" /> : <XCircle className="mx-auto h-14 w-14 text-destructive" />}
        <div>
          <p className="font-display text-xl font-semibold">
            {ok ? `${KIND_LABEL[result.kind] || result.kind} registrada` : 'Ponto não registrado'}
          </p>
          {ok && (
            <p className="text-sm text-muted-foreground">
              {new Date(result.punched_at).toLocaleTimeString('pt-BR')} · confiança {result.confidence}%
            </p>
          )}
          {result.reason && <p className="mt-1 text-xs text-muted-foreground">{result.reason}</p>}
        </div>

        {ok && result.hasLocation && result.lat != null && (
          <div className="rounded-2xl border border-success/30 bg-success/10 p-4 text-left">
            <p className="flex items-center gap-2 text-sm font-bold text-success">
              <MapPin className="h-4 w-4" /> Localização registrada
            </p>
            <dl className="mt-2 space-y-1 break-words text-xs text-foreground/80">
              <div>
                <span className="text-muted-foreground">Rua: </span>
                {result.rua || 'Endereço da captura inicial'}
              </div>
              <div>
                <span className="text-muted-foreground">Bairro - Cidade/UF: </span>
                {[result.bairro, result.cidade_uf].filter(Boolean).join(' - ') || 'Endereço da captura inicial'}
              </div>
              <div>
                <span className="text-muted-foreground">Precisão: </span>
                {result.accuracy != null ? `${result.accuracy} metros` : 'Endereço da captura inicial'}
              </div>
            </dl>
            {result.accuracy != null && result.accuracy > 50 && (
              <p className="mt-2 text-xs font-semibold text-warning">⚠ Ligue o GPS para localização exata</p>
            )}
            <a
              href={mapsUrl(result.lat, result.lng)}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
            >
              <ExternalLink className="h-4 w-4" /> Ver no Mapa
            </a>
          </div>
        )}

        {ok && !result.hasLocation && (
          <p className="text-xs text-warning">Localização não autorizada — ponto sem local.</p>
        )}

        <button onClick={() => setResult(null)} className="text-sm text-primary hover:underline">
          {ok ? 'Concluir' : 'Tentar de novo'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {loc && (
        <div className="rounded-2xl border border-border bg-white/5 p-3 text-left">
          <p className="flex items-center gap-2 text-xs font-semibold">
            <MapPin className="h-4 w-4 text-primary" /> Você está em:
          </p>
          {loc.loading ? (
            <p className="mt-1 text-xs text-muted-foreground">Buscando endereço...</p>
          ) : (
            <p className="mt-1 break-words text-xs text-foreground/80">{loc.endereco || 'Endereço da captura inicial'}</p>
          )}
          {loc.accuracy != null && (
            <p className="mt-1 text-xs text-muted-foreground">Precisão: {loc.accuracy}m</p>
          )}
          {loc.lowGps && (
            <p className="mt-1 text-xs font-medium text-warning">⚠ Ligue o GPS para localização exata</p>
          )}
        </div>
      )}
      <div className="grid grid-cols-2 gap-2">
        {['entrada', 'intervalo_inicio', 'intervalo_fim', 'saida'].map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
              kind === k
                ? 'border-primary bg-primary/15 text-primary'
                : 'border-white/10 bg-white/5 text-foreground/70 hover:text-foreground'
            }`}
          >
            {KIND_LABEL[k]}
          </button>
        ))}
      </div>
      <CameraCapture onCapture={punch} label={`Tirar selfie e registrar ${KIND_LABEL[kind].toLowerCase()}`} />
    </div>
  );
}