import type { ReactNode } from "react";

interface Plan {
  readonly name: string;
  readonly price: string;
  readonly period: string;
  readonly features: readonly string[];
  readonly highlighted: boolean;
}

const PLANS: readonly Plan[] = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    features: ["Up to 5 users", "1,000 notifications/mo", "Email channel only"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    features: ["Up to 50 users", "25,000 notifications/mo", "All channels", "Priority support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$199",
    period: "/month",
    features: ["Unlimited users", "Unlimited notifications", "All channels", "Dedicated support", "SLA guarantee"],
    highlighted: false,
  },
];

interface Invoice {
  readonly number: string;
  readonly subscription: string;
  readonly amount: string;
  readonly status: "Paid" | "Pending" | "Overdue";
  readonly date: string;
}

const INVOICES: readonly Invoice[] = [
  { number: "INV-1042", subscription: "Pro", amount: "$49.00", status: "Paid", date: "Mar 1, 2024" },
  { number: "INV-1041", subscription: "Pro", amount: "$49.00", status: "Paid", date: "Feb 1, 2024" },
  { number: "INV-1040", subscription: "Enterprise", amount: "$199.00", status: "Pending", date: "Jan 15, 2024" },
  { number: "INV-1039", subscription: "Pro", amount: "$49.00", status: "Paid", date: "Jan 1, 2024" },
  { number: "INV-1038", subscription: "Enterprise", amount: "$199.00", status: "Overdue", date: "Dec 15, 2023" },
];

function invoiceStatusBadge(status: "Paid" | "Pending" | "Overdue"): ReactNode {
  const classes: Record<string, string> = {
    Paid: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Overdue: "bg-red-100 text-red-700",
  };
  return (
    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${classes[status]}`}>
      {status}
    </span>
  );
}

function BillingPage(): ReactNode {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Billing</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-xl p-6 ${
              plan.highlighted
                ? "bg-blue-600 text-white shadow-lg ring-2 ring-blue-600"
                : "bg-white text-gray-800 shadow-sm"
            }`}
          >
            <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
            <p className="mb-4">
              <span className="text-3xl font-bold">{plan.price}</span>
              <span className={`text-sm ${plan.highlighted ? "text-blue-200" : "text-gray-400"}`}>
                {plan.period}
              </span>
            </p>
            <ul className="space-y-2">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm">
                  <span className={plan.highlighted ? "text-blue-200" : "text-green-500"}>
                    &#10003;
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Recent Invoices</h3>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Invoice #</th>
              <th className="px-6 py-3">Subscription</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {INVOICES.map((invoice) => (
              <tr key={invoice.number} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-800">{invoice.number}</td>
                <td className="px-6 py-4 text-gray-600">{invoice.subscription}</td>
                <td className="px-6 py-4 text-gray-800">{invoice.amount}</td>
                <td className="px-6 py-4">{invoiceStatusBadge(invoice.status)}</td>
                <td className="px-6 py-4 text-gray-400">{invoice.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BillingPage;
