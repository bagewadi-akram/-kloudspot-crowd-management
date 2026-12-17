# Kloudspot Crowd Management Dashboard

## 🚀 Live Demo

 [View Kloudspot Crowd Management](https://kloudspot-crowd-management-jkzi.netlify.app/login)

A responsive crowd analytics dashboard built with React, Vite, and Material UI. The application provides site-based crowd analytics, occupancy visualizations, demographic insights, and visitor entry/exit records through REST API integration.

## Features

- **Authentication:** Secure login flow with protected application routes.
- **Dashboard:** Analytics cards for occupancy, daily footfall, and average dwell time.
- **Occupancy Analytics:** Visual representation of occupancy trends.
- **Demographics:** Gender distribution and demographic trends.
- **Site Selection:** Switch between available monitoring locations.
- **Crowd Entries:** Visitor entry and exit records with pagination.
- **Responsive UI:** Desktop, tablet, and mobile-friendly layouts.
- **Loading and Error States:** Feedback for API loading and failure conditions.

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | React 19 |
| Build Tool | Vite |
| Language | JavaScript |
| UI Framework | Material UI |
| Charts | Recharts |
| Routing | React Router |
| API Integration | Axios |
| Icons | Lucide React |
| Live Communication Dependency | Socket.IO Client |
| Code Quality | ESLint |

## Project Structure

```text
src/
├── components/
│   ├── common/
│   ├── dashboard/
│   ├── entries/
│   └── layout/
├── context/
├── hooks/
├── pages/
├── routes/
├── services/
├── theme/
└── utils/
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/bagewadi-akram/-kloudspot-crowd-management
cd kloudspot-crowd-management
npm install
```

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Code Quality

```bash
npm run lint
```

## API Integration

The application integrates with the Kloudspot assessment API for authentication, site information, and crowd analytics.

API base URL:

`https://hiring-dev.internal.kloudspot.com`

Authenticated requests use a Bearer token stored in session storage.

The assessment API must be accessible from the browser for the deployed application to function correctly.

## Deployment

The frontend is configured for static hosting.

- Build command: `npm run build`
- Publish directory: `dist`

Netlify deployment configuration supports client-side routing.

## Notes

This project was developed as part of the Kloudspot Frontend Engineering Assessment.

The dashboard displays analytics returned by the assessment API rather than relying on hardcoded demonstration metrics.
