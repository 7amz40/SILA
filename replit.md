# SILA - Real Estate Investment Platform

## Overview

SILA is an Arabic-language real estate crowdfunding platform that allows users to invest in curated property projects. The platform enables investors to browse available real estate projects, view investment details, and track their investment portfolio through a dashboard. The name "SILA" appears to be the platform brand, with the tagline "العقار بسهولة" (Real Estate Made Easy).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Project Architecture

#### Page Structure
- `index.html` - Landing page with hero section and platform statistics
- `projects.html` - Browse available investment projects
- `invest.html` - Investment details and process guide
- `dashboard.html` - Investor dashboard with portfolio stats
- `signup.html` - User registration page
- `login.html` - User login page

#### Frontend Architecture
- **Technology**: Static HTML/CSS/JavaScript with no frontend framework
- **Design Pattern**: Multi-page application (MPA) with separate HTML files for each route
- **Styling**: Custom CSS with CSS variables for theming, supports light/dark mode via `prefers-color-scheme`
- **Typography**: Google Fonts (Tajawal) for Arabic text support
- **RTL Support**: Pages are configured with `dir="rtl"` and `lang="ar"` for right-to-left Arabic layout


### Authentication System
- **Provider**: Replit Auth using OpenID Connect (OIDC)
- **Session Management**: PostgreSQL-backed sessions using `connect-pg-simple`
- **Session Duration**: 7 days TTL
- **Client-side Auth**: Uses `fetch('/api/auth/user')` to check authentication status and toggle UI elements accordingly

### Backend Architecture
- **Framework**: Express.js (inferred from Replit Auth integration files)
- **Authentication Middleware**: Passport.js with OpenID Connect strategy
- **Database ORM**: Drizzle ORM with PostgreSQL
- **API Pattern**: REST API with `/api/` prefix for backend routes

### Database Schema
- **Sessions Table**: Stores user sessions with `sid`, `sess` (JSONB), and `expire` fields
- **Users Table**: Stores user data with fields for `id`, `email`, `firstName`, `lastName`, `profileImageUrl`, `createdAt`, `updatedAt`

### Key API Endpoints
- `GET /api/auth/user` - Get current authenticated user
- `GET /api/login` - Initiate login flow
- `GET /api/logout` - Log out user

## External Dependencies

### Third-Party Services
- **Replit Auth**: OpenID Connect authentication via Replit's OIDC provider (`https://replit.com/oidc`)
- **Google Fonts**: Tajawal font family for Arabic typography
- **Unsplash**: External images for project cards and hero backgrounds

### Database
- **PostgreSQL**: Primary database for user data and session storage
- **Drizzle ORM**: Type-safe database queries and schema management

### NPM Packages (Inferred from integration files)
- `express` - Web server framework
- `express-session` - Session middleware
- `connect-pg-simple` - PostgreSQL session store
- `passport` - Authentication middleware
- `openid-client` - OpenID Connect client
- `drizzle-orm` - Database ORM
- `@tanstack/react-query` - Data fetching (client-side, if React is added)
- `memoizee` - Function memoization for OIDC config caching