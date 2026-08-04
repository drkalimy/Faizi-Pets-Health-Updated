# Faizi Pets Health Clinic - Official Hospital Web Platform

A high-performance, responsive web application for **Faizi Pets Health Clinic**, a premier 24/7 veterinary hospital located on Commercial Dr, opposite Dominion Mall, Bahria Safari Valley, Phase 8 Bahria Town, Rawalpindi.

Led by **Dr. Kalimullah Khan** (DVM, M.Phil, PhD Veterinary Microbiologist), the clinic provides clinical diagnostic micro-testing, cold-chain guaranteed vaccinations, surgeries, deworming, medicated grooming, 24/7 luxury pet boarding, Home & Farm Visits, and a full veterinary pharmacy.

---

## Key Features

- **Dynamic Healthcare Services Directory**: Specialized modal detail views for consultations, cold-chain vaccines, parasite control, medicated grooming, 24/7 boarding, and therapeutic diets.
- **Microbiology-Driven Doctor Profile**: Showcases Dr. Kalimullah Khan's qualifications, clinical philosophy, and diagnostic laboratory capabilities.
- **Interactive Vaccine & Deworming Calculator**: Instant age-tailored immunization schedule generation for dogs and cats with PDF/WhatsApp reminder export capabilities.
- **Real-Time Appointment Booking**: Interactive appointment scheduling with pre-selected service routing and automated WhatsApp/phone integration.
- **Deep Search & SEO Optimization**: Rich JSON-LD structured schemas (`VeterinaryClinic`, `FAQPage`, `BreadcrumbList`, `OfferCatalog`, `Service`), dynamic Open Graph tags, canonical URLs, and service deep-link hash routing (`#service/{id}`).
- **Facility Photo Gallery**: High-resolution, categorised visual tour of consultation suites, diagnostic lab, surgery theater, grooming spa, and natural lawn.
- **24/7 Emergency Quick Bar**: Sticky one-click emergency phone call and WhatsApp direct inquiry buttons for pet owners in Rawalpindi & Islamabad.

---

## Tech Stack

- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Motion
- **Build Tool**: Vite
- **Server / Runtime**: Node.js / Express (container routing on port 3000)

---

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- npm 9.0 or higher

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd dr-faizi-pets-clinic
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

---

## Development

Run the local development server:

```bash
npm run dev
```

The application will start on `http://localhost:3000`.

---

## Build

To compile the application for production deployment:

```bash
npm run build
```

The production output bundle will be generated in the `dist/` directory.

---

## Deployment

Preview production build locally:

```bash
npm run preview
```

Or run the Express production server:

```bash
npm start
```

---

## Environment Variables

| Variable Name | Description | Default / Required |
| --- | --- | --- |
| `PORT` | Container ingress binding port | `3000` |
| `NODE_ENV` | Environment identifier | `production` / `development` |

---

## License

Copyright © 2026 Faizi Pets Health Clinic. All rights reserved.
