import type { ReactNode } from "react";

interface NavItem {
  readonly label: string;
  readonly icon: string;
  readonly page: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Dashboard", icon: "\u{1F4CA}", page: "dashboard" },
  { label: "Users", icon: "\u{1F465}", page: "users" },
  { label: "Notifications", icon: "\u{1F514}", page: "notifications" },
  { label: "Billing", icon: "\u{1F4B3}", page: "billing" },
];

interface SidebarProps {
  readonly currentPage: string;
  readonly onNavigate: (page: string) => void;
}

function Sidebar({ currentPage, onNavigate }: SidebarProps): ReactNode {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white flex flex-col">
      <div className="px-6 py-6 border-b border-gray-700">
        <h1 className="text-xl font-bold tracking-wide">Acme Corp</h1>
        <p className="text-xs text-gray-400 mt-1">Admin Dashboard</p>
      </div>
      <nav className="flex-1 px-4 py-4 space-y-1">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.page}
            onClick={() => onNavigate(item.page)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              currentPage === item.page
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-gray-800 hover:text-white"
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="px-6 py-4 border-t border-gray-700 text-xs text-gray-500">
        &copy; 2024 Acme Corp
      </div>
    </aside>
  );
}

export default Sidebar;
