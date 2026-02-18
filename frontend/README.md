# Fashion Marketplace Frontend

A modern React.js frontend application for a fashion marketplace platform (similar to Jiji). Built with React 18, Vite, Tailwind CSS, React Router, and TanStack Query.

## Features

- 🏠 **Home Page**: Browse all approved fashion listings with filters (price, size, color, brand)
- 📱 **Listing Details**: View detailed information about each listing and seller contact info
- 🔐 **Authentication**: Login and registration with JWT-based authentication
- 👔 **Seller Dashboard**: Create, edit, and manage your fashion listings
- 👨‍💼 **Admin Dashboard**: Review and approve/reject pending listings
- 🔍 **Search & Filters**: Search listings and filter by price range, size, color, and brand
- 📱 **Responsive Design**: Mobile-first, fully responsive design

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **TanStack Query (React Query)** - Data fetching and caching
- **Axios** - HTTP client for API calls
- **JWT** - Authentication via localStorage

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Backend NestJS server running on `http://localhost:3000`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env` (already done)
   - Update `VITE_API_URL` if your backend runs on a different port

## Running the Application

1. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

2. Open your browser and navigate to `http://localhost:5173`

## Building for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The production build will be in the `dist` directory.

## Project Structure

```
frontend/
├── src/
│   ├── api/
│   │   └── api.js              # API client and endpoints
│   ├── components/
│   │   ├── Layout.jsx          # Main layout with navigation
│   │   ├── Loading.jsx         # Loading spinner component
│   │   ├── Error.jsx           # Error display component
│   │   ├── ListingCard.jsx    # Listing card component
│   │   ├── FilterBar.jsx      # Filter bar component
│   │   └── ProtectedRoute.jsx # Route protection wrapper
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication context
│   ├── hooks/
│   │   ├── useAuth.js          # Auth-related hooks
│   │   ├── useListings.js      # Listing-related hooks
│   │   └── useAdmin.js         # Admin-related hooks
│   ├── pages/
│   │   ├── Home.jsx            # Home page with listings
│   │   ├── ListingDetails.jsx # Listing detail page
│   │   ├── Login.jsx           # Login page
│   │   ├── Register.jsx        # Registration page
│   │   ├── SellerDashboard.jsx # Seller dashboard
│   │   └── AdminDashboard.jsx  # Admin dashboard
│   ├── utils/
│   │   └── auth.js             # Auth utility functions
│   ├── App.jsx                 # Main app component with routes
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── .env                        # Environment variables
├── .env.example                # Example environment file
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── README.md                   # This file
```

## API Integration

The frontend connects to the NestJS backend at `http://localhost:3000/api` by default. All API calls include JWT authentication tokens where required.

### API Endpoints Used:

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/listings` - Get all approved listings (with filters)
- `GET /api/listings/:id` - Get single listing
- `GET /api/listings/seller/:sellerId` - Get seller's listings
- `POST /api/listings` - Create new listing (seller/admin)
- `PATCH /api/listings/:id` - Update listing
- `GET /api/admin/listings/pending` - Get pending listings (admin)
- `PATCH /api/admin/listings/:id/status` - Approve/reject listing (admin)

## Authentication Flow

1. User registers/logs in via `/login` or `/register`
2. JWT token and user data are stored in localStorage
3. Token is automatically included in API requests via axios interceptors
4. Protected routes check authentication status
5. On 401 errors, user is automatically logged out and redirected to login

## User Roles

- **USER**: Can browse listings and view details
- **SELLER**: Can create and manage listings
- **ADMIN**: Can approve/reject listings and manage users

## Features Not Included (As Requested)

- ❌ AI features (to be added later)
- ❌ Payment functionality
- ❌ Backend code (backend is separate)

## Development Notes

- The app uses React Query for efficient data fetching and caching
- All API errors are handled gracefully with user-friendly messages
- Loading states are shown during API calls
- The UI is fully responsive and mobile-first
- Code is commented for easier understanding

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure your backend has CORS enabled for `http://localhost:5173`.

### Authentication Issues
- Clear localStorage if you're having auth issues: `localStorage.clear()`
- Ensure the backend is running and accessible
- Check that JWT tokens are being returned correctly from the backend

### API Connection Issues
- Verify `VITE_API_URL` in `.env` matches your backend URL
- Check that the backend server is running on the correct port
- Review browser console for detailed error messages

## License

This project is part of the Fashion Marketplace application.
