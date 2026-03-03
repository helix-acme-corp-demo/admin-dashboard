import type { ReactNode } from "react";

interface StatCard {
  readonly title: string;
  readonly value: string;
  readonly color: string;
}

const STATS: readonly StatCard[] = [
  { title: "Total Users", value: "1,247", color: "bg-blue-500" },
  { title: "Active Notifications", value: "89", color: "bg-yellow-500" },
  { title: "Monthly Revenue", value: "$52,400", color: "bg-green-500" },
  { title: "Active Subscriptions", value: "834", color: "bg-purple-500" },
];

interface ActivityItem {
  readonly description: string;
  readonly timestamp: string;
}

const RECENT_ACTIVITY: readonly ActivityItem[] = [
  { description: "New user registration: Sarah Chen", timestamp: "2 minutes ago" },
  { description: "Invoice #1042 paid — $299.00", timestamp: "15 minutes ago" },
  { description: "Slack notification sent to #ops-alerts", timestamp: "32 minutes ago" },
  { description: "User role updated: James Park → Admin", timestamp: "1 hour ago" },
  { description: "Subscription upgraded: Pro → Enterprise", timestamp: "2 hours ago" },
  { description: "Webhook delivery failed: endpoint timeout", timestamp: "3 hours ago" },
];

function DashboardPage(): ReactNode {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {STATS.map((stat) => (
          <div key={stat.title} className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center gap-4">
              <div className={`w-3 h-3 rounded-full ${stat.color}`} />
              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <ul className="divide-y divide-gray-100">
          {RECENT_ACTIVITY.map((item, index) => (
            <li key={index} className="py-3 flex justify-between items-center">
              <span className="text-sm text-gray-700">{item.description}</span>
              <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
                {item.timestamp}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DashboardPage;
