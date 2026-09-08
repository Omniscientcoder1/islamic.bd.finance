# Copilot Instructions for BFLI Website Frontend

## Project Overview
Next.js 15 website for Bangladesh Finance Limited Islamic (BFLI) with custom Express server on port 3001, featuring Islamic finance products, blog/news sections, and contact functionality.

## Architecture & Key Patterns

### Custom Server Setup
- Uses custom Express server ([server.js](../server.js)) instead of default Next.js server
- **Critical**: Always run `npm start` (production) or `npm run dev` (development), never `next start`
- Port 3001 configured via `PORT` env var or defaults in server.js
- Standalone output mode enabled in [next.config.js](../next.config.js#L5)

### Route Organization
- App Router structure with route groups: `app/(site)/` contains all public pages
- Client-side layout at [app/(site)/layout.tsx](../app/(site)/layout.tsx#L1-L37) wraps all routes with Header, Footer, ThemeProvider, ToastContext
- API routes in `app/api/` (e.g., [app/api/contact/route.ts](../app/api/contact/route.ts))

### Database & Environment
- MongoDB via Mongoose with connection pooling in [app/lib/mongoose.ts](../app/lib/mongoose.ts)
- **Environment variables required**:
  - `MONGO_URI` - MongoDB connection string (not MONGODB_URI)
  - `NODE_ENV` - Set to 'production' for production builds
  - `PORT` - Server port (default: 3001)
  - `NEXT_PUBLIC_API_URL` - Hardcoded in next.config.js as `https://api.islamic.bd.finance/api`
- Connection uses db name `contact_db` with singleton pattern (`isConnected` flag)

### Component Patterns
- **Static data vs API**: Blogs/news use static arrays in `app/utils/` ([blogs.ts](../app/utils/blogs.ts), [news.ts](../app/utils/news.ts)) with external URLs, NOT database
- **Form handling**: Contact form uses client-side submission → [app/utils/api.ts](../app/utils/api.ts) → [app/api/contact/route.ts](../app/api/contact/route.ts)
  - Maps `name` to `fullName` in backend
  - Manual sanitization and validation (no external libraries)
  - Saves to MongoDB Message model ([app/model/Message.ts](../app/model/Message.ts))
- **Toast notifications**: Use `react-hot-toast` via [app/context/ToastContext.tsx](../app/context/ToastContext.tsx)
- **Theme**: Dark mode via `next-themes` with class-based switching, default is light mode

### Styling & Design System
- Tailwind with custom config ([tailwind.config.js](../tailwind.config.js))
- Custom color palette: `primary` (#006BFF), `black` (#181C31), `blacksection` (#1C2136)
- Custom font sizes: `sectiontitle`, `hero`, `itemtitle`, etc.
- Framer Motion animations common (check existing components for variants)
- Image optimization: Next.js Image component with domains configured for cdn.sanity.io

### TypeScript Configuration
- `strict: false` in [tsconfig.json](../tsconfig.json) - avoid strict mode assumptions
- Path alias `@/*` maps to project root
- baseUrl set to `.` for absolute imports

## Development Workflows

### Running the Application
```bash
npm run dev    # Development mode with hot reload
npm run build  # Production build (creates .next folder)
npm start      # Production mode on port 3001 (requires build first)
npm run lint   # ESLint check
```

### Adding New Pages
1. Create in `app/(site)/[page-name]/page.tsx` to inherit layout
2. Use `"use client"` directive if using hooks, Framer Motion, or interactivity
3. Reference existing pages like [app/(site)/about/page.tsx](../app/(site)/about/page.tsx) for structure

### Adding API Routes
1. Create `app/api/[route-name]/route.ts`
2. Import `connectToDatabase()` from [app/lib/mongoose.ts](../app/lib/mongoose.ts)
3. Follow validation pattern from [app/api/contact/route.ts](../app/api/contact/route.ts):
   - Sanitize inputs with regex
   - Manual field length checks
   - Return `{ success: boolean, error?: string, data?: any }`

### Working with Models
- Models in `app/model/` follow Mongoose pattern
- Use `mongoose.models.ModelName || mongoose.model()` to prevent recompilation errors
- Always include TypeScript interface extending `Document`

### Adding Static Content (Blogs/News)
- Edit arrays in [app/utils/blogs.ts](../app/utils/blogs.ts) or [app/utils/news.ts](../app/utils/news.ts)
- Structure: `{ id, title, description, image, externalUrl }`
- Images go in `public/images/blog/` or `public/images/news/`
- Detail pages are placeholders linking to external URLs

## Project-Specific Conventions

### Naming
- Components use PascalCase, files use kebab-case or PascalCase inconsistently (check existing)
- TypeScript types in `types/` directory, lowercase filenames (e.g., `types/product.ts`)
- API routes use lowercase: `app/api/contact/route.ts`

### Code Organization
- Shared components in `components/` organized by feature (Header, Footer, Products, etc.)
- Each component folder has `index.tsx` as main export
- Data files (like `menuData.tsx`, `brandData.tsx`) co-located with components
- Utils in `app/utils/` for API helpers and static data

### Common Gotchas
- Contact form expects `fullName` in backend but `name` in frontend - mapping required
- Environment var is `MONGO_URI` not `MONGODB_URI` (old code commented out in mongoose.ts)
- Server runs on port 3001, not 3000 - avoids conflicts
- Dark mode classes like `dark:bg-black` require ThemeProvider setup
- Product categories hardcoded in [components/Products/Products.tsx](../components/Products/Products.tsx), not from CMS

### Dependencies of Note
- `next-themes` for dark mode
- `framer-motion` for animations (version 10.x)
- `react-hot-toast` for notifications
- `mongoose` for MongoDB (not native driver)
- `cheerio` and `open-graph-scraper` installed (possibly for future scraping)
- Using React 19 and Next.js 15 (latest versions)

## When Making Changes
- Check if page needs `"use client"` (hooks, motion, state = yes)
- For database operations, always call `connectToDatabase()` first in API routes
- Match existing animation patterns from [components/Hero/index.tsx](../components/Hero/index.tsx) or similar
- Follow existing validation style (manual, not libraries like Zod)
- Test both light and dark themes when changing UI
- Verify custom server still works after Next.js config changes
