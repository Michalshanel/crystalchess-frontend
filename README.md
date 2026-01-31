# CrystalChess Frontend

Professional Chess Tournament Management System - Frontend Application

## 🚀 Tech Stack

- **React 18.3** - UI Library
- **Vite 5.2** - Build Tool
- **Ant Design 5.15** - UI Component Library
- **React Router 6.22** - Routing
- **Zustand 4.5** - State Management
- **React Query 5.28** - Server State Management
- **Axios** - HTTP Client
- **React Hook Form + Zod** - Form Validation
- **Razorpay** - Payment Gateway
- **Google OAuth** - Social Login

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Backend API running on http://localhost:5000

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Update .env with your configuration
# VITE_API_BASE_URL=http://localhost:5000/api/v1
# VITE_GOOGLE_CLIENT_ID=your_client_id
# VITE_RAZORPAY_KEY_ID=your_razorpay_key
```

## 🚀 Development

```bash
# Start development server
npm run dev

# App will open at http://localhost:3000
```

## 🏗️ Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Project Structure

```
src/
├── api/              # API services and configuration
├── components/       # Reusable components
├── features/         # Feature modules (auth, player, organizer, admin)
├── hooks/            # Custom React hooks
├── lib/              # Utilities and helpers
├── routes/           # Route configuration
├── store/            # Zustand state stores
└── styles/           # Global styles
```

## 🎯 Features

### Public

- Event browsing and search
- Event details and registration
- Class enrollment form

### Player Dashboard

- Profile management
- Participant management with documents
- Event booking with multiple participants
- Payment integration (Razorpay)
- Booking history

### Organizer Dashboard

- Event creation and management
- Participant list viewing
- Event analytics
- Edit request submission

### Admin Panel

- Complete system overview
- User management
- Event management (featured events)
- Booking and payment monitoring
- Enrollment approvals
- Flash news management
- Email template management
- Audit logs
- Permission toggles

## 🔐 Environment Variables

| Variable              | Description            | Required |
| --------------------- | ---------------------- | -------- |
| VITE_API_BASE_URL     | Backend API URL        | Yes      |
| VITE_GOOGLE_CLIENT_ID | Google OAuth Client ID | Yes      |
| VITE_RAZORPAY_KEY_ID  | Razorpay Key ID        | Yes      |
| VITE_APP_NAME         | Application Name       | No       |

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This is a private project. For any issues, contact the development team.

## 📄 License

Proprietary - All rights reserved
