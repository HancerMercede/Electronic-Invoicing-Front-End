import React from "react";
import { CheckCircle2, AlertCircle, Clock } from "lucide-react";

const StatusDonut = () => {
  const data = [
    { label: "Aceptados", value: 75, color: "#10b981" },
    { label: "Rechazados", value: 10, color: "#ef4444" },
    { label: "Pendientes", value: 15, color: "#f59e0b" },
  ];

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  let cumulativeOffset = 0;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm h-full flex flex-col justify-between">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
          Estado e-CF
        </h3>
        <p className="text-[11px] text-slate-400 font-medium">
          Sincronización con DGII
        </p>
      </div>

      {/* Contenedor del Gráfico: Centrado Absoluto */}
      <div className="relative flex items-center justify-center py-4">
        <svg
          width="180"
          height="180"
          viewBox="0 0 180 180"
          className="transform -rotate-90"
        >
          <circle
            cx="90"
            cy="90"
            r={radius}
            stroke="#f1f5f9"
            strokeWidth="18"
            fill="transparent"
          />
          {data.map((item, index) => {
            const strokeDash = (item.value / 100) * circumference;
            const offset = cumulativeOffset;
            cumulativeOffset += strokeDash;
            return (
              <circle
                key={index}
                cx="90"
                cy="90"
                r={radius}
                stroke={item.color}
                strokeWidth="25"
                fill="transparent"
                strokeDasharray={`${strokeDash} ${circumference}`}
                strokeDashoffset={-offset}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            );
          })}
        </svg>

        {/* Texto Central */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-slate-800">125</span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
            Total e-CF
          </span>
        </div>
      </div>

      {/* Leyenda Horizontal/Vertical Adaptable */}
      <div className="space-y-3 mt-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between group">
            <div className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-xs font-semibold text-slate-600">
                {item.label}
              </span>
            </div>
            <span className="text-xs font-black text-slate-800">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusDonut;
