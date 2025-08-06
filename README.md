# Tenex - Modern SaaS Boilerplate

A complete, production-ready boilerplate for building SaaS applications with modern tools and patterns.

## Features

✨ **Modern Stack**
- React 19 + TypeScript + Vite
- Tailwind CSS + ShadCN components
- React Router for SPA routing

🏗️ **Architecture**
- Feature Sliced Design (FSD) structure
- Convex backend with MSC pattern (Models/Services/Controllers)
- Better Auth for authentication

💳 **Integrations**
- Autumn.js for pricing and billing
- Better Auth plugin for Autumn
- Real-time data with Convex

🎨 **UI/UX**
- Dark mode support
- Responsive design
- Clean, modern interface
- Accessible components

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Fill in your Convex and Autumn configuration
   ```

3. **Set up Convex**
   ```bash
   npx convex dev
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── app/                    # App layer (providers, routing)
│   ├── providers/         # Global providers
│   └── router/            # Application routing
├── pages/                 # Feature pages (FSD)
│   ├── landing/           # Landing page
│   │   ├── api/          # Data layer
│   │   └── ui/           # UI components
│   ├── auth/             # Authentication pages
│   ├── dashboard/        # Main dashboard
│   ├── settings/         # Settings pages
│   └── pricing/          # Pricing page
└── shared/               # Shared resources
    ├── lib/              # Utilities and hooks
    └── ui/               # Reusable components

convex/                   # Backend (Convex)
├── models/               # Data models (plain TS functions)
├── services/             # Business logic
└── controllers/          # Public API endpoints
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Convex Commands

- `npx convex dev` - Start Convex development environment
- `npx convex deploy` - Deploy Convex functions
- `npx convex dashboard` - Open Convex dashboard

## Architecture Patterns

### MSC Backend Pattern
- **Models**: Plain TypeScript functions for database operations
- **Services**: Business logic and data processing
- **Controllers**: Public API endpoints (queries/mutations/actions)

### Feature Sliced Design
- **App**: Application-level configuration
- **Pages**: Route-level features with `api/` and `ui/` subdirectories
- **Shared**: Reusable components and utilities

## Authentication

The boilerplate includes a complete authentication system:

- Email/password authentication
- Session management with Better Auth
- Automatic user sync with Convex
- Protected routes and components

## Customization

1. **Branding**: Update colors in `tailwind.config.js`
2. **Features**: Add new pages following the FSD pattern
3. **Database**: Extend the schema in `convex/schema.ts`
4. **Components**: Add shared components in `src/shared/ui/`

## Deployment

1. Deploy Convex backend: `npx convex deploy`
2. Build the frontend: `npm run build`
3. Deploy the `dist/` folder to your hosting platform

## Support

For questions and support, please visit our documentation or contact support@tenex.dev.

---

Built with ❤️ for modern SaaS development.