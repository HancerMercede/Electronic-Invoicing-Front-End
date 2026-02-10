import { useState } from "react";
import {
  FileText,
  Search,
  Download,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  Clock,
  Filter,
  FileDown,
  LayoutGrid,
} from "lucide-react";
import { invoicesMock } from "../MockData/Invoice";

const InvoiceListManager = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Helper para el estilo de estados (Basado en InvoiceStatus Enum)
  const getStatusConfig = (status: number) => {
    const configs = {
      1: {
        label: "Borrador",
        css: "bg-slate-100 text-slate-500 border-slate-200",
        icon: <FileText size={12} />,
      },
      2: {
        label: "Enviado",
        css: "bg-blue-50 text-blue-600 border-blue-100",
        icon: <Clock size={12} />,
      },
      3: {
        label: "Aceptado",
        css: "bg-emerald-50 text-emerald-600 border-emerald-100",
        icon: <CheckCircle2 size={12} />,
      },
      4: {
        label: "Rechazado",
        css: "bg-rose-50 text-rose-600 border-rose-100",
        icon: <AlertCircle size={12} />,
      },
    };
    return configs[status as keyof typeof configs] || configs[1];
  };

  const filteredInvoices = invoicesMock.filter((invoice) => {
    const search = searchTerm.toLowerCase();
    return (
      invoice.ecf.toLowerCase().includes(search) ||
      invoice.customerName?.toLowerCase().includes(search) ||
      invoice.customerRnc?.includes(search)
    );
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-DO", {
      style: "currency",
      currency: "DOP",
      minimumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto px-6 py-8">
      {/* Contenedor Principal con el estilo Nexus.Store */}
      <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-white flex flex-col overflow-hidden">
        {/* Toolbar Superior */}
        <div className="p-8 pb-6 bg-slate-50/30 border-b border-slate-50 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="p-2 bg-blue-600 rounded-lg text-white">
                <LayoutGrid size={14} />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
                Gestión de Comprobantes
              </h3>
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase ml-10">
              Explorador de facturación electrónica e-CF
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Buscador Dinámico */}
            <div className="relative group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors"
                size={16}
              />
              <input
                type="text"
                placeholder="Buscar por eCF, RNC o Cliente..."
                className="pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/10 w-full sm:w-72 transition-all shadow-sm"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 text-[10px] font-black uppercase text-slate-600 rounded-2xl hover:bg-slate-50 transition-all shadow-sm">
              <Filter size={14} /> Filtrar
            </button>

            <button className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-[10px] font-black uppercase text-white rounded-2xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20">
              <FileDown size={14} /> Exportar
            </button>
          </div>
        </div>

        {/* Listado de Facturas */}
        <div className="overflow-x-auto px-6 py-4">
          <table className="w-full text-left border-separate border-spacing-y-3">
            <thead>
              <tr className="text-[9px] uppercase text-slate-400 font-black tracking-[2px]">
                <th className="px-6 py-2">Información del eCF</th>
                <th className="px-6 py-2 text-center">Fecha Emisión</th>
                <th className="px-6 py-2">Receptor (RNC)</th>
                <th className="px-6 py-2 text-right">Total Neto</th>
                <th className="px-6 py-2 text-center">Estado</th>
                <th className="px-6 py-2 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.length > 0 &&
                filteredInvoices.map((invoice) => {
                  const status = getStatusConfig(invoice.status);
                  return (
                    <tr key={invoice.id} className="group transition-all">
                      {/* eCF ID */}
                      <td className="px-6 py-4 bg-slate-50/50 group-hover:bg-blue-50/30 rounded-l-[1.5rem] border-y border-l border-slate-100/50 transition-all">
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col">
                            <span className="text-xs font-black text-slate-800 font-mono tracking-tight">
                              {invoice.ecf}
                            </span>
                            <span className="text-[9px] font-bold text-blue-500 uppercase italic">
                              ID: {invoice.indicatorId}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Fecha */}
                      <td className="px-6 py-4 bg-slate-50/50 group-hover:bg-blue-50/30 border-y border-slate-100/50 text-center">
                        <span className="text-[11px] font-bold text-slate-500">
                          {new Date(invoice.issuedAt).toLocaleDateString(
                            "es-DO",
                          )}
                        </span>
                      </td>

                      {/* Cliente */}
                      <td className="px-6 py-4 bg-slate-50/50 group-hover:bg-blue-50/30 border-y border-slate-100/50">
                        <div className="flex flex-col">
                          <span className="text-xs font-black text-slate-700 uppercase truncate max-w-[180px]">
                            {invoice.customerName}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {invoice.customerRnc}
                          </span>
                        </div>
                      </td>

                      {/* Monto con Tax Detail en Tooltip potencial */}
                      <td className="px-6 py-4 bg-slate-50/50 group-hover:bg-blue-50/30 border-y border-slate-100/50 text-right">
                        <div className="flex flex-col items-end">
                          <span className="text-xs font-black text-slate-900">
                            {formatCurrency(invoice.totalAmount)}
                          </span>
                          <span className="text-[8px] font-bold text-slate-400 uppercase">
                            ITBIS: {formatCurrency(invoice.taxAmount)}
                          </span>
                        </div>
                      </td>

                      {/* Status Badge */}
                      <td className="px-6 py-4 bg-slate-50/50 group-hover:bg-blue-50/30 border-y border-slate-100/50 text-center">
                        <div className="flex justify-center">
                          <span
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter border ${status.css}`}
                          >
                            {status.icon}
                            {status.label}
                          </span>
                        </div>
                      </td>

                      {/* Botones de acción específicos para Gestión */}
                      <td className="px-6 py-4 bg-slate-50/50 group-hover:bg-blue-50/30 rounded-r-[1.5rem] border-y border-r border-slate-100/50 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            title="Descargar PDF"
                            className="p-2 text-slate-400 hover:text-blue-600 transition-all"
                          >
                            <Download size={15} />
                          </button>
                          <button
                            title="Ver Detalles"
                            className="p-2 text-slate-400 hover:text-slate-900 transition-all"
                          >
                            <ExternalLink size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InvoiceListManager;
