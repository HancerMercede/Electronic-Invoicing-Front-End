import Topbar from "./Topbar";
import DashboardPage from "../Dashboard/DashBoardPage";

export const Layout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200/50 ">
      <Topbar />
      <DashboardPage />
    </div>
  );
};
