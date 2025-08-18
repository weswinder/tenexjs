# tenex.sh - Modern SaaS Boilerplate

A complete, production-ready boilerplate for building SaaS applications with modern tools and patterns. Build better products **faster**.

## Features

✨ **Modern Stack**
- React 19 + TypeScript + Vite
- Tailwind CSS + ShadCN components
- React Router for SPA routing
- Feature Sliced Design architecture

🏗️ **Backend & Authentication**
- Convex real-time backend with MSC pattern
- Better Auth with email/password authentication
- Type-safe end-to-end development
- Automatic scaling and deployment

💳 **Billing & Payments**
- Autumn.js integration for pricing pages
- Better Auth + Autumn plugin compatibility
- Ready-to-use pricing components

🎨 **UI/UX**
- Sleek black and white design with red accents
- Complete dark/light/system theme support
- Responsive design with mobile-first approach
- Accessible components with keyboard navigation
- Professional monospace typography

📚 **Documentation**
- Complete documentation system built-in
- Getting started guides
- Architecture explanations
- Deployment instructions
- Configuration examples

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Configure your Convex URL and Better Auth settings
   ```

3. **Start development servers**
   ```bash
   # Terminal 1: Start frontend
   npm run dev
   
   # Terminal 2: Start Convex backend
   npx convex dev
   ```

4. **Visit the application**
   - Frontend: http://localhost:5173
   - Convex Dashboard: http://localhost:3210
   - Documentation: http://localhost:5173/docs

## Project Structure

```
tenex/
├── src/
│   ├── app/              # App layer (providers, routing)
│   │   ├── providers/    # Theme, Convex, routing providers
│   │   └── router/       # Application routing logic
│   ├── pages/            # Feature pages (FSD pattern)
│   │   ├── landing/      # Landing page with hero & features
│   │   ├── docs/         # Complete documentation system
│   │   ├── auth/         # Authentication modal system
│   │   ├── dashboard/    # Protected dashboard
│   │   ├── settings/     # User settings (general/profile/billing)
│   │   └── pricing/      # Pricing page with Autumn.js
│   ├── shared/           # Shared resources
│   │   ├── lib/          # Utilities, auth hooks, theme logic
│   │   └── ui/           # Reusable ShadCN components
│   └── contexts/         # React contexts (theme, project state)
├── convex/               # Real-time backend
│   ├── models/           # Database operations (plain TS)
│   ├── services/         # Business logic layer
│   ├── controllers/      # Public API (queries/mutations)
│   ├── auth.ts           # Better Auth component setup
│   ├── createAuth.ts     # Auth configuration
│   ├── http.ts           # HTTP routes for auth
│   └── schema.ts         # Database schema
└── public/               # Static assets
```

## Available Scripts

### Frontend Development
- `npm run dev` - Start Vite development server (port 5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend Development (Convex)
- `npx convex dev` - Start Convex development environment
- `npx convex deploy` - Deploy Convex functions to production
- `npx convex dashboard` - Open Convex dashboard
- `npx convex docs` - Launch Convex documentation

## Architecture Patterns

### MSC Backend Pattern
- **Models**: Plain TypeScript functions for database operations
- **Services**: Business logic and data processing
- **Controllers**: Public API endpoints (queries/mutations/actions)

### Feature Sliced Design
- **App**: Application-level configuration
- **Pages**: Route-level features with `api/` and `ui/` subdirectories
- **Shared**: Reusable components and utilities

## Key Features in Detail

### 🔐 Authentication System
- **Better Auth Integration**: Enterprise-grade authentication with session management
- **"Awaiting Auth" Pattern**: Smooth authentication flows without race conditions  
- **Protected Routes**: Automatic redirection for authenticated/unauthenticated users
- **User Profile Management**: Complete settings pages for user data

### 🎨 Theme System
- **Multi-mode Support**: Light, dark, and system preference detection
- **Persistent Settings**: Theme preferences saved to localStorage
- **Professional Design**: Sleek black/white with tasteful red accents
- **Monospace Typography**: IBM Plex Mono for technical aesthetic

### 📚 Built-in Documentation
- **Complete Docs Site**: Comprehensive documentation at `/docs`
- **Interactive Navigation**: Sidebar with icons and active states
- **Code Examples**: Syntax-highlighted examples for all patterns
- **Deployment Guides**: Step-by-step production deployment instructions

### 🏗️ Scalable Architecture
- **Feature Sliced Design**: Organized by features, not file types
- **MSC Backend**: Models/Services/Controllers for clean separation
- **Type Safety**: End-to-end TypeScript with Convex integration
- **Real-time Data**: Automatic synchronization with Convex React hooks

## Environment Setup

Required environment variables in `.env.local`:

```bash
# Convex Configuration
VITE_CONVEX_URL=https://your-deployment.convex.cloud
VITE_CONVEX_SITE_URL=http://localhost:5173

# Better Auth Configuration
BETTER_AUTH_SECRET=your-secret-key-at-least-32-characters
BETTER_AUTH_URL=http://localhost:5173

# Optional: Email Configuration (for production)
SMTP_HOST=smtp.your-provider.com
SMTP_PORT=587
SMTP_USER=your-email@domain.com
SMTP_PASS=your-email-password
```

## Customization Guide

### 🎨 Theming
1. **Colors**: Modify `tailwind.config.js` and `src/index.css` CSS variables
2. **Typography**: Update font families in Tailwind config
3. **Components**: Extend ShadCN components in `src/shared/ui/`

### 🔧 Adding Features
1. **New Pages**: Follow FSD pattern with `api/` and `ui/` folders
2. **Backend Logic**: Add models, services, and controllers in `convex/`
3. **Database**: Extend schema in `convex/schema.ts`
4. **Routes**: Add to router in `src/app/router/Router.tsx`

## Deployment

### Production Deployment
1. **Convex Backend**:
   ```bash
   npx convex deploy --prod
   ```

2. **Frontend (Vercel)**:
   ```bash
   npm run build
   vercel --prod
   ```

3. **Environment Variables**: Configure production secrets in hosting dashboard

For detailed deployment instructions, visit the [deployment documentation](http://localhost:5173/docs/deployment).

## Documentation

Complete documentation is available at `/docs` and includes:

- **Getting Started**: Quick setup and first steps
- **Architecture**: FSD and MSC patterns explained
- **Authentication**: Better Auth configuration and usage
- **Convex Backend**: Database and API development
- **Deployment**: Production deployment guides
- **Configuration**: Environment and build settings

## Support

For questions about tenex:
- 📖 Read the built-in documentation at `/docs`
- 🐛 Report issues on GitHub
- 💬 Join our community discussions

---

**tenex.sh** - Build better products, faster. 🚀