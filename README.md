# Product Store

A high-performance React application that displays product data from the [Fake Store API](https://fakestoreapi.com/). Built with modern React patterns, Redux Toolkit for state management, and Tailwind CSS for styling.

## 🚀 Features

### Core Features

- **User Authentication**: Simple login page with local storage persistence
- **Product Listing**: Grid view with product image, title, price, and category
- **Product Details**: Modal view with complete description and ratings
- **Product Update**: Edit product title, price, description, and category
- **Product Deletion**: Delete products with confirmation dialog

### Advanced Features

- **Infinite Scrolling**: Load more products as you scroll
- **Search & Filter**: Search by title/description and filter by category
- **Skeleton Loading**: Beautiful loading states for better UX
- **Window Focus Revalidation**: Auto-refresh data when tab regains focus
- **Optimistic Updates**: Instant UI feedback for mutations
- **Toast Notifications**: User-friendly feedback using Sonner

## 🛠️ Tech Stack

- **React 19** - UI Library
- **Redux Toolkit (RTK Query)** - State Management & Data Fetching
- **React Router v7** - Client-side Routing
- **Tailwind CSS v4** - Utility-first CSS Framework
- **Sonner** - Toast Notifications
- **Lucide React** - Icon Library
- **Vite** - Build Tool

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── layout/         # Layout components (Header, MainLayout)
│   ├── products/       # Product-related components
│   └── ui/             # Reusable UI components
├── constants/          # App configuration and constants
├── pages/              # Page components
├── store/
│   ├── api/            # RTK Query API definitions
│   └── slices/         # Redux slices
├── utils/              # Helper functions
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd product-store
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Login Credentials

- **Username**: `user`
- **Password**: `password`

## 📜 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## 🔧 Key Implementation Details

### State Management

- **RTK Query** handles all API calls with automatic caching
- **Redux slices** manage UI state (filters, modals, pagination)
- **Local Storage** persists authentication across page reloads

### Caching Strategy

- Products are cached and served from cache on subsequent requests
- Cache is automatically invalidated after mutations
- Data revalidates when the browser window regains focus

### Performance Optimizations

- Infinite scroll with Intersection Observer API
- Debounced search input (300ms)
- Optimistic updates for edit/delete operations
- Lazy loading for product images
- Memoized filtered products list

### Error Handling

- Graceful error states with retry functionality
- Toast notifications for user feedback
- Form validation with inline error messages

## 🎨 UI/UX Features

- Responsive design (mobile-first)
- Skeleton loaders during data fetching
- Smooth animations and transitions
- Accessible components with proper ARIA attributes
- Clean, modern design with Tailwind CSS

## 📝 API Endpoints Used

| Method | Endpoint               | Description          |
| ------ | ---------------------- | -------------------- |
| GET    | `/products`            | Fetch all products   |
| GET    | `/products/{id}`       | Fetch single product |
| PUT    | `/products/{id}`       | Update product       |
| DELETE | `/products/{id}`       | Delete product       |
| GET    | `/products/categories` | Fetch all categories |

## 🌐 Deployment

This app can be deployed to any static hosting service:

### Vercel

```bash
npm run build
# Deploy the `dist` folder to Vercel
```

### Netlify

```bash
npm run build
# Deploy the `dist` folder to Netlify
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

Built as a React JS assessment project demonstrating proficiency in:

- Modern React patterns (hooks, functional components)
- State management with Redux Toolkit
- API integration and caching
- Responsive UI design
- Performance optimization
