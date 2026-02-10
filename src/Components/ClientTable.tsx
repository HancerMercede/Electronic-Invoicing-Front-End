import { Plus, Building2 } from "lucide-react";
import { useState } from "react";
import ClientModal from "./ClientModal";
import { clients } from "../MockData/Clients";

const ClientsTable = () => {
  const [isOpenModal, setIsOpenModal] = useState(false);

  return (
    <>
      <div className="w-full max-w-[1400px] mx-auto px-6 py-8">
        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-white flex flex-col h-full overflow-hidden">
          {/* Header Interno */}
          <div className="p-8 pb-4 flex items-center justify-between">
            <div>
              <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">
                Directorio de Clientes
              </h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">
                Gestión de Emisores
              </p>
            </div>
            <button
              onClick={() => setIsOpenModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-xl transition-all shadow-lg shadow-blue-600/20"
            >
              <Plus size={18} />
            </button>
          </div>

          {/* Tabla Estilizada */}
          <div className="flex-1 overflow-auto px-4 pb-4">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] uppercase text-slate-400 font-black tracking-wider">
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Teléfono</th>
                  <th className="px-4 py-3">RNC</th>
                  <th className="px-4 py-3">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {clients.map((client) => (
                  <tr
                    key={client.id}
                    className="group hover:bg-slate-50/50 transition-all cursor-pointer"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                          <Building2 size={16} />
                        </div>
                        <span className="text-xs font-bold text-slate-700 truncate max-w-[130px]">
                          {client.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs font-bold text-slate-700 truncate max-w-[130px]">
                        {client.email}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="text-xs font-bold text-slate-700 truncate max-w-[130px]">
                        {client.phoneNumber}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-mono text-[11px] text-slate-500 font-bold">
                      {client.rnc}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`px-2 py-1 rounded-md text-[9px] font-black uppercase ${
                          client.isActive
                            ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                            : "bg-slate-100 text-slate-400 border-slate-200"
                        }`}
                      >
                        {client.isActive ? "Activo" : "Inactivo"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <ClientModal
        isOpen={isOpenModal}
        onClose={() => setIsOpenModal(false)}
      ></ClientModal>
    </>
  );
};

export default ClientsTable;
