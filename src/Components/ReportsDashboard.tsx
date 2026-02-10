import {
  BarChart3,
  PieChart,
  ArrowUpRight,
  Calendar,
  Download,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { invoicesMock } from "../MockData/Invoice";

const ReportsAnalyticsManager = () => {
  // Trazabilidad con los KPIs del Dashboard (Imagen)
  const stats = {
    totalFacturado: invoicesMock.reduce((acc, inv) => acc + inv.totalAmount, 0),
    totalEmitidas: invoicesMock.length,
    pendientes: invoicesMock.filter((inv) => inv.status === 2).length, // Status 2 = Enviado/Pendiente
    vencidas: invoicesMock.filter(
      (inv) => inv.expirationDate && new Date(inv.expirationDate) < new Date(),
    ).length,
    aceptadas: invoicesMock.filter((inv) => inv.status === 3).length,
    rechazadas: invoicesMock.filter((inv) => inv.status === 4).length,
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-DO", {
      style: "currency",
      currency: "DOP",
    }).format(amount);
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto px-6 py-8 space-y-6">
      {/* Header con Filtros de Trazabilidad */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-[2rem] border border-slate-50 shadow-sm">
        <div>
          <h2 className="text-lg font-black text-slate-900 tracking-tight">
            Análisis de Facturación
          </h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Sincronizado con Dashboard Principal
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-50 text-[10px] font-black uppercase text-slate-500 rounded-xl hover:bg-slate-100 transition-all flex items-center gap-2">
            <Calendar size={14} /> Enero - Febrero 2026
          </button>
          <button className="px-4 py-2 bg-blue-600 text-[10px] font-black uppercase text-white rounded-xl hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20">
            <Download size={14} /> Exportar Reporte
          </button>
        </div>
      </div>

      {/* Grid de KPIs - Espejo del Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Facturado (Misma data que el Dashboard) */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-white shadow-xl shadow-slate-200/40 relative overflow-hidden group">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-1">
            Total Facturado Acumulado
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            {formatCurrency(stats.totalFacturado)}
          </h3>
          <div className="mt-4 flex items-center gap-1 text-emerald-500 font-bold text-[10px]">
            <ArrowUpRight size={12} /> +15.8% este mes
          </div>
          <div className="absolute -right-4 -bottom-4 text-blue-50/50 group-hover:text-blue-50 transition-colors">
            <BarChart3 size={80} />
          </div>
        </div>

        {/* Facturas Vencidas (Alerta del Dashboard) */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-white shadow-xl shadow-slate-200/40 border-l-4 border-l-rose-500">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-1">
            Alertas: Vencidas
          </p>
          <h3 className="text-2xl font-black text-rose-600">
            {stats.vencidas}
          </h3>
          <p className="mt-4 text-[10px] font-bold text-rose-400 uppercase tracking-tighter flex items-center gap-1">
            <AlertTriangle size={12} /> Requieren atención inmediata
          </p>
        </div>

        {/* Distribución de e-CF */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-white shadow-xl shadow-slate-200/40">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-1">
            Tasa de Aceptación DGII
          </p>
          <h3 className="text-2xl font-black text-slate-900">
            {((stats.aceptadas / stats.totalEmitidas) * 100).toFixed(1)}%
          </h3>
          <div className="mt-4 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
            <div
              className="bg-emerald-500 h-full"
              style={{ width: "75%" }}
            ></div>
            <div className="bg-rose-500 h-full" style={{ width: "10%" }}></div>
            <div className="bg-amber-500 h-full" style={{ width: "15%" }}></div>
          </div>
        </div>

        {/* Pendientes de Transmisión */}
        <div className="bg-white p-6 rounded-[2.5rem] border border-white shadow-xl shadow-slate-200/40">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-1">
            Pendientes de Envío
          </p>
          <h3 className="text-2xl font-black text-amber-600">
            {stats.pendientes}
          </h3>
          <p className="mt-4 text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
            <Clock size={12} /> Sincronización en curso
          </p>
        </div>
      </div>

      {/* Sección de Análisis Profundo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Resumen por Tipo de Comprobante */}
        <div className="bg-white rounded-[3rem] p-8 border border-slate-50 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <PieChart size={18} className="text-blue-600" />
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-800">
              Mix de Comprobantes (e-CF)
            </p>
          </div>
          <div className="space-y-4">
            {[
              {
                label: "Crédito Fiscal (31)",
                value: "RD$ 8.4M",
                color: "bg-blue-600",
              },
              {
                label: "Consumidor Final (32)",
                value: "RD$ 3.1M",
                color: "bg-emerald-500",
              },
              {
                label: "Notas de Crédito (34)",
                value: "RD$ 1.0M",
                color: "bg-rose-500",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                  <span className="text-xs font-bold text-slate-600 uppercase">
                    {item.label}
                  </span>
                </div>
                <span className="text-xs font-black text-slate-900">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Estado de Respuesta DGII */}
        <div className="bg-slate-900 rounded-[3rem] p-8 text-white">
          <p className="text-[10px] font-black uppercase tracking-[2px] text-slate-500 mb-6">
            Estado Legal DGII
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
              <CheckCircle2 className="text-emerald-500 mb-2" size={20} />
              <p className="text-[20px] font-black">{stats.aceptadas}</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase italic">
                Aceptados
              </p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
              <AlertTriangle className="text-rose-500 mb-2" size={20} />
              <p className="text-[20px] font-black">{stats.rechazadas}</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase italic">
                Rechazados
              </p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-blue-600/20 rounded-2xl border border-blue-500/30">
            <p className="text-[10px] font-medium leading-relaxed">
              El{" "}
              <strong>
                {((stats.rechazadas / stats.totalEmitidas) * 100).toFixed(1)}%
              </strong>{" "}
              de tus facturas han sido rechazadas. Revisa el campo{" "}
              <code className="text-blue-300">RejectionReason</code> en el
              listado.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsAnalyticsManager;
