# Stock Dashboard

A real-time stock price dashboard built with React, TypeScript, and Tailwind CSS. This application fetches live stock data from Finnhub API and displays it in a clean, responsive interface.

## Features

### Core Features
- **Real-time Stock Data**: Fetches current stock prices, changes, and percentage changes from Finnhub API
- **Responsive Table View**: Desktop shows a full table; mobile displays data as cards
- **Sortable Columns**: Click column headers to sort by symbol, price, or change percentage
- **Visual Change Indicators**: Green for gains, red for losses with directional arrows

### Bonus Features
- **Search & Add Stocks**: Add any valid stock symbol to your watchlist
- **Remove Stocks**: Remove stocks you no longer want to track
- **Auto-Refresh**: Toggle automatic data refresh every 30 seconds
- **Dark Mode**: System-aware dark mode with manual toggle
- **Summary Cards**: View top gainer, top loser, and market overview at a glance
- **Loading Skeletons**: Smooth loading experience with skeleton placeholders
- **Error Handling**: User-friendly error messages with retry functionality

## Technology Stack

- **React 18** - UI library with hooks
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Finnhub API** - Real-time stock market data

## Project Structure

```
src/
├── components/          # React components
│   ├── ErrorMessage.tsx # Error display with retry
│   ├── Footer.tsx       # App footer
│   ├── Header.tsx       # App header with controls
│   ├── LoadingSpinner.tsx # Loading indicators
│   ├── SearchBar.tsx    # Stock symbol search
│   ├── StockTable.tsx   # Main data table/cards
│   └── index.ts         # Component exports
├── hooks/               # Custom React hooks
│   ├── useDarkMode.ts   # Dark mode management
│   ├── useStocks.ts     # Stock data fetching
│   └── index.ts         # Hook exports
├── services/            # API services
│   ├── stockApi.ts      # Finnhub API integration
│   └── index.ts         # Service exports
├── types/               # TypeScript interfaces
│   ├── stock.ts         # Stock data types
│   └── index.ts         # Type exports
├── utils/               # Utility functions
│   ├── formatters.ts    # Data formatting helpers
│   └── index.ts         # Utility exports
├── App.tsx              # Main application component
├── index.css            # Tailwind CSS imports
└── main.tsx             # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Finnhub API key (free tier available)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/stock-dashboard.git
   cd stock-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example env file
   cp .env.example .env
   ```

4. **Add your Finnhub API key**

   Get a free API key from [finnhub.io](https://finnhub.io/register) and add it to your `.env` file:
   ```
   VITE_FINNHUB_API_KEY=your_api_key_here
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## API Information

This project uses the [Finnhub Stock API](https://finnhub.io/docs/api). The free tier includes:
- 60 API calls per minute
- Real-time US stock quotes
- Access to major stock symbols

**Note**: Stock data may be delayed up to 15 minutes on the free tier.

## Default Watchlist

The dashboard starts with these stocks:
- AAPL (Apple Inc.)
- GOOGL (Alphabet Inc.)
- MSFT (Microsoft Corporation)
- AMZN (Amazon.com Inc.)
- TSLA (Tesla Inc.)
- META (Meta Platforms Inc.)
- NVDA (NVIDIA Corporation)
- JPM (JPMorgan Chase & Co.)
- V (Visa Inc.)
- JNJ (Johnson & Johnson)

## Design Decisions

### Architecture
- **Component-based structure**: Each component has a single responsibility
- **Custom hooks**: Encapsulate complex logic for reusability
- **TypeScript throughout**: Full type safety for better maintainability
- **Service layer**: API calls isolated from UI components

### Styling
- **Tailwind CSS**: Rapid development with utility classes
- **Custom color palette**: Semantic colors for gains (green) and losses (red)
- **Mobile-first**: Responsive design starting from mobile breakpoints
- **Dark mode**: CSS class-based with localStorage persistence

### Performance
- **Rate limiting**: Built-in rate limiter to prevent API overuse
- **Optimistic updates**: UI updates while data is loading
- **Debounced search**: Prevents excessive API calls during typing

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning or as a starting point for your own projects.

## Acknowledgments

- [Finnhub](https://finnhub.io/) for the free stock market API
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Vite](https://vitejs.dev/) for the blazing fast build tool
