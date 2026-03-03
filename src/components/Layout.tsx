import type { ReactNode } from "react";

import Sidebar from "./Sidebar";

interface LayoutProps {
  readonly currentPage: string;
  readonly onNavigate: (page: string) => void;
  readonly children: ReactNode;
}

function Layout({ currentPage, onNavigate, children }: LayoutProps): ReactNode {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} onNavigate={onNavigate} />
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}

export default Layout;
