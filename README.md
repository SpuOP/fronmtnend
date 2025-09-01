# 🚀 CivicPulse - Democracy in Action for Nepal

A modern civic engagement platform empowering Nepali citizens to voice community issues and participate in democratic processes.

## ✨ Features

- **🎨 Beautiful Animations**: Smooth framer-motion animations throughout
- **🌙 Dark Mode**: Toggle between light and dark themes
- **📱 Responsive Design**: Works perfectly on all devices
- **🇳🇵 Nepal-Centric**: Built specifically for Nepali communities
- **⚡ Fast Performance**: Optimized React with Vite

## 🚀 Quick Start

### Option 1: From Root Directory (Recommended)
```bash
# Install dependencies
npm run install-deps

# Start development server
npm run dev
```

### Option 2: From Frontend Directory
```bash
cd frontend
npm install
npm run dev
```

## 🌐 Access the Application

Once running, visit: **http://localhost:3000**

## 🎯 What You'll See

### Homepage Features:
- **Hero Section**: Animated welcome with gradient text effects
- **Join Button**: Replaces "Watch Demo" - navigates to registration
- **Feature Cards**: Scroll-triggered animations with hover effects
- **Stats Section**: Animated counters with Nepal-specific data
- **CTA Section**: Enhanced call-to-action with trust indicators

### Navigation:
- **Top-Right Menu**: Hamburger menu with smooth slide-out
- **Dark Mode Toggle**: iOS-style switch with instant theme switching
- **Page Transitions**: Smooth fade-in/out between routes

## 🎨 Animation Highlights

1. **Hero Animations**:
   - Staggered fade-in for all elements
   - Rocket emoji with rotation and scale
   - Gradient text animation on "CivicPulse"

2. **Button Interactions**:
   - Scale and shadow effects on hover
   - Ripple background animations
   - Click feedback with scale

3. **Scroll Animations**:
   - Feature cards animate as you scroll
   - Stats counters with spring animations
   - Progress bars that fill on view

4. **Page Transitions**:
   - Smooth fade-in/out between routes
   - Consistent timing across all pages

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite + TailwindCSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router v6
- **Styling**: TailwindCSS with custom purple theme

## 📁 Project Structure

```
CivicPulse/
├── frontend/                 # React application
│   ├── public/
│   │   └── index.html       # Entry point with static content
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── App.jsx          # Main app with routing
│   │   ├── main.jsx         # React entry point
│   │   └── index.css        # Tailwind styles
│   └── package.json         # Frontend dependencies
├── backend/                  # PHP backend (Phase 3)
├── database/                 # MySQL schema (Phase 3)
└── package.json             # Root scripts
```

## 🎭 Demo Instructions

1. **Visit http://localhost:3000**
2. **Test Animations**:
   - Watch hero section load with staggered animations
   - Scroll down to see feature cards animate
   - Hover over buttons to see effects
   - Click "Join CivicPulse" to navigate

3. **Test Navigation**:
   - Click top-right menu button
   - Toggle dark mode
   - Navigate between pages
   - Use Escape key to close menu

4. **Test Responsiveness**:
   - Resize browser window
   - Test on mobile viewport
   - Verify dark mode works everywhere

## 🔧 Development

### Available Scripts:
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run install-deps` - Install frontend dependencies

### Key Files:
- `frontend/src/pages/HomePage.jsx` - Enhanced homepage with animations
- `frontend/src/App.jsx` - Main app with routing and dark mode
- `frontend/public/index.html` - Static content that hides when React loads

## 🎨 Design System

### Colors:
- **Primary**: Purple (#7c3aed)
- **Secondary**: Blue (#3b82f6)
- **Background**: Gradient combinations
- **Dark Mode**: Gray-900 to black

### Animations:
- **Duration**: 0.3s - 0.8s
- **Easing**: Custom cubic-bezier curves
- **Stagger**: 0.1s - 0.3s delays
- **Spring**: Bounce effects for stats

## 🚀 Next Steps

The application is ready for:
1. **Backend Integration** (PHP + MySQL)
2. **User Authentication**
3. **Issue Management System**
4. **Admin Panel**
5. **Real-time Features**

---

**Made with ❤️ for Nepal** 🇳🇵
