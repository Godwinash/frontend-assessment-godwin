Checkit Product Explorer

A production-ready Content Explorer web application built with Next.js, TypeScript, and Tailwind CSS.

The app allows users to browse, search, filter, and explore products from a public API through a clean, responsive, and performant interface.

 Live Demo

([https://frontend-assessment-godwin.vercel.app])

 Features
Server-side rendered product listing (SSR)
Dynamic product detail pages (/items/[id])
Debounced search (500ms)
Category filtering with URL sync
Pagination with preserved query state
Empty state, loading skeleton, and error handling
Fully responsive grid layout (mobile, tablet, desktop)
SEO metadata for detail pages
Basic component testing with Vitest

 Tech Stack
Framework: Next.js (App Router)
Language: TypeScript (strict mode)
Styling: Tailwind CSS
Data Fetching: Native fetch with Next.js caching
Testing: Vitest + React Testing Library

 Setup Instructions
git clone <your-repo-url>
cd frontend-assessment-godwin
npm install
npm run dev

Open in browser:

http://localhost:3000

 Architecture Decisions
Next.js App Router
Enables server components and structured routing
Improves performance via server-side rendering
API Layer (lib/api.ts)
Centralized data fetching logic
Keeps UI components clean and reusable
Component-Based Structure
Reusable UI units (ProductCard, Grid, Filters, Pagination)
Global Type Definitions (types/)
Prevents duplication and ensures type safety
URL-Driven State
Search, category, and pagination are stored in URL params
Enables shareable and bookmarkable state

 Performance Optimizations
Next.js Image Optimization (next/image)
Responsive images with lazy loading and proper sizing
Caching Strategy
Used revalidate: 300 to reduce API calls and improve performance
Server-Side Data Fetching
Reduces client workload and improves initial load performance
Debounced Search
Prevents unnecessary requests and improves UX

 Trade-offs & Limitations
Search and category filters cannot be combined fully via API due to API limitations
When both are used, search takes priority over category
Pagination reflects server data, not filtered subsets during search
State management kept simple using React built-ins instead of external libraries

 Testing

Basic tests implemented using Vitest:

Empty state rendering
Pagination behavior

Run tests:

npm 

 What I’d Improve with More Time
Combine search + category + pagination fully via API
Add accessibility improvements (ARIA roles, keyboard navigation)
Increase test coverage (API layer and more UI components)
Add animations and micro-interactions
Implement infinite scrolling as an alternative to pagination

 Deployment

Deployed using:

Vercel (or Cloudflare Workers if used)
👨 Author

Godwin Ashiekaa
Software Developer

 Final Note

This project focuses on clean architecture, performance, and engineering decisions rather than feature overload, aligning with the goals of the assessment.
