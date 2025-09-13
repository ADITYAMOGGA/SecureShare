# SecureShare - Professional File Transfer Application

## Overview

SecureShare is a modern file sharing application that enables secure, temporary file transfers between users. The application provides a WeTransfer-like experience with a single-page layout featuring two main sections: Upload (Send Files) and Download (Receive Files). Users can upload single or multiple files, set expiry times, add password protection, and share files using simple 5-digit codes.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**React SPA with TypeScript**: The application is built as a single-page application using React with TypeScript for type safety. The UI follows a two-section layout that's responsive - side-by-side on desktop and stacked on mobile.

**Shadcn/UI Component Library**: Uses a comprehensive UI component library built on Radix UI primitives, providing accessible and customizable components. The design system emphasizes a dark theme with professional styling reminiscent of modern file-sharing platforms.

**State Management**: Uses React Query (TanStack Query) for server state management and local React state for UI interactions. File animations are handled through a custom animation provider using Framer Motion.

**Routing**: Implements client-side routing with Wouter for lightweight navigation handling.

### Backend Architecture

**Express.js REST API**: The server provides RESTful endpoints for file upload, download, and metadata operations. Uses TypeScript throughout for consistency with the frontend.

**File Processing**: Handles single and multiple file uploads with automatic ZIP compression for multiple files. Uses Multer for multipart form handling and Archiver for ZIP creation.

**In-Memory Storage**: Currently implements an in-memory storage system for file metadata and user data, designed to be easily replaceable with database storage.

### Data Storage Solutions

**File Storage**: Physical files are stored in a local uploads directory with unique identifiers. The system generates 5-digit alphanumeric share codes for easy sharing.

**Database Schema**: Prepared for PostgreSQL with Drizzle ORM, featuring file shares table with expiry dates, password hashing, and file metadata. Includes proper indexing on share codes for fast lookups.

**Data Models**: Structured around FileShare entities containing file metadata, security settings, and expiration information.

### Authentication and Authorization

**Password Protection**: Optional password protection for shared files using bcrypt for secure password hashing. Passwords are validated server-side before allowing downloads.

**Share Code System**: Uses cryptographically random 5-digit codes for file access, providing security through obscurity while maintaining usability.

**Expiry Management**: Time-based access control with configurable expiry periods (10 minutes to 24 hours) and automatic cleanup of expired files.

### User Interface Design

**Design System**: Follows a professional dark theme with electric blue accents, using Inter font family for clean typography. Components use consistent spacing, hover states, and micro-interactions.

**Responsive Layout**: Mobile-first design that adapts from stacked mobile layout to side-by-side desktop layout. Uses Tailwind CSS for responsive utilities and consistent styling.

**Animation System**: Custom animation layer for file upload feedback, featuring flying file icons that settle into organized slots with smooth transitions.

## External Dependencies

**Database**: Configured for Neon PostgreSQL with Drizzle ORM for type-safe database operations

**UI Framework**: Radix UI primitives for accessible component foundations

**Styling**: Tailwind CSS for utility-first styling with custom design tokens

**File Processing**: Archiver for ZIP file creation, Multer for file upload handling, Mime-types for file type detection

**Security**: bcryptjs for password hashing

**Development Tools**: Vite for build tooling, TypeScript for type safety, Framer Motion for animations

**Fonts**: Google Fonts integration (Inter, JetBrains Mono) for typography

**Query Management**: TanStack React Query for server state management and caching