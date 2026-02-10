import {
  X,
  Building2,
  Mail,
  Phone,
  Hash,
  Save,
  Lock,
  FileCode,
  MapPin,
} from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const ClientModal = ({ isOpen, onClose }: Props) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay con desenfoque (Backdrop) */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Contenedor del Modal - Ajustado a max-w-2xl para los campos de .NET */}
      <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header del Modal */}
        <div className="p-8 pb-4 flex items-center justify-between border-b border-slate-50">
          <div>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
              Configuración de Compañía
            </h3>
            <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">
              Entidad Emisora (Sincronizado con .NET Entity)
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Formulario */}
        <form className="p-8 space-y-5 max-h-[80vh] overflow-y-auto custom-scrollbar">
          {/* Fila 1: Name y RNC */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                Razón Social (Name)
              </label>
              <div className="relative">
                <Building2
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  size={16}
                />
                <input
                  type="text"
                  name="Name"
                  placeholder="Ej. Geo Heinsen, S.A.S"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                RNC
              </label>
              <div className="relative">
                <Hash
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  size={16}
                />
                <input
                  type="text"
                  name="Rnc"
                  placeholder="101051566"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-mono"
                />
              </div>
            </div>
          </div>

          {/* Fila 2: CommercialName y PhoneNumber */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                Nombre Comercial
              </label>
              <input
                type="text"
                name="CommercialName"
                placeholder="Nombre de fantasía"
                className="w-full px-6 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
                Teléfono (PhoneNumber)
              </label>
              <div className="relative">
                <Phone
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  size={16}
                />
                <input
                  type="text"
                  name="PhoneNumber"
                  placeholder="809-555-0000"
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
              Correo Electrónico Institucional
            </label>
            <div className="relative">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                size={16}
              />
              <input
                type="email"
                name="Email"
                placeholder="contacto@empresa.com.do"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium"
              />
            </div>
            <p className="text-[9px] text-slate-400 mt-2 ml-2 italic">
              * Este correo se utilizará para el envío de los e-CF y
              comunicaciones de la DGII.
            </p>
          </div>
          {/* Dirección Full Width */}
          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">
              Dirección Fiscal (Address)
            </label>
            <div className="relative">
              <MapPin
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                size={16}
              />
              <input
                type="text"
                name="Address"
                placeholder="Calle, No., Sector, Ciudad"
                className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            </div>
          </div>

          {/* Sección Certificado: DigitalCertificate y Password */}
          <div className="p-6 bg-slate-50/50 rounded-[2rem] border border-slate-100 grid grid-cols-2 gap-4">
            <div className="col-span-2 text-[9px] font-black text-blue-500 uppercase tracking-widest mb-1">
              Firma Digital (.p12)
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">
                Archivo Certificado
              </label>
              <div className="relative flex items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-2 bg-white hover:bg-slate-50 cursor-pointer transition-all">
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  accept=".p12"
                />
                <FileCode size={18} className="text-slate-400 mr-2" />
                <span className="text-[10px] font-bold text-slate-500 uppercase">
                  Subir .p12
                </span>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">
                Contraseña (Password)
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  size={16}
                />
                <input
                  type="password"
                  name="CertificatePassword"
                  className="w-full pl-12 pr-4 py-3 bg-white border border-slate-100 rounded-2xl text-sm focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          {/* Footer del Formulario */}
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400 hover:bg-slate-50 rounded-2xl transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-[2] py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              <Save size={16} /> Guardar Compañía
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClientModal;
