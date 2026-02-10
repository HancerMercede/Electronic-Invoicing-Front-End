import React, { useState, useRef } from "react";
import {
  Settings,
  ShieldCheck,
  Building,
  Bell,
  Save,
  Upload,
  Fingerprint,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const ConfigurationManager = () => {
  const [activeTab, setActiveTab] = useState("empresa");
  const [logoBase64, setLogoBase64] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Lógica para procesar la imagen a Base64
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setLogoBase64(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6 py-8">
      <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-white overflow-hidden flex flex-col md:flex-row min-h-[650px]">
        {/* Sidebar con uso de Iconos */}
        <div className="w-full md:w-64 bg-slate-50/50 border-r border-slate-100 p-8 flex flex-col gap-2">
          <div className="flex items-center gap-3 mb-8 px-2 text-blue-600">
            <Settings size={20} />
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
              Ajustes
            </h3>
          </div>

          <button
            onClick={() => setActiveTab("empresa")}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-[11px] font-black uppercase transition-all ${activeTab === "empresa" ? "bg-white text-blue-600 shadow-sm" : "text-slate-400"}`}
          >
            <Building size={16} /> Empresa
          </button>
          <button
            onClick={() => setActiveTab("cert")}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-[11px] font-black uppercase transition-all ${activeTab === "cert" ? "bg-white text-blue-600 shadow-sm" : "text-slate-400"}`}
          >
            <ShieldCheck size={16} /> Certificado
          </button>
          <button
            onClick={() => setActiveTab("notif")}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-[11px] font-black uppercase transition-all ${activeTab === "notif" ? "bg-white text-blue-600 shadow-sm" : "text-slate-400"}`}
          >
            <Bell size={16} /> Notificaciones
          </button>
        </div>

        {/* Contenido Dinámico */}
        <div className="flex-1 p-10">
          {/* TAB: EMPRESA (Ya implementado con Logo) */}
          {activeTab === "empresa" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* ... lógica de logo y campos anterior ... */}
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight">
                    Perfil Fiscal
                  </h4>
                  <p className="text-xs text-slate-400 font-medium">
                    Información del emisor ante la DGII
                  </p>
                </div>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="w-20 h-20 rounded-[1.5rem] border-2 border-dashed border-slate-200 flex items-center justify-center cursor-pointer overflow-hidden relative group"
                >
                  {logoBase64 ? (
                    <img
                      src={logoBase64}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon size={20} className="text-slate-300" />
                  )}
                </div>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </div>
            </div>
          )}

          {/* TAB: CERTIFICADO (Uso de Upload y Fingerprint) */}
          {activeTab === "cert" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-4 p-6 bg-blue-50/50 rounded-[2rem] border border-blue-100">
                <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200">
                  <Fingerprint size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-900 uppercase">
                    Firma Digital e-CF
                  </h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                    Seguridad y Validez Legal
                  </p>
                </div>
              </div>

              <div className="border-2 border-dashed border-slate-100 rounded-[2rem] p-12 flex flex-col items-center justify-center gap-4 hover:border-blue-400 transition-all group cursor-pointer">
                <div className="p-4 bg-slate-50 text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 rounded-full transition-all">
                  <Upload size={32} />
                </div>
                <div className="text-center">
                  <p className="text-xs font-black text-slate-700 uppercase">
                    Cargar Certificado (.p12 / .pfx)
                  </p>
                  <p className="text-[10px] text-slate-400 mt-1 font-medium italic">
                    Arrastra el archivo o haz clic para importar tu firma
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB: NOTIFICACIONES (Uso de Bell y Status) */}
          {activeTab === "notif" && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h4 className="text-lg font-black text-slate-900">
                Centro de Alertas
              </h4>
              <div className="space-y-3">
                {[
                  {
                    title: "Facturas Aceptadas",
                    desc: "Notificar vía email cuando la DGII valide un e-CF",
                    icon: <CheckCircle2 className="text-emerald-500" />,
                  },
                  {
                    title: "Errores de Validación",
                    desc: "Alerta inmediata si un comprobante es rechazado",
                    icon: <AlertCircle className="text-rose-500" />,
                  },
                  {
                    title: "Vencimiento de Certificado",
                    desc: "Aviso 30 días antes de que expire tu firma digital",
                    icon: <Bell className="text-amber-500" />,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-5 bg-slate-50/50 rounded-2xl border border-slate-100"
                  >
                    <div className="flex items-center gap-4">
                      {item.icon}
                      <div>
                        <p className="text-xs font-black text-slate-700 uppercase">
                          {item.title}
                        </p>
                        <p className="text-[10px] text-slate-400 font-medium">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                    <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Botón de Acción Final */}
          <div className="mt-12 pt-8 border-t border-slate-50 flex justify-end">
            <button className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white text-[11px] font-black uppercase rounded-2xl hover:bg-slate-800 transition-all shadow-lg">
              <Save size={16} /> Guardar Configuración
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigurationManager;
