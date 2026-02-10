import {
  FileText,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink,
} from "lucide-react"; // Usando Lucide para iconos limpios

const InvoiceTable = () => {
  const invoices = [
    {
      id: "FAC-2026-001",
      client: "Nexus Store Corp",
      amount: "$1,250.00",
      status: "Aceptado",
      date: "Hoy, 10:45 AM",
    },
    {
      id: "FAC-2026-002",
      client: "Inversiones Tech",
      amount: "$840.50",
      status: "Rechazado",
      date: "Hoy, 09:15 AM",
    },
    {
      id: "FAC-2026-003",
      client: "Suministros Global",
      amount: "$2,100.00",
      status: "En Proceso",
      date: "Ayer, 04:30 PM",
    },
    {
      id: "FAC-2026-004",
      client: "Logística Express",
      amount: "$450.00",
      status: "Aceptado",
      date: "Ayer, 02:20 PM",
    },
  ];

  const getStatusStyles = (status) => {
    switch (status) {
      case "Aceptado":
        return {
          bg: "bg-emerald-50",
          text: "text-emerald-700",
          icon: <CheckCircle2 size={16} />,
        };
      case "Rechazado":
        return {
          bg: "bg-red-50",
          text: "text-red-700",
          icon: <XCircle size={16} />,
        };
      case "En Proceso":
        return {
          bg: "bg-amber-50",
          text: "text-amber-700",
          icon: <Clock size={16} />,
        };
      default:
        return {
          bg: "bg-gray-50",
          text: "text-gray-700",
          icon: <FileText size={16} />,
        };
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
          Últimas Facturas Transmitidas
        </h3>
        <button className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors">
          Ver todas
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
              <th className="px-6 py-3">Folio / Cliente</th>
              <th className="px-6 py-3">Monto</th>
              <th className="px-6 py-3">Estado</th>
              <th className="px-6 py-3 text-right">Acción</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {invoices.map((inv) => {
              const style = getStatusStyles(inv.status);
              return (
                <tr
                  key={inv.id}
                  className="hover:bg-slate-50/30 transition-colors group"
                >
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-800">
                        {inv.id}
                      </span>
                      <span className="text-xs text-slate-400">
                        {inv.client}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">
                    {inv.amount}
                  </td>
                  <td className="px-6 py-4">
                    <div
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold ${style.bg} ${style.text}`}
                    >
                      {style.icon}
                      {inv.status}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                      <ExternalLink size={18} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceTable;
