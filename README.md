# NewsHub - Real-Time News Aggregator

A modern, responsive news aggregation web app built with Next.js 14, TypeScript, and Tailwind CSS. Features AI-powered summaries, country filtering (India/Global), category-based news, and search functionality.

## Features

- **AI-Powered Summaries**: Each news article includes a concise AI-generated summary and key points
- **Country Filtering**: Toggle between India-specific and global news
- **8 Categories**: Sports, Food, War, Technology, Entertainment, Business, Health, World
- **Search**: Full-text search across headlines and descriptions
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Modern UI**: Clean, user-friendly interface with smooth transitions

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **Date Formatting**: date-fns
- **State Management**: React hooks with useState/useMemo

## Project Structure

```
news-aggregator/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Homepage
│   │   ├── layout.tsx            # Root layout
│   │   ├── globals.css           # Global styles
│   │   ├── category/[slug]/     # Category pages
│   │   └── topic/[id]/          # Topic detail pages
│   ├── components/
│   │   ├── Navbar.tsx            # Navigation with search/filter
│   │   ├── NewsCard.tsx          # News card component
│   │   └── Footer.tsx            # Footer component
│   ├── lib/
│   │   ├── data.ts               # Mock news data
│   │   └── utils.ts              # Utility functions
│   └── types/
│       └── index.ts              # TypeScript types
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd news-aggregator
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file (optional for demo):
```bash
cp .env.local.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Building for Production

```bash
npm run build
npm start
```

## API Integration (For Production)

To connect to real news APIs and enable AI summarization:

### News API
1. Get a News API key from [NewsAPI.org](https://newsapi.org) or [GNews](https://gnews.io)

### Gemini AI (for summaries)
1. Get a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Add the keys to `.env.local`:
```
NEWS_API_KEY=your_news_api_key
GEMINI_API_KEY=your_gemini_api_key
```

The app includes API routes:
- `GET /api/news` - Fetch news with filters
- `GET /api/news/[id]` - Get single article
- `POST /api/summarize` - Generate AI summary using Gemini

## Design

The app uses a clean, modern design with:
- Primary Color: Deep Blue (#1E3A8A)
- Secondary Color: Orange (#F97316)
- Background: Light Gray (#F8FAFC)
- Typography: Inter font family

## License

MIT License