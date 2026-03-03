import type { ReactNode } from "react";

interface Notification {
  readonly channel: "Email" | "Slack" | "Webhook";
  readonly recipient: string;
  readonly subject: string;
  readonly status: "Sent" | "Pending" | "Failed";
  readonly created: string;
}

const NOTIFICATIONS: readonly Notification[] = [
  { channel: "Email", recipient: "sarah.chen@acme.co", subject: "Welcome to Acme Corp", status: "Sent", created: "Mar 1, 2024 09:14" },
  { channel: "Slack", recipient: "#ops-alerts", subject: "Server CPU threshold exceeded", status: "Sent", created: "Mar 1, 2024 08:42" },
  { channel: "Webhook", recipient: "https://hooks.example.com/abc", subject: "New subscription event", status: "Failed", created: "Feb 28, 2024 22:10" },
  { channel: "Email", recipient: "james.park@acme.co", subject: "Invoice #1042 receipt", status: "Pending", created: "Feb 28, 2024 18:30" },
  { channel: "Slack", recipient: "#billing", subject: "Monthly revenue report", status: "Sent", created: "Feb 28, 2024 12:00" },
  { channel: "Email", recipient: "priya.patel@acme.co", subject: "Password reset request", status: "Sent", created: "Feb 27, 2024 15:45" },
];

function statusBadge(status: "Sent" | "Pending" | "Failed"): ReactNode {
  const classes: Record<string, string> = {
    Sent: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Failed: "bg-red-100 text-red-700",
  };
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${classes[status]}`}>
      {status}
    </span>
  );
}

function channelBadge(channel: string): ReactNode {
  const classes: Record<string, string> = {
    Email: "bg-blue-100 text-blue-700",
    Slack: "bg-purple-100 text-purple-700",
    Webhook: "bg-gray-100 text-gray-700",
  };
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${classes[channel]}`}>
      {channel}
    </span>
  );
}

function NotificationsPage(): ReactNode {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Notifications</h2>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Channel</th>
              <th className="px-6 py-3">Recipient</th>
              <th className="px-6 py-3">Subject</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {NOTIFICATIONS.map((notification, index) => (
              <tr key={index} className="hover:bg-gray-50">
                <td className="px-6 py-4">{channelBadge(notification.channel)}</td>
                <td className="px-6 py-4 text-gray-600 font-mono text-xs">{notification.recipient}</td>
                <td className="px-6 py-4 text-gray-800">{notification.subject}</td>
                <td className="px-6 py-4">{statusBadge(notification.status)}</td>
                <td className="px-6 py-4 text-gray-400">{notification.created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default NotificationsPage;
