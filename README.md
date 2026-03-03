# admin-dashboard

Internal admin dashboard for Acme Corp. Built with React, TypeScript, Vite, and Tailwind CSS.

Provides a management interface for users, notifications, billing subscriptions, and system monitoring. Displays mock/static data with optional API integration via configurable base URL.

## Pages

- **Dashboard** — Overview with key metrics and recent activity
- **Users** — User management table with roles and status
- **Notifications** — Notification history across email, Slack, and webhook channels
- **Billing** — Subscription plans, usage, and invoice history

## Getting Started

```bash
npm install
npm run dev
```

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS

## Configuration

Set `VITE_API_BASE_URL` environment variable to connect to backend services:

```bash
VITE_API_BASE_URL=http://localhost:8080 npm run dev
```

## License

MIT
