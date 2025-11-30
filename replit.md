# Cross-Braced Truss 3D Viewer & CAD Analyzer

## Overview

This is an interactive 3D visualization and structural analysis application for Cross-Braced (X-Braced) Truss bridge designs. The application provides a professional CAD-style viewer with real-time 3D rendering, orbit controls, and comprehensive structural information panels. Built with React, Three.js, and modern web technologies, it delivers an engineering-focused interface inspired by professional CAD software like AutoCAD, Fusion 360, and SolidWorks.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript in a single-page application (SPA) architecture.

**3D Rendering Engine**: React Three Fiber (@react-three/fiber) serves as the declarative React wrapper around Three.js, providing WebGL-based 3D rendering capabilities. The @react-three/drei library adds helpful abstractions for common 3D operations (OrbitControls, Grid, Environment, PerspectiveCamera).

**UI Component System**: Shadcn UI component library built on Radix UI primitives, providing accessible, customizable components following the "New York" style variant. Components are locally installed (not via npm) and use class-variance-authority for variant management.

**Styling Approach**: Tailwind CSS with custom design tokens defined in CSS variables. The design system implements a technical engineering aesthetic with support for light/dark themes. Custom spacing units (2, 4, 6, 8) ensure consistent visual rhythm.

**State Management**: React Query (@tanstack/react-query) for server state management, with built-in caching and query invalidation. Local component state managed via React hooks (useState, useEffect, useRef).

**Routing**: Wouter for lightweight client-side routing, chosen over React Router for minimal bundle size.

**Form Handling**: React Hook Form with Zod schema validation via @hookform/resolvers for type-safe form management.

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript. The server follows a modular pattern with separate concerns for routing, storage, and static file serving.

**Development vs Production**: In development, Vite's middleware mode integrates with Express for hot module replacement (HMR). Production builds serve pre-built static assets from the dist/public directory.

**API Design**: RESTful API pattern with all routes prefixed with `/api`. The routes.ts file is structured to accept the HTTP server instance for potential WebSocket integration.

**Storage Layer**: Abstracted through an IStorage interface with a MemStorage in-memory implementation. This allows easy swapping to database-backed storage without changing application logic.

**Build System**: Custom esbuild configuration bundles server code with selective dependencies (allowlist approach) to reduce cold start times. Client code built via Vite with React plugin.

### Data Storage Solutions

**Database ORM**: Drizzle ORM configured for PostgreSQL dialect. Schema defined in shared/schema.ts for code sharing between client and server.

**Database Provider**: Neon Database (@neondatabase/serverless) for serverless PostgreSQL connections.

**Schema Design**: Currently implements a users table with UUID primary keys, username/password fields. Schema uses Drizzle's type inference for compile-time type safety.

**Migration Strategy**: Drizzle Kit manages schema migrations with files output to ./migrations directory. Push-based deployment via `db:push` script.

**Session Storage**: Prepared for connect-pg-simple integration for PostgreSQL-backed session storage, though express-session is included in dependencies.

### Design System Decisions

**Typography**: Inter/IBM Plex Sans for primary text, JetBrains Mono/Roboto Mono for technical data and measurements. Hierarchy uses Tailwind size classes (2xl, lg, sm, base) with semantic weight assignments.

**Layout Strategy**: Responsive 70/30 split (desktop) between 3D viewport and info panel, collapsing to stacked full-width on mobile. Fixed header spans full width at 14-unit height.

**Color System**: HSL-based with CSS custom properties for theme switching. Supports both light and dark modes with automatic detection via prefers-color-scheme. Blueprint-inspired technical aesthetic with neutral base colors.

**Interactive Elements**: Hover effects use elevation utilities (hover-elevate, active-elevate-2) for depth perception. Focus states use ring utilities for accessibility.

**3D Viewport Design**: Full-height canvas with floating control overlays (bottom-left for camera controls, top-right for view toggles). Persistent axis indicator for spatial orientation.

### Authentication & Authorization

**Pattern**: Passport.js with Local Strategy (passport-local) for username/password authentication.

**Session Management**: Express-session middleware with potential for both memory-based (memorystore) and PostgreSQL-based (connect-pg-simple) session storage.

**Password Security**: Prepared for bcrypt/argon2 hashing (not yet implemented in current codebase).

**Authorization Model**: User-based access control through database schema, extensible for role-based access control (RBAC).

## External Dependencies

### Third-Party Services

**Database Hosting**: Neon Database serverless PostgreSQL (configured via DATABASE_URL environment variable).

**Deployment Platform**: Vercel-optimized with vercel.json configuration. Framework detection set to Vite with SPA rewrites and security headers.

**Development Tools**: Replit integration via @replit/vite-plugin-runtime-error-modal, @replit/vite-plugin-cartographer, and @replit/vite-plugin-dev-banner for enhanced development experience.

### Key External Libraries

**3D Graphics**: Three.js ecosystem (three, @react-three/fiber, @react-three/drei, @types/three)

**UI Primitives**: Radix UI component collection (@radix-ui/react-*) for accessible, unstyled primitives

**Data Validation**: Zod for runtime type validation and drizzle-zod for ORM schema validation

**Utility Libraries**: 
- class-variance-authority for component variant logic
- clsx + tailwind-merge (via cn utility) for className composition
- date-fns for date manipulation
- nanoid for unique ID generation

**Build Tools**:
- Vite for frontend bundling with React plugin
- esbuild for server-side bundling
- tsx for TypeScript execution in development
- PostCSS with Tailwind and Autoprefixer

### API Integrations

Currently no external API integrations are implemented, but the architecture supports future additions through the centralized routing system and query client configuration.