# CollegeCompass

CollegeCompass is a modern Next.js 15 MVP for college discovery, comparison, and decision support. It demonstrates a clean frontend architecture with reusable UI systems, responsive layouts, and data-driven interactions using local mock data.

## Features

- Searchable college listing with filters and responsive grid view
- Dynamic college detail page with tabs, image gallery, courses, placements, reviews, and fee structure
- Side-by-side comparison for 2-3 colleges
- Predictor tool for exam rank recommendations
- Responsive, SaaS-like UI with modular, scalable component architecture

## Architecture

- `src/app` - App router pages and layout
- `src/components` - Reusable UI components grouped by feature
- `src/data` - Local mock college dataset
- `src/types` - Strongly typed domain models
- `src/utils` - Filter and recommendation logic
- `src/store` - Client state management for compare selections

## Run Locally

```bash
npm install
npm run dev
```

## Tradeoffs

- Kept state management lightweight using Zustand only for compare persistence.
- Avoided backend complexity by using local mock data and client-side filtering.
- Focused on responsive UI and reusable components rather than elaborate animation.

## Future Improvements

- Add pagination and remote data API integration
- Implement saved comparisons and personalization
- Add dark/light theme toggle with user preferences
- Add more predictor logic and exam types
