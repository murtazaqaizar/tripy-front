# Tripy Onboarder - Next.js 15

A modern travel agency onboarding application built with Next.js 15, TypeScript, shadcn-ui, and Tailwind CSS.

## Project info

**Tech Stack**:
- Next.js 15 (App Router)
- TypeScript
- React 18
- Redux Toolkit
- React Query (TanStack Query)
- shadcn-ui components
- Tailwind CSS
- Axios for API calls

## Getting Started

### Prerequisites

- Node.js 18+ and npm installed
- [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating) (recommended)

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd tripy-onboarder

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## Project Structure

```
tripy-onboarder/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page (redirects to login)
│   │   ├── providers.tsx      # Redux & React Query providers
│   │   ├── login/
│   │   ├── register/
│   │   ├── verify/
│   │   ├── setup/
│   │   │   ├── traveler/
│   │   │   └── agency/
│   │   └── dashboard/
│   ├── components/             # React components
│   │   ├── ui/                # shadcn-ui components
│   │   ├── AuthLayout.tsx
│   │   ├── Logo.tsx
│   │   └── ProtectedRoute.tsx
│   ├── pages/                 # Page components
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Verify.tsx
│   │   ├── TravelerSetup.tsx
│   │   ├── AgencySetup.tsx
│   │   ├── Dashboard.tsx
│   │   └── NotFound.tsx
│   ├── store/                 # Redux store
│   │   ├── store.ts
│   │   └── authSlice.ts
│   ├── lib/                   # Utilities and API
│   │   ├── api.ts            # Axios instance
│   │   └── utils.ts          # Helper functions
│   ├── hooks/                # Custom React hooks
│   └── globals.css           # Global styles
├── public/                   # Static assets
├── next.config.ts           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## Features

- **Authentication**: Login, registration, email verification with OTP
- **User Types**: Separate flows for Travelers and Travel Agencies
- **Onboarding**: Profile setup for both user types
- **Protected Routes**: Middleware-based route protection
- **State Management**: Redux Toolkit for global state
- **API Integration**: Centralized API client with interceptors
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Type Safety**: Full TypeScript implementation

## API Configuration

The app expects API endpoints at `/api`. Configure in `src/lib/api.ts`:

```typescript
const api = axios.create({
  baseURL: '/api',
});
```

### Required API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify` - Email verification
- `GET /api/auth/me` - Get current user
- `PUT /api/profile` - Update profile
- `PUT /api/profile/traveler` - Update traveler profile
- `PUT /api/profile/agency` - Update agency profile

## Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
# Example (add as needed)
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Other Platforms

Next.js 15 can be deployed on:
- Netlify
- AWS Amplify
- Railway
- Any platform supporting Node.js

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

[Add your license here]
