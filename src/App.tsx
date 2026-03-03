import { useState, type ReactNode } from "react";

import Layout from "./components/Layout";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import NotificationsPage from "./pages/NotificationsPage";
import BillingPage from "./pages/BillingPage";

function currentPageContent(page: string): ReactNode {
  switch (page) {
    case "users":
      return <UsersPage />;
    case "notifications":
      return <NotificationsPage />;
    case "billing":
      return <BillingPage />;
    default:
      return <DashboardPage />;
  }
}

function App(): ReactNode {
  const [page, setPage] = useState("dashboard");

  return (
    <Layout currentPage={page} onNavigate={setPage}>
      {currentPageContent(page)}
    </Layout>
  );
}

export default App;
