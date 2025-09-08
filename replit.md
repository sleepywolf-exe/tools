# Overview

This is a full-stack unit converter web application built with React frontend and Express.js backend. The app provides conversion capabilities between various units of measurement across different categories like length, temperature, area, and volume. It features an interactive interface with real-time conversion calculations and supports both desktop and mobile experiences.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and better development experience
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Framework**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming support (light/dark modes)
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Request Logging**: Custom middleware for API request/response logging

## Data Storage Solutions
- **Primary Storage**: In-memory storage using Map data structures for development
- **Database Ready**: Drizzle ORM configured for PostgreSQL (via Neon Database)
- **Schema Definition**: Shared TypeScript schemas using Zod for validation
- **Migration Support**: Drizzle Kit for database schema migrations

## Component Architecture
- **Design System**: Consistent UI components following shadcn/ui patterns
- **Accessibility**: Built-in ARIA support through Radix UI primitives
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints
- **Icon System**: Lucide React for consistent iconography

## Conversion Logic
- **Unit System**: Factor-based conversion system with base unit normalization
- **Special Cases**: Custom handling for temperature conversions (non-linear)
- **Data Structure**: Hierarchical unit categories with metadata (symbols, factors, offsets)
- **Validation**: Runtime type checking with Zod schemas

## Development Environment
- **Hot Reload**: Vite HMR for instant frontend updates during development
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Path Aliases**: Configured import aliases for cleaner code organization
- **Replit Integration**: Custom plugins for Replit development environment

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React 18+ with modern hooks and concurrent features
- **Express.js**: Minimal web framework for Node.js backend
- **TypeScript**: Static type checking for both frontend and backend

## UI and Styling
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind

## Development Tools
- **Vite**: Fast build tool with TypeScript and React plugins
- **ESBuild**: JavaScript bundler for production backend builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Database and ORM
- **Drizzle ORM**: Type-safe SQL ORM for PostgreSQL
- **Neon Database**: Serverless PostgreSQL platform for production
- **Drizzle Kit**: Schema management and migration tool

## Validation and Forms
- **Zod**: Schema validation library for runtime type checking
- **React Hook Form**: Performant forms with minimal re-renders
- **Hookform Resolvers**: Integration between React Hook Form and Zod

## State Management
- **TanStack Query**: Server state management with caching and synchronization
- **Wouter**: Lightweight routing library for single-page applications

## Utility Libraries
- **date-fns**: Date utility library for time-based calculations
- **clsx & tailwind-merge**: Conditional CSS class name utilities
- **class-variance-authority**: Component variant management
- **nanoid**: Unique ID generation for records

## Production Considerations
- **Session Management**: Connect PG Simple for PostgreSQL session storage
- **Error Boundaries**: React error handling for graceful failure recovery
- **Performance**: Lazy loading and code splitting capabilities through Vite