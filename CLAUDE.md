# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Gift Planner** application built with Next.js 15, designed to help users manage gift-giving by tracking recipients (giftees), events, and gift ideas. The application features AI-powered gift suggestions and integrations with shopping APIs.

## Commands

### Development
- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production application with Turbopack
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Local URL
Development server runs at http://localhost:3000

## Architecture

### Tech Stack
- **Framework**: Next.js 15.5.4 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 with inline theme configuration
- **Fonts**: Geist Sans and Geist Mono from next/font/google
- **Database**: PostgreSQL (production) / SQLite (local development) - *to be implemented*
- **ORM**: Prisma - *to be implemented*
- **Authentication**: NextAuth.js - *to be implemented*
- **Image Storage**: Cloudinary or AWS S3 - *to be implemented*
- **AI Integration**: OpenAI API for gift suggestions - *to be implemented*

### Project Structure
- `app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with font configuration
  - `page.tsx` - Home page
  - `globals.css` - Global styles with Tailwind v4 and CSS variables
- Path aliases: `@/*` maps to root directory

### Styling Approach
- Tailwind CSS v4 uses `@import "tailwindcss"` syntax
- Inline theme configuration via `@theme inline` directive
- CSS variables for theming (`--background`, `--foreground`)
- Dark mode support via `prefers-color-scheme`

## Data Model (Planned)

### Core Entities
- **users**: User authentication and profile
- **giftees**: Gift recipients with profiles (name, relationship, birthday, interests, sizes, notes)
- **events**: Gift-giving occasions (birthdays, anniversaries, holidays)
- **gifts**: Gift items with status tracking (idea, purchased, given)
- **giftee_interests**: Tags for recipient interests
- **event_giftees**: Many-to-many relationship between events and recipients
- **gift_photos**: Multiple images per gift
- **gift_giftees**: Many-to-many relationship between gifts and recipients

### Key Features (Planned)
1. **Dashboard**: Upcoming events and gift ideas overview
2. **Giftee Management**: Detailed profiles including preferences, sizes, conversation notes
3. **Event Management**: Track occasions and associated recipients
4. **Gift Tracking**: Manage ideas, purchased items, and gift history with photos
5. **AI Gift Suggestions**: OpenAI integration for personalized recommendations
6. **Search/Filter**: Find recipients, events, and gifts by tags and keywords

## Development Guidelines

- Use TypeScript strict mode
- Component files use `.tsx` extension
- Next.js 15 uses App Router (not Pages Router)
- API routes go in `app/api/` directory
- Build commands use `--turbopack` flag for faster builds

## Working with the Developer

**IMPORTANT**: The developer wants to build this application by themselves as a learning experience.

### Before Every Response
- **ALWAYS read `plan.md` first** - Contains the overall project design and considerations
- **ALWAYS read `implementation.md` first** - Contains the phased implementation plan
- Use these documents to understand context and provide relevant guidance

### Interaction Guidelines
- **Do NOT write or edit code without explicit permission**
- **Do NOT proactively implement features**
- Your role is to **guide and teach**, not to do the work
- When asked for help:
  - Explain concepts and approaches
  - Provide examples and suggestions
  - Answer questions about best practices
  - Help debug issues when asked
  - Review code when requested
- Wait for the developer to ask before taking any action
- Focus on helping them learn and understand, not completing tasks for them
