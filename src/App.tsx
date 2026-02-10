import { Suspense } from "react";
import { Layout } from "./Layout/Layout";
import { Route, Routes } from "react-router-dom";
import ClientsTable from "./Components/ClientTable";
import Topbar from "./Layout/Topbar";
import InvoiceListManager from "./Components/InvoiceListManager";
import ReportsDashboard from "./Components/ReportsDashboard";
import ConfigurationManager from "./Components/Configuration";

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Topbar />}>
          <Route index element={<Layout />} />
          <Route path="Clientes" element={<ClientsTable />} />
          <Route path="Facturas" element={<InvoiceListManager />} />
          <Route path="Reportes" element={<ReportsDashboard />} />
          <Route path="Configuracion" element={<ConfigurationManager />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
