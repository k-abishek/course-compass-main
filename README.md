# Course Compass

A modern Learning Management System (LMS) platform built for students, instructors, and administrators to manage courses, track progress, and enhance the learning experience.

## 🚀 Features

- **User Authentication**: Separate login portals for students, instructors, and administrators
- **Course Management**: Browse, enroll, and track course progress
- **Dashboard**: Personalized dashboard for each user role
- **Leaderboard**: Gamification with student rankings and achievements
- **Profile Management**: Customizable user profiles and settings
- **Responsive Design**: Modern UI built with shadcn-ui and Tailwind CSS

## 🛠️ Getting Started

### Prerequisites

- Node.js (v16 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- npm or yarn package manager

### Installation

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd course-compass-main

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The application will be available at `http://localhost:8080`

## 📝 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## 🏗️ Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── landing/     # Landing page components
│   └── ui/          # shadcn-ui components
├── hooks/           # Custom React hooks
├── layouts/         # Layout components
├── lib/             # Utility functions
└── pages/           # Application pages/routes
```

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn-ui (Radix UI)
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)
- **Form Handling**: React Hook Form with Zod validation
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📦 Deployment

To build for production:

```sh
npm run build
```

The optimized files will be in the `dist/` directory, ready to be deployed to any static hosting service like:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## 📄 License

This project is developed as a final year project.

## 👥 User Roles

- **Students**: Enroll in courses, track progress, view leaderboard
- **Instructors**: Create and manage courses, view student progress
- **Administrators**: Full system access and user management
