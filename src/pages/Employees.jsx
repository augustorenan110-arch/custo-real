import { useState } from 'react';
import { Plus, Users, Lock } from 'lucide-react';
import { useMe } from '@/hooks/useMe';
import { useEmployees, useCompany } from '@/hooks/useHr';
import { limiteAtingido, mensagemLimite } from '@/lib/plan';
import { Link } from 'react-router-dom';
import { useSuperAdmin } from '@/hooks/useSuperAdmin';
import { Button } from '@/components/ui/button';
import EmployeeForm from '@/components/hr/EmployeeForm';
import EmployeeDetail from '@/components/hr/EmployeeDetail';
import EmployeeRow from '@/components/hr/EmployeeRow';
import RemoveEmployeeDialog from '@/components/hr/RemoveEmployeeDialog';
import TrialCountdown from '@/components/plan/TrialCountdown';


export default function Employees() {
  const { data: me, isLoading: loadingMe } = useMe();
  const { data: employees = [], isLoading } = useEmployees();
  const { data: company } = useCompany();
  const { isSuperAdmin } = useSuperAdmin();
  const [creating, setCreating] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [removendo, setRemovendo] = useState(null);

  if (loadingMe) return <p className="text-sm text-muted-foreground">Carregando…</p>;
  if (me?.role !== 'admin') {
    return <div className="glass rounded-2xl p-6 text-sm text-muted-foreground">Apenas o RH acessa as fichas.</div>;
  }

  const selected = employees.find((e) => e.id === selectedId) || null;
  const ativos = employees.filter((e) => e.active !== false);
  const bloqueado = !!company && limiteAtingido(company, ativos.length) && !isSuperAdmin;

  return (
    <div className="space-y-4">
      <TrialCountdown company={company} usados={ativos.length} />

      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-semibold">
            <Users className="h-6 w-6 text-primary" /> Funcionários
          </h1>
          <p className="text-sm text-muted-foreground">Fichas, rosto, holerite, espelho e gastos.</p>
        </div>
        {!bloqueado && (
          <Button onClick={() => setCreating(true)}>
            <Plus className="h-4 w-4" /> Cadastrar Funcionário
          </Button>
        )}
      </div>

      {bloqueado && (() => {
        const msg = mensagemLimite(company);
        return (
          <div className="glass rounded-2xl border border-warning/40 p-4 text-center">
            <Lock className="mx-auto h-5 w-5 text-warning" />
            <p className="mt-2 text-sm font-semibold text-foreground">{msg?.titulo}</p>
            <p className="mt-1 text-xs text-muted-foreground">{msg?.corpo}</p>
            <Link
              to="/planos"
              className="mt-3 inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary/90"
            >
              Fazer Upgrade
            </Link>
          </div>
        );
      })()}

      {isLoading && <p className="text-sm text-muted-foreground">Carregando…</p>}
      {!isLoading && employees.length === 0 && (
        <div className="glass rounded-2xl p-6 text-center text-sm text-muted-foreground">
          Nenhum funcionário ainda. Cadastre o primeiro.
        </div>
      )}

      <div className="grid gap-3">
        {employees.map((e) => (
          <EmployeeRow key={e.id} employee={e} onOpen={setSelectedId} onRemove={setRemovendo} />
        ))}
      </div>

      <EmployeeForm open={creating && !bloqueado} onOpenChange={setCreating} units={company?.units || []} />
      <EmployeeDetail employee={selected} onClose={() => setSelectedId(null)} />

      <RemoveEmployeeDialog
        employee={removendo}
        open={!!removendo}
        onOpenChange={(open) => !open && setRemovendo(null)}
        onRemoved={(id) => {
          if (selectedId === id) setSelectedId(null);
          setRemovendo(null);
        }}
      />

    </div>
  );
}