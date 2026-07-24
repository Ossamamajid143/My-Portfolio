# Ossama Majid - Portfolio

A modern, interactive, and fully responsive personal portfolio built to showcase my projects, technical skills, certifications, and professional experience.

## Features

- Modern glassmorphic UI with smooth Framer Motion animations
- Fully responsive across all devices
- Interactive project showcase with 3D tilt cards and lightbox
- AI-powered chatbot and project review generator
- Dynamic PDF resume generation
- Skills and technologies section
- Professional experience timeline
- Certificate gallery
- Contact form

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- Express.js
- Google Gemini API
- Lucide React
- Motion (Framer Motion)
- PDFKit

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

Clone the repository:

```bash
git clone https://github.com/Ossamamajid143/Portfolio.git
```

Navigate into the project:

```bash
cd Portfolio
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root (optional - enables AI features):

```env
GEMINI_API_KEY=your_api_key_here
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:3000
```

## Project Structure

```text
src/
├── assets/
│   └── images/          # Project mockup screenshots
├── components/
│   ├── About.tsx        # About section with ID card
│   ├── AIChatbot.tsx    # Floating AI chatbot widget
│   ├── CertificatePreview.tsx  # Certificate renderer
│   ├── Certificates.tsx # Certificate gallery
│   ├── Contact.tsx      # Contact form
│   ├── Experience.tsx   # Experience timeline
│   ├── Footer.tsx       # Footer
│   ├── Header.tsx       # Navigation header
│   ├── Hero.tsx         # Hero with particle canvas
│   ├── Loader.tsx       # Preloader animation
│   ├── Projects.tsx     # Project gallery with 3D cards
│   ├── SectionHeader.tsx # Reusable section header
│   └── TechStack.tsx    # Technology grid
├── data.ts              # Central data store
├── index.css            # Global styles
├── main.tsx             # React entry point
├── resumePdf.ts         # PDF resume generation
└── types.ts             # TypeScript interfaces
```

## Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Author

**Ossama Majid**

Full Stack Developer | React.js | Next.js | TypeScript

- GitHub: https://github.com/Ossamamajid143
- LinkedIn: https://linkedin.com/in/ossama-majid-431779308
- Email: osamamajid143@gmail.com
