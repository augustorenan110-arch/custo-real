import { useMemo } from 'react';
import { CalendarDays, Clock, TrendingUp, TrendingDown, CalendarCheck, AlertTriangle, Ban } from 'lucide-react';
import { useMeuFuncionario } from '@/hooks/useMeuFuncionario';
import { useTimeEntries, useFaltas, useCompany } from '@/hooks/useHr';
import { buildTimesheet, fmtMinutes } from '@/lib/timesheet';

const mesAtual = () => new Date().toISOString().slice(0, 7);
const hojeISO = () => new Date().toISOString().slice(0, 10);

const DOW = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
const MES_NOME = (m) =>
  new Date(`${m}-01T12:00:00`).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

export default function MeuRotina() {
  const { funcionario } = useMeuFuncionario();
  const { data: company } = useCompany();
  const mes = mesAtual();
  const { data: entries = [] } = useTimeEntries(funcionario?.id, mes);
  const { data: faltas = [] } = useFaltas(funcionario?.id, mes);

  const jornada = Number(company?.workday_hours) || 8;
  const inicio = company?.entry_time || '08:00';
  const saida = company?.exit_time || '18:00';
  const workDays = company?.work_days === 'seg_sab' ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5];

  const sheet = useMemo(
    () => buildTimesheet(entries, mes, jornada, inicio),
    [entries, mes, jornada, inicio],
  );

  // Status por dia do mês atual.
  const faltasDias = useMemo(() => new Set(faltas.map((f) => f.data)), [faltas]);
  const statusDoDia = (day) => {
    const tem = entries.some((e) => e.day === day);
    if (tem) {
      const row = sheet.rows.find((r) => r.day === day);
      return row && row.lateMin > 0 ? 'atraso' : 'presente';
    }
    const d = new Date(`${day}T12:00:00`).getDay();
    if (!workDays.includes(d)) return 'folga';
    if (day < hojeISO() || faltasDias.has(day)) return 'falta';
    return 'futuro';
  };

  // Banco de horas do mês: trabalhado - previsto (dias úteis até hoje * jornada).
  const diasUteisAteHoje = useMemo(() => {
    const [ano, m] = mes.split('-').map(Number);
    const hoje = hojeISO();
    let n = 0;
    const total = new Date(ano, m, 0).getDate();
    for (let d = 1; d <= total; d++) {
      const iso = `${mes}-${String(d).padStart(2, '0')}`;
      const dow = new Date(`${iso}T12:00:00`).getDay();
      if (workDays.includes(dow) && iso <= hoje) n++;
    }
    return n;
  }, [mes, workDays]);
  const previstoMin = diasUteisAteHoje * jornada * 60;
  const bancoMin = Math.round(sheet.worked - previstoMin);

  // Grade do mês.
  const [ano, m] = mes.split('-').map(Number);
  const diasNoMes = new Date(ano, m, 0).getDate();
  const offset = new Date(ano, m - 1, 1).getDay();
  const celulas = [];
  for (let i = 0; i < offset; i++) celulas.push(null);
  for (let d = 1; d <= diasNoMes; d++) celulas.push(`${mes}-${String(d).padStart(2, '0')}`);

  const cor = {
    presente: 'bg-success/20 text-success border-success/40',
    atraso: 'bg-warning/20 text-warning border-warning/40',
    falta: 'bg-destructive/20 text-destructive border-destructive/40',
    folga: 'bg-white/5 text-muted-foreground border-white/10',
    futuro: 'bg-white/5 text-muted-foreground/50 border-white/10',
  };

  const diasTrabalhados = sheet.rows.length;
  const totalFaltas = faltas.length;
  const totalAtrasos = sheet.rows.filter((r) => r.lateMin > 0).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-semibold">
          <CalendarDays className="h-6 w-6 text-primary" /> Minha rotina
        </h1>
        <p className="text-sm text-muted-foreground">Seu espelho de ponto, escala e banco de horas do mês.</p>
      </div>

      {/* Escala de hoje + banco de horas */}
      <div className="grid grid-cols-2 gap-3">
        <div className="glass rounded-2xl p-4">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-4 w-4 text-primary" /> Sua escala hoje
          </p>
          <p className="mt-1 text-lg font-bold">{inicio} às {saida}</p>
          <p className="text-xs text-muted-foreground">{jornada}h por dia</p>
        </div>
        <div className="glass rounded-2xl p-4">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            {bancoMin >= 0 ? (
              <TrendingUp className="h-4 w-4 text-success" />
            ) : (
              <TrendingDown className="h-4 w-4 text-destructive" />
            )}{' '}
            Banco de horas
          </p>
          <p
            className={`mt-1 text-lg font-bold ${
              bancoMin >= 0 ? 'text-success' : 'text-destructive'
            }`}
          >
            {bancoMin >= 0 ? '+' : '-'}
            {fmtMinutes(Math.abs(bancoMin))}
          </p>
          <p className="text-xs text-muted-foreground">Saldo até hoje</p>
        </div>
      </div>

      {/* Resumo do mês */}
      <div className="glass rounded-2xl p-4">
        <p className="text-sm font-medium">Resumo de {MES_NOME(mes)}</p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <ResumoItem icon={CalendarCheck} label="Dias trabalhados" value={diasTrabalhados} cor="text-success" />
          <ResumoItem icon={Ban} label="Faltas" value={totalFaltas} cor="text-destructive" />
          <ResumoItem icon={AlertTriangle} label="Atrasos" value={totalAtrasos} cor="text-warning" />
          <ResumoItem icon={Clock} label="Horas extras" value={fmtMinutes(sheet.extra)} cor="text-primary" />
        </div>
      </div>

      {/* Calendário */}
      <div className="glass rounded-2xl p-4">
        <p className="text-sm font-medium capitalize">{MES_NOME(mes)}</p>
        <div className="mt-3 grid grid-cols-7 gap-1.5 text-center text-[10px] text-muted-foreground">
          {DOW.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-7 gap-1.5">
          {celulas.map((day, i) => {
            if (!day) return <span key={`b${i}`} />;
            const st = statusDoDia(day);
            const n = Number(day.slice(-2));
            return (
              <div
                key={day}
                className={`grid h-9 place-items-center rounded-lg border text-xs font-semibold ${cor[st]}`}
                title={st}
              >
                {n}
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-muted-foreground">
          <Legenda cor="bg-success/30" label="Presente" />
          <Legenda cor="bg-warning/30" label="Atraso" />
          <Legenda cor="bg-destructive/30" label="Falta" />
          <Legenda cor="bg-white/10" label="Folga / futuro" />
        </div>
      </div>
    </div>
  );
}

function ResumoItem({ icon: Icon, label, value, cor }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
      <Icon className={`mx-auto h-4 w-4 ${cor}`} strokeWidth={1.8} />
      <p className="mt-1 text-lg font-bold">{value}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
  );
}

function Legenda({ cor, label }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`h-2.5 w-2.5 rounded ${cor}`} /> {label}
    </span>
  );
}