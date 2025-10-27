# FoodApp - Online Food Ordering Platform

A modern, responsive food ordering application built with React, Vite, and Tailwind CSS. This application provides a complete e-commerce experience for ordering food online with features including product browsing, shopping cart, wishlist, and user authentication.

## Features

- 🏠 **Home Page** - Beautiful hero section with product swipers showcasing recent, top-rated, and best-selling items
- 🛍️ **Shop** - Browse products by category with filtering options (Vegetarian, Meal, Chicken, Double)
- 📦 **Shopping Cart** - Add items to cart with quantity management
- ❤️ **Wishlist** - Save favorite products for later
- 🔐 **Authentication Modal** - User login and registration with smooth animations
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS
- 🎨 **Modern UI** - Dark theme with red accent colors and beautiful gradients
- 🔄 **Dynamic Routing** - React Router for seamless navigation
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds

## Tech Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Styling**: Tailwind CSS 4.1.15
- **Routing**: React Router DOM 7.9.4
- **State Management**: Redux Toolkit 2.9.1
- **Animation**: Framer Motion 11.18.2
- **Icons**: React Icons 5.5.0, Lucide React 0.548.0
- **Forms**: Formik 2.4.6
- **Swiper**: Swiper 12.0.2
- **HTTP Client**: Axios
- **Mock API**: JSON Server

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd FoodApp
```

2. Install dependencies
```bash
npm install
```

3. Start the API server (in a separate terminal)
```bash
npm run server
```

4. Start the development server
```bash
npm run dev
```

5. Build for production
```bash
npm run build
```

6. Preview production build
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AuthModal/      # Login/Register modal
│   ├── breadCrumbs/    # Navigation breadcrumbs
│   ├── cards/          # Product card component
│   ├── cardSwiper/     # Product carousel swiper
│   ├── footer/         # Footer component
│   └── navBar/         # Navigation bar
├── pages/              # Page components
│   ├── about/          # About page
│   ├── cart/           # Shopping cart page
│   ├── contactUs/      # Contact form page
│   ├── home/           # Home page
│   ├── ProductDetails/ # Product detail page
│   ├── shop/           # Shop page
│   └── wishList/       # Wishlist page
├── api/               # API service functions
├── axios/             # Axios configuration
├── layout/            # Layout wrapper
├── index.css          # Global styles
└── main.jsx           # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run server` - Start JSON Server API (port 3000)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

> **Note**: Run `npm run server` in a separate terminal to start the mock API server.

## Features in Detail

### Product Browsing
- Category-based filtering
- Product cards with images, prices, and ratings
- Detailed product view pages
- Smooth animations and transitions

### Shopping Experience
- Add to cart functionality
- Quantity management
- Cart item listing with subtotals
- Wishlist for saving favorites

### User Interface
- Modern dark theme
- Red accent colors for CTAs
- Responsive grid layouts
- Smooth hover effects
- Loading states (ready for implementation)

## Developer

**Ahmed Tarek** - Frontend Developer

---

Built with ❤️ using React + Vite
