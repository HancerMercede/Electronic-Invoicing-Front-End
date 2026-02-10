import { Suspense } from "react";
import { Layout } from "./Layout/Layout";
import { Route, Routes } from "react-router-dom";
import ClientsTable from "./Components/ClientTable";
import Topbar from "./Layout/Topbar";
import DashboardPage from "./Pages/DashBoardPage";

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<Topbar />}>
          <Route index element={<Layout />} />
          <Route path="Clientes" element={<ClientsTable />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
