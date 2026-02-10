import React from "react";
import { DollarSign, FileUp, Clock, AlertTriangle } from "lucide-react";

const StatCards = () => {
  const stats = [
    {
      id: 1,
      title: "Total Facturado",
      value: "RD$ 12,580,000",
      icon: <DollarSign size={24} />,
      color: "indigo",
      footer: "+ 15.8%",
      footerColor: "text-emerald-500",
    },
    {
      id: 2,
      title: "Facturas Emitidas",
      value: "320",
      icon: <FileUp size={24} />,
      color: "blue",
      footer: "+ 8 este mes",
      footerColor: "text-slate-400",
    },
    {
      id: 3,
      title: "Facturas Pendientes", // La que faltaba
      value: "15",
      icon: <Clock size={24} />,
      color: "amber",
      footer: "Pendientes",
      footerColor: "text-slate-400",
    },
    {
      id: 4,
      title: "Facturas Vencidas",
      value: "5",
      icon: <AlertTriangle size={24} />,
      color: "red",
      footer: "Vencidas",
      footerColor: "text-red-500",
    },
  ];

  return (
    /* CAMBIA EL PADRE A grid-cols-4 */
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-[1400px] mx-auto">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col"
        >
          <div className="p-5 flex justify-between items-start">
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight">
                {stat.value}
              </h3>
            </div>
            <div
              className={`p-3 rounded-lg ${
                stat.color === "indigo"
                  ? "bg-indigo-50 text-indigo-600"
                  : stat.color === "blue"
                    ? "bg-blue-50 text-blue-600"
                    : stat.color === "amber"
                      ? "bg-amber-50 text-amber-600"
                      : "bg-red-50 text-red-600"
              }`}
            >
              {stat.icon}
            </div>
          </div>

          {/* Footer de la card como en la imagen */}
          <div className="px-5 py-2 bg-slate-50/50 border-t border-slate-100 flex justify-end">
            <span className={`text-xs font-bold ${stat.footerColor}`}>
              {stat.footer}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatCards;
