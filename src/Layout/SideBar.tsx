// layout/Sidebar.tsx
export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white h-screen p-5 flex flex-col">
      <h1 className="text-xl font-bold mb-8">Factura Digital</h1>

      <nav className="space-y-2">
        {["Dashboard", "Facturas", "Clientes", "Reportes", "Configuración"].map(
          (item) => (
            <button
              key={item}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-700"
            >
              {item}
            </button>
          ),
        )}
      </nav>

      <div className="mt-auto text-sm opacity-70">Carlos Mendez</div>
    </aside>
  );
}
