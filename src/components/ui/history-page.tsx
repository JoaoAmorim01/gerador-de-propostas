import { Button } from "./button";

interface HistoryItem {
  id: number;
  clientName: string;
  total: number;
  status: "Aprovada" | "Enviada" | "Rejeitada";
  date: string;
}

interface HistoryPageProps {
  history: HistoryItem[];
  formatCurrency: (value: number) => string;
  onEdit: (id: number) => void;
  onPromptDelete: (id: number) => void;
}

const statusColors = {
  Aprovada: "bg-green-200 text-green-800",
  Enviada: "bg-blue-200 text-blue-800",
  Rejeitada: "bg-red-200 text-red-800",
};

export function HistoryPage({ history, formatCurrency, onEdit, onPromptDelete }: HistoryPageProps) {
  return (
    <section>
      <h1 className="font-bebas text-5xl uppercase tracking-wider">
        Histórico de Propostas
      </h1>
      <p className="mt-2 text-lg text-text-dark/80">
        Visualize todas as propostas enviadas, aprovadas e rejeitadas.
      </p>

      <div className="mt-10 overflow-x-auto rounded-lg border-4 border-text-dark bg-card-papiro p-4 shadow-lg">
        <table className="w-full min-w-[600px] text-left">
          <thead>
            <tr className="border-b-2 border-text-dark/20 font-bebas text-2xl uppercase tracking-wider">
              <th className="p-4">Cliente</th>
              <th className="p-4">Data</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Total</th>
              <th className="p-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id} className="border-b border-text-dark/10">
                <td className="p-4 font-semibold">{item.clientName}</td>
                <td className="p-4">{new Date(item.date).toLocaleDateString("pt-BR")}</td>
                <td className="p-4">
                  <span className={`rounded-full px-3 py-1 text-sm font-semibold ${statusColors[item.status]}`}>{item.status}</span>
                </td>
                <td className="p-4 text-right font-mono">{formatCurrency(item.total)}</td>
                <td className="flex justify-end gap-2 p-4">
                  <Button className="h-8 w-auto px-3 text-sm" onClick={() => onEdit(item.id)}>
                    Editar
                  </Button>
                  <Button variant="destructive" className="h-8 w-auto px-3 text-sm" onClick={() => onPromptDelete(item.id)}>
                    Excluir
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}