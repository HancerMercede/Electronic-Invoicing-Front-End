import { useState } from "react";
import {
  ShieldCheck,
  UserCircle,
  ChevronDown,
  Zap,
  LayoutDashboard,
  FileText,
  Users,
  FileBarChart,
  Settings,
} from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import React from "react";

const Topbar = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const tabs = [
    { name: "Dashboard", icon: <LayoutDashboard size={18} />, path: "/" },
    { name: "Facturas", icon: <FileText size={18} />, path: "/Facturas" },
    { name: "Clientes", icon: <Users size={18} />, path: "/Clientes" },
    { name: "Reportes", icon: <FileBarChart size={18} />, path: "/Reportes" },
    {
      name: "Configuración",
      icon: <Settings size={18} />,
      path: "/Configuracion",
    },
  ];

  return (
    <>
      <nav className="w-full h-16 bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#1e1b4b] shadow-md border-b border-white/10 flex justify-center sticky top-0 z-50">
        <div className="w-full max-w-[1400px] flex items-center justify-between px-6">
          <div className="flex items-center gap-4 min-w-[220px]">
            <div className="bg-white/10 p-2 rounded-lg border border-white/10 shadow-inner">
              <Zap className="text-yellow-400 fill-yellow-400" size={18} />
            </div>
            <div>
              <h1 className="text-white font-black text-sm tracking-tight leading-none uppercase">
                Electronic Invoicing
              </h1>
              <span className="text-[10px] font-bold text-blue-300/70 uppercase tracking-[2px] mt-1 block">
                Pre-Certificación
              </span>
            </div>
          </div>

          <div className="hidden lg:flex h-full items-center">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.name;
              return (
                <Link
                  to={tab.path}
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)} // Cambia la ventana seleccionada
                  className={`flex items-center gap-2 px-6 h-full transition-all duration-300 text-[11px] font-black uppercase tracking-wider border-b-2 ${
                    isSelected
                      ? "bg-white/10 border-blue-400 text-white shadow-[inset_0_-4px_10px_rgba(59,130,246,0.2)]"
                      : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {React.cloneElement(tab.icon, {
                    size: 16,
                    className: isSelected ? "text-blue-400" : "text-current",
                  })}
                  {tab.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-6">
            {/* Status del Token (Dinámico) */}
            <div className="hidden md:flex items-center gap-3 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="relative flex items-center">
                <ShieldCheck className="text-emerald-400" size={16} />
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>
              <div className="text-left leading-none">
                <p className="text-[8px] font-black text-emerald-400 uppercase tracking-widest">
                  Token Activo
                </p>
                <p className="text-[11px] text-white font-bold mt-0.5 font-mono">
                  52:14
                </p>
              </div>
            </div>

            <div className="h-8 w-px bg-white/10 mx-2" />

            {/* Perfil de Usuario */}
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden xl:block leading-none">
                <p className="text-xs font-black text-white group-hover:text-blue-300 transition-colors uppercase tracking-tighter">
                  Geo Heinsen, S.A.S
                </p>
                <p className="text-[9px] text-slate-500 font-bold mt-1 tracking-widest">
                  RNC: 101051566
                </p>
              </div>
              <div className="relative">
                <div className="bg-slate-800 rounded-full p-1 border-2 border-slate-700 group-hover:border-blue-500 transition-all duration-300 shadow-lg">
                  <UserCircle
                    className="text-slate-300 group-hover:text-white"
                    size={24}
                  />
                </div>
              </div>
              <ChevronDown
                className="text-slate-500 group-hover:text-white transition-colors"
                size={14}
              />
            </div>
          </div>
        </div>
      </nav>
      <Outlet />
    </>
  );
};

export default Topbar;
