# E-commerce Application

A modern, fully-featured e-commerce web application built with React, Vite, and Tailwind CSS.

## 🚀 Features

### User Features
- **Product Browsing**: Browse through a collection of products with beautiful UI
- **Product Search**: Search products by name with real-time filtering
- **Category & Type Filters**: Filter products by category (Men/Women/Kids) and type (Topwear/Bottomwear/Winterwear)
- **Sort Options**: Sort products by price (Low to High, High to Low) or relevance
- **Product Details**: View detailed product information with multiple images
- **Size Selection**: Choose from available sizes before adding to cart
- **Shopping Cart**: Add products to cart with quantity management
- **Cart Management**: Update quantities or remove items from cart
- **Checkout Process**: Complete order with delivery information
- **Order Tracking**: View order history and status
- **User Authentication**: Login and Sign Up functionality
- **Responsive Design**: Fully responsive design for mobile, tablet, and desktop

### Additional Features
- **Best Sellers Section**: Display popular products
- **Latest Collection**: Showcase newest arrivals
- **Related Products**: Show similar products on product pages
- **Newsletter Subscription**: Email subscription for offers
- **About Us Page**: Company information and mission
- **Contact Page**: Contact information and inquiry form
- **Payment Methods**: Support for Stripe, Razorpay, and Cash on Delivery

## 🛠️ Technologies Used

- **React 19.2.7**: UI library
- **React Router DOM 7.18.0**: Client-side routing
- **Vite 8.0.12**: Build tool and development server
- **Tailwind CSS 4.3.1**: Utility-first CSS framework
- **Context API**: State management

## 📁 Project Structure

```
frontend/
├── src/
│   ├── assets/           # Images and static assets
│   ├── components/       # Reusable components
│   │   ├── BestSeller.jsx
│   │   ├── CartTotal.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── LatestCollection.jsx
│   │   ├── Navbar.jsx
│   │   ├── NewsletterBox.jsx
│   │   ├── OurPolicy.jsx
│   │   ├── ProductItems.jsx
│   │   ├── RelatedProducts.jsx
│   │   ├── SearchBar.jsx
│   │   └── Title.jsx
│   ├── context/          # React Context
│   │   └── ShopContext.jsx
│   ├── pages/           # Page components
│   │   ├── About.jsx
│   │   ├── Cart.jsx
│   │   ├── Collection.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Order.jsx
│   │   ├── PlaceOrder.jsx
│   │   └── Product.jsx
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── package.json
├── vite.config.js
└── index.html
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "E-commerce app"
```

2. Navigate to the frontend directory:
```bash
cd frontend
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and visit:
```
http://localhost:5173
```

## 📦 Available Scripts

In the `frontend` directory, you can run:

### `npm run dev`
Runs the app in development mode on `http://localhost:5173`

### `npm run build`
Builds the app for production to the `dist` folder

### `npm run preview`
Preview the production build locally

## 🎨 Features Breakdown

### Shopping Experience
- **Home Page**: Hero section, latest collection, best sellers, and policy highlights
- **Collection Page**: Complete product catalog with filters and sorting
- **Product Page**: Detailed product view with image gallery, size selection, and add to cart
- **Cart Page**: Review items, update quantities, and proceed to checkout
- **Checkout**: Enter delivery details and select payment method
- **Orders**: View order history and track shipments

### User Interface
- Clean and modern design
- Mobile-first responsive layout
- Smooth transitions and animations
- Intuitive navigation
- Search functionality
- Filter and sort options

### State Management
- Global state managed with React Context API
- Cart persistence
- Search state management
- Navigation helpers

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS v4 with custom configuration:
- Custom fonts: Outfit (sans-serif) and Prata (serif)
- Responsive breakpoints
- Custom color schemes

### Vite
Optimized build configuration with:
- React plugin
- Tailwind CSS plugin
- Fast refresh
- PostCSS integration

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🌟 Future Enhancements

Potential features to add:
- Backend API integration
- Real payment gateway integration
- User profile management
- Product reviews and ratings
- Wishlist functionality
- Order history with detailed tracking
- Email notifications
- Advanced search with filters
- Product recommendations
- Multi-language support
- Dark mode

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For support, email contact@foreveryou.com or join our community channels.

---

Built with ❤️ using React and Tailwind CSS
