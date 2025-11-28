# TruthLine - AI-Powered Fact-Checking Platform

## Overview

TruthLine is a professional fact-checking web application that allows users to verify claims, rumors, news articles, and screenshots using AI-powered analysis. The platform provides evidence-backed responses with cited sources, presenting information in a clean, credible news-style interface. Users can interact with an AI chat assistant, verify text claims, upload screenshots for analysis, and browse trending fact-checks from the community.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and data fetching

**UI Component System:**
- shadcn/ui component library (New York style variant) built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Framer Motion for page transitions and component animations
- React Hook Form with Zod validation for form handling

**Design System:**
- Professional news-platform aesthetic inspired by Reuters and Associated Press
- Typography: Suisse/Inter for headings, Roboto for body text
- Color scheme: Primary dark blue (#0A1038), neutral backgrounds, accent highlights
- Glassmorphism effects, subtle shadows, and minimal animations for credibility
- Fully responsive grid layouts (mobile-first approach)

**Key Pages:**
- Home: Hero section with claim verifier and feature highlights
- Trending: Grid of recently verified claims with verdict badges
- Screenshot Checker: Drag-and-drop image upload for visual fact-checking
- Sources: Curated list of trusted fact-checking organizations
- About: Mission statement and contact form

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for API endpoints
- Separate dev/prod server entry points (index-dev.ts, index-prod.ts)
- Development mode uses Vite middleware for HMR; production serves static assets

**API Endpoints:**
- POST `/api/fact-check` - Verify text claims using AI
- POST `/api/screenshot` - Analyze uploaded images (multipart/form-data with Multer)
- POST `/api/chat` - Conversational AI assistant with session-based history
- GET `/api/trending` - Retrieve recent fact-checks
- POST `/api/contact` - Submit contact form messages

**AI Integration:**
- OpenAI GPT-5 for general chat interactions
- Perplexity API for web-search powered fact-checking with real-time sources
- Vision capabilities for screenshot text extraction and verification
- Structured responses include verdict (true/false/misleading/unverified), confidence score, evidence points, and citation sources

### Data Storage

**Database:**
- PostgreSQL via Neon serverless driver
- Drizzle ORM for type-safe database queries and schema management
- Connection string configured via `DATABASE_URL` environment variable

**Schema Design:**
- `fact_checks` table: Stores claim text, verdict, confidence, summary, evidence array (JSONB), sources array (JSONB), analysis type, optional image URL, timestamps
- `contact_submissions` table: Name, email, message, timestamp
- `chat_messages` table: Session ID, role (user/assistant), content, timestamp for persistent chat history

**Data Access Pattern:**
- Repository pattern via `DatabaseStorage` class implementing `IStorage` interface
- Methods for creating fact-checks, retrieving trending claims, storing contact submissions, and managing chat history

### External Dependencies

**Third-Party APIs:**
- OpenAI API (GPT-5 model) for conversational AI
- Perplexity API for fact-checking with web search and citation
- Both require API keys configured in environment variables

**Frontend Libraries:**
- @tanstack/react-query: Async state management
- react-dropzone: File upload UI
- date-fns: Date formatting
- framer-motion: Animation library
- nanoid: Unique ID generation

**Backend Libraries:**
- multer: File upload handling (5MB limit, images only)
- drizzle-orm & drizzle-kit: Database ORM and migrations
- @neondatabase/serverless: PostgreSQL driver
- zod: Runtime validation schemas

**Development Tools:**
- Replit-specific plugins for error overlays, dev banners, and cartographer (only in development)
- TypeScript compiler for type checking (noEmit mode)
- ESBuild for production bundling

### Authentication & Security

Currently, the application does not implement user authentication. All endpoints are publicly accessible. Session-based chat history uses client-generated session IDs (nanoid) without server-side validation.

### File Upload & Storage

Images uploaded for screenshot verification are handled in-memory by Multer (no persistent storage). The AI processes images directly from the request buffer. Image URLs in fact-checks are currently set to null (placeholder for future cloud storage integration).