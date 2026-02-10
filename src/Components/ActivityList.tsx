import { Send, AlertTriangle, RefreshCcw, User } from "lucide-react";

const ActivityList = () => {
  const activities = [
    {
      id: 1,
      type: "success",
      title: "Factura enviada exitosamente",
      desc: "FAC-2026-001 enviada a la entidad fiscal.",
      time: "Hace 5 min",
      icon: <Send size={14} />,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      id: 2,
      type: "error",
      title: "Error de validación en Phase 2",
      desc: "RFC del cliente no válido en FAC-2026-002.",
      time: "Hace 12 min",
      icon: <AlertTriangle size={14} />,
      color: "text-red-600",
      bg: "bg-red-100",
    },
    {
      id: 3,
      type: "process",
      title: "Sincronización en curso",
      desc: "Actualizando catálogo de productos con el SAT.",
      time: "Hace 30 min",
      icon: <RefreshCcw size={14} />,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
    {
      id: 4,
      type: "user",
      title: "Nuevo cliente registrado",
      desc: "Nexus Store Corp ha sido añadido al sistema.",
      time: "Hace 1 hora",
      icon: <User size={14} />,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">
        Actividad Reciente
      </h3>

      <div className="relative space-y-6">
        {/* Línea vertical de fondo */}
        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-slate-100"></div>

        {activities.map((item) => (
          <div key={item.id} className="relative flex gap-4 items-start pl-1">
            {/* Círculo del Icono */}
            <div
              className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full ring-4 ring-white ${item.bg} ${item.color}`}
            >
              {item.icon}
            </div>

            {/* Contenido */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <p className="text-sm font-bold text-slate-800 truncate">
                  {item.title}
                </p>
                <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap ml-2">
                  {item.time}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full mt-6 py-2 text-xs font-bold text-slate-400 hover:text-blue-600 hover:bg-slate-50 border border-dashed border-slate-200 rounded-xl transition-all">
        Cargar actividad antigua
      </button>
    </div>
  );
};

export default ActivityList;
