# 🌟 User Directory - Modern React Application

A stunning, production-ready User Directory application built with React.js, Material-UI, and Framer Motion. This project showcases modern web development practices with a beautiful glassmorphism design.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react)
![Material-UI](https://img.shields.io/badge/Material--UI-5.16.7-007FFF?style=for-the-badge&logo=mui)
![Vite](https://img.shields.io/badge/Vite-7.1.14-646CFF?style=for-the-badge&logo=vite)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.15.0-FF0055?style=for-the-badge&logo=framer)

## ✨ Features

- 🎨 **Stunning Glassmorphism UI** - Modern, translucent card designs with blur effects
- 🎭 **Smooth Animations** - Powered by Framer Motion for delightful user interactions
- 🔍 **Real-time Search** - Filter users instantly by name
- 📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop devices
- 🎯 **Clean Architecture** - Modular components and organized file structure
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🌈 **Beautiful Gradients** - Eye-catching color schemes and transitions
- ♿ **Accessible** - Built with Material-UI's accessibility features

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd user-directory-react
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173/`

## 📁 Project Structure

```
user-directory-react/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx       # App header with gradient background
│   │   ├── SearchBar.jsx    # Search input with animations
│   │   └── UserCard.jsx     # Glassmorphism user card
│   ├── pages/               # Page components
│   │   └── Home.jsx         # Main page with data fetching
│   ├── styles/              # Theme and styling
│   │   └── theme.js         # MUI theme configuration
│   ├── App.jsx              # Root component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json             # Dependencies
└── vite.config.js           # Vite configuration
```

## 🎨 Design Features

### Glassmorphism Cards
- Translucent backgrounds with backdrop blur
- Subtle borders and shadows
- Smooth hover effects with elevation changes

### Color Palette
- **Primary:** Indigo (#6366f1)
- **Secondary:** Pink (#ec4899)
- **Success:** Emerald (#10b981)
- **Info:** Blue (#3b82f6)
- **Background:** Soft gradient (light blue to gray)

### Animations
- Fade-in effects on page load
- Staggered card animations
- Smooth hover transitions
- Pulsing icon animations
- Scale and rotation effects

## 🛠️ Technologies Used

- **React 18.3.1** - Modern React with hooks
- **Material-UI v5** - Comprehensive component library
- **Framer Motion** - Production-ready animation library
- **Axios** - HTTP client for API requests
- **Vite** - Next-generation frontend tooling
- **React SWC** - Fast JavaScript/TypeScript compiler

## 📊 API Integration

The app fetches user data from:
```
https://jsonplaceholder.typicode.com/users
```

User avatars are generated using:
```
https://i.pravatar.cc/150?img={id}
```

## 🎯 Key Components

### Header Component
- Gradient background with animated overlay
- Animated icon and title
- Responsive typography

### SearchBar Component
- Real-time filtering
- Glassmorphism design
- Smooth focus animations
- Icon integration

### UserCard Component
- User avatar with hover effects
- Contact information display
- Company details
- Website link with tooltip
- Gradient accent on top
- Hover elevation effects

### Home Page
- Data fetching with loading states
- Error handling
- Search functionality
- Responsive grid layout
- Empty state handling
- Results counter

## 📱 Responsive Design

- **Mobile (< 600px):** Single column layout
- **Tablet (600px - 960px):** Two column grid
- **Desktop (> 960px):** Three column grid

## 🎨 Customization

### Changing Theme Colors

Edit `src/styles/theme.js`:

```javascript
primary: {
  main: '#6366f1', // Change to your color
}
```

### Modifying Animations

Edit animation parameters in components:

```javascript
transition={{
  duration: 0.5,  // Animation duration
  delay: 0.2,     // Delay before animation
}}
```

## 🚀 Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` folder.

## 🧪 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Features Showcase

1. **Dynamic Search** - Type in the search bar to filter users instantly
2. **Smooth Animations** - Watch cards fade in with staggered timing
3. **Interactive Cards** - Hover over cards to see elevation effects
4. **Responsive Grid** - Resize your browser to see adaptive layouts
5. **Loading States** - Beautiful loading spinner while fetching data
6. **Error Handling** - Graceful error messages if API fails

## 💡 Best Practices Implemented

- ✅ Functional components with React hooks
- ✅ Clean and modular code structure
- ✅ Reusable components
- ✅ Proper state management
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design
- ✅ Accessibility features
- ✅ Performance optimization
- ✅ Modern ES6+ syntax

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Built with ❤️ for Frontend Developer position

---

**Note:** This application is designed to showcase modern React development skills, clean code practices, and beautiful UI/UX design. Perfect for impressing HR teams and technical interviewers! 🎯
