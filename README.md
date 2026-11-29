## 🌊 Flood Rescue Platform

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Not%20Specified-lightgrey?style=for-the-badge)](#license-and-attribution)

A bilingual **English and Hindi** flood-response awareness and training platform built with Next.js and React.

The platform demonstrates how citizens, trainees, and response operators can explore:

- Sample rescue requests
- Area-demand information
- Flood alerts
- Resource suggestions
- Flood-safety guidance

> [!IMPORTANT]
> This is an academic and training demonstration, not a live emergency-management service.
>
> It does not contact emergency services, dispatch rescue teams, or use a production database.
>
> **For an actual emergency in India, call 112 and follow instructions from the local authorities.**

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Application Pages](#application-pages)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Data Sources](#data-sources)
- [Demo Limitations](#demo-limitations)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)
- [License and Attribution](#license-and-attribution)
- [Contact](#contact)

---
DEPLOYED LINK 
Deployed Application: https://current-india-flood-response.vercel.app/login 

## Overview

Flood situations can create multiple, time-sensitive needs across affected areas. **India Flood Response** demonstrates how flood-related information and sample requests can be organized into a clear operational dashboard.

The current demonstration includes:

- A sample Lucknow dashboard
- English and Hindi interfaces
- Sample operational information
- Warning information associated with monitored Central Water Commission (CWC) river stations
- General flood-safety guidance

> [!WARNING]
> The project is intended only for learning, demonstration, and academic evaluation.
>
> It must not be used to make real-world rescue or deployment decisions.

---

## Features

- **🌐 Bilingual interface** — Switch between English and Hindi
- **📊 Dashboard** — View sample rescue requests, area-demand summaries, and response-team suggestions
- **📝 Rescue requests** — Search, review, and create sample requests
- **🚨 Flood alerts** — View warning information associated with monitored CWC river stations
- **🔔 Notifications** — Explore in-app notifications and flood-related headlines
- **🚚 Resources** — Review sample resource information and demand summaries
- **🛟 Safety guide** — Read guidance for before, during, and after a flood
- **📈 Insights** — Explore sample operational summaries
- **🌓 Theme controls** — Switch between light and dark themes
- **📱 Responsive design** — Adapted for desktop and mobile screens

---

## Application Pages

| Route | Description |
| :--- | :--- |
| `/login` | Sign-in demonstration screen |
| `/dashboard` | Sample operational dashboard |
| `/alerts` | Flood alerts and related information |
| `/requests` | Rescue-request list, search, and review |
| `/requests/new` | New rescue-request interface |
| `/resources` | Resource information and sample demand summaries |
| `/safety` | Before-, during-, and after-flood safety guidance |
| `/insights` | Sample operational insights |
| `/profile` | Demonstration profile page |

---

## Technology Stack

| Technology | Purpose |
| :--- | :--- |
| Next.js | React application framework |
| React | User-interface components |
| JavaScript | Application logic |
| CSS | Shared styling |
| Tailwind CSS | Utility-based styling |
| Zod | Data and schema validation |
| `india-regions` | Indian state and district data |
| Node.js | Development runtime |
| npm | Package and dependency management |

---

## Getting Started

### Prerequisites

Before starting, ensure the following tools are installed:

- Node.js
- npm
- Git — optional
- A modern web browser

Verify Node.js and npm:

```bash
node --version
npm --version
```

### Installation

#### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

#### 2. Open the project directory

```bash
cd YOUR-REPOSITORY
```

#### 3. Install dependencies

```bash
npm install
```

#### 4. Start the development server

```bash
npm run dev
```

#### 5. Open the application

Visit:

```text
http://localhost:3000
```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm start` | Starts the production server after building |

### Production Build

```bash
npm run build
npm start
```

---

## Project Structure

The exact folder layout may vary. The application is organized around Next.js routes, React components, and shared styles.

```text
india-flood-response/
├── app/          # Next.js routes and page layouts
├── components/   # Reusable React components
├── public/       # Static assets
├── styles/       # Shared styles
├── package.json
├── package-lock.json
└── README.md
```

> [!NOTE]
> Update this section if your repository contains additional or differently named directories.

---

## Data Sources

| Source | Usage |
| :--- | :--- |
| [Central Water Commission](https://cwc.gov.in/) | Flood-warning information for monitored river stations |
| `india-regions` | Indian state and district data |
| [Next.js Documentation](https://nextjs.org/docs) | Framework documentation |
| [React Documentation](https://react.dev/) | Library documentation |

### About the Regional Dataset

The `india-regions` dataset is identified in the project documentation as being compiled by **TheMapsDaily** and licensed under **CC BY 4.0**.

> [!NOTE]
> External alert availability and accuracy depend on the original data source.
>
> Monitored river-station warnings are not a complete flood map for India.

---

## Demo Limitations

1. Sign-in and registration are temporary browser-session demonstrations, not production authentication.
2. The application does not use a real persistent database.
3. Rescue requests, response teams, and dashboard figures are fictional sample data.
4. The application does not contact emergency services or dispatch real rescue teams.
5. CWC warnings relate to monitored river stations and do not represent a complete geographic flood map.
6. This application is not an official government emergency service.
7. Assistance or rescue outcomes are not guaranteed.

> [!CAUTION]
> Do not enter real sensitive personal information or genuine emergency information into this demonstration.

---

## Future Enhancements

The following are proposed improvements rather than currently implemented features:

- Secure authentication and role-based authorization
- A persistent database for verified rescue-request records
- Map-based visualization of verified reports and affected locations
- Validated, near-real-time alerts from authorized providers
- Secure operator workflows for reviewing and assigning requests
- Auditing, monitoring, backups, and disaster-recovery processes
- Accessibility, security, performance, and reliability testing
- Integration with authorized emergency-management systems subject to approval and safeguards

---

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. Make and test your changes.
4. Commit the changes:

   ```bash
   git commit -m "Add: describe your change"
   ```

5. Push the branch and open a pull request.

Please explain the purpose of the change and include screenshots or test details where useful.

---

## License and Attribution

> [!IMPORTANT]
> No software license has currently been added to this project.

Add a software license before distributing or reusing the source code. This README does not assume or grant any license.

Third-party packages and datasets remain subject to their own licenses and terms.

The `india-regions` dataset is identified as **CC BY 4.0**. Retain the required attribution when using it.

---

## Contact

**Developer:** Ashif Ahmad
