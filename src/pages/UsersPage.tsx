import type { ReactNode } from "react";

interface User {
  readonly name: string;
  readonly email: string;
  readonly role: string;
  readonly status: "Active" | "Inactive";
  readonly created: string;
}

const USERS: readonly User[] = [
  { name: "Sarah Chen", email: "sarah.chen@acme.co", role: "Admin", status: "Active", created: "Jan 12, 2024" },
  { name: "James Park", email: "james.park@acme.co", role: "Editor", status: "Active", created: "Feb 3, 2024" },
  { name: "Maria Garcia", email: "maria.garcia@acme.co", role: "Viewer", status: "Inactive", created: "Mar 18, 2024" },
  { name: "Alex Johnson", email: "alex.johnson@acme.co", role: "Admin", status: "Active", created: "Apr 7, 2024" },
  { name: "Priya Patel", email: "priya.patel@acme.co", role: "Editor", status: "Active", created: "May 22, 2024" },
  { name: "David Kim", email: "david.kim@acme.co", role: "Viewer", status: "Inactive", created: "Jun 1, 2024" },
];

function statusBadge(status: "Active" | "Inactive"): ReactNode {
  const classes =
    status === "Active"
      ? "bg-green-100 text-green-700"
      : "bg-gray-100 text-gray-500";
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${classes}`}>
      {status}
    </span>
  );
}

function UsersPage(): ReactNode {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Users</h2>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {USERS.map((user) => (
              <tr key={user.email} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800">{user.name}</td>
                <td className="px-6 py-4 text-gray-600">{user.email}</td>
                <td className="px-6 py-4 text-gray-600">{user.role}</td>
                <td className="px-6 py-4">{statusBadge(user.status)}</td>
                <td className="px-6 py-4 text-gray-400">{user.created}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsersPage;
