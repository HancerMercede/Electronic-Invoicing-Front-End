import ActivityList from "../Components/ActivityList";
import InvoiceTable from "../Components/InvoiceTable";
import SalesChart from "../Components/SalesChart";
import StatusDonut from "../Components/StatusDonut";
import StatCard from "../Components/StatCard";

export default function DashboardPage() {
  return (
    /* Contenedor Maestro: Centra todo a 1400px */
    <div className="w-full max-w-[1400px] mx-auto p-8 space-y-8">
      {/* 1. Fila de Tarjetas (StatCard ya debe tener su grid interno de 4) */}
      <section>
        <StatCard />
      </section>

      {/* 2. Fila de Gráficos: SalesChart (2/3) y StatusDonut (1/3) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <div className="w-full h-full">
          <SalesChart />
        </div>
        <div className="w-full h-full">
          <StatusDonut />
        </div>
      </section>

      {/* 3. Fila de Datos: InvoiceTable (2/3) y ActivityList (1/3) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <InvoiceTable />
        </div>
        <div className="lg:col-span-1">
          <ActivityList />
        </div>
      </section>
    </div>
  );
}
