import expenseTrackerPreview from '../assets/expense-tracker-preview.png';
import weatherForecastPreview from '../assets/weather-forecast-preview.png';

/**
 * Verified portfolio projects sourced from the live deployment,
 * repository, and resume.
 */
export const projects = [
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    subtitle: 'LedgerLeaf — Full-Stack Personal Finance App',
    featured: true,
    status: 'Live',
    image: expenseTrackerPreview,
    imageAlt:
      'LedgerLeaf Expense Tracker dashboard showing total balance, income, expenses, spending overview charts, and recent transactions.',
    summary:
      'A responsive full-stack web application for tracking personal income, expenses, category budgets, and spending trends through a clean dashboard.',
    problem:
      'Personal finances are easy to lose track of when income and daily expenses live in scattered notes or spreadsheets. LedgerLeaf centralizes transactions, category limits, and monthly summaries in one organized workspace.',
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
    ],
    features: [
      'Session-based authentication with HTTP-only JWT cookies and bcrypt password hashing',
      'Dashboard displaying total balance, income, expenses, recent activity, and spending charts',
      'Full transaction management with add, edit, delete, search, type/category filters, and date ranges',
      'Default and custom expense/income categories with monthly budget limits and usage tracking',
      'Reports view across 3M, 6M, and 12M periods with savings rate, category breakdown, and monthly summary table',
      'Persistent user settings for display name, currency (USD, EUR, GBP, INR), and monthly budget goal',
    ],
    liveUrl: 'https://expense-tracker-frontend-six-chi.vercel.app',
    repoUrl: 'https://github.com/Techie303/expense-tracker',
  },
  {
    id: 'weather-forecast-app',
    title: 'Weather Forecast App',
    subtitle: 'Full-Stack Weather Dashboard & Flask REST API',
    featured: true,
    status: 'Live',
    image: weatherForecastPreview,
    imageAlt:
      'Weather Forecast App dashboard showing Pune live weather conditions, temperature, humidity, wind speed, visibility, saved status, and hourly forecast strip.',
    summary:
      'A responsive full-stack weather dashboard powered by a modular Python Flask REST API, SQLite persistence, and live Open-Meteo geocoding and forecast services.',
    problem:
      'Checking weather across multiple cities often relies on cluttered sites or direct client-side API calls without validation. This application routes requests through a secure Flask backend with input validation, timeouts, clean error states, and saved favourite locations.',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Python',
      'Flask',
      'SQLite',
      'REST APIs',
      'Open-Meteo API',
      'Vercel',
    ],
    features: [
      'Live city search with debounced autocomplete suggestions and full keyboard combobox navigation',
      'Current weather dashboard with dynamic day/night inline SVG icons, feels like, humidity, wind direction, visibility, and pressure',
      'Scrollable 24-hour outlook and interactive 5-day forecast with gradient temperature range bars and selectable daily summaries',
      'Celsius and Fahrenheit conversion across temperature, wind speed, and visibility with localStorage persistence',
      'SQLite-backed favourite cities (duplicate prevention) and recent search history with relative timestamps',
      'Security headers (CSP, nosniff, frame denial), parameterised SQL queries, and 21 automated Python unittest checks',
    ],
    liveUrl: 'https://weather-forecast-app-delta-sepia.vercel.app',
    repoUrl: 'https://github.com/Techie303/weather-forecast-app',
  },
  {
    id: 'job-application-tracker',
    title: 'Job Application Tracker',
    subtitle: 'Web Application',
    featured: false,
    status: 'In Development',
    summary:
      'Currently developing a job application tracker using HTML, CSS, and JavaScript.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    features: [],
    liveUrl: null,
    repoUrl: null,
  },
];
