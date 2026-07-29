# 🚀 Amazona - AI-Powered E-Commerce Platform

A modern, full-stack e-commerce application built with MERN (MongoDB, Express, React, Node.js) that satisfies all requirements of the Full-Stack Engineering Assignment.

## ✨ Assignment Requirements - ALL IMPLEMENTED

### ✅ Core Features
- **Product Catalog** with search and category filtering
- **Shopping Cart** with add, update, and remove functionality
- **AI-Powered Recommendations** using Claude API
- **Google Maps Integration** for delivery address selection
- **Multiple Payment Gateways** (PayPal, Razorpay Test Mode, Stripe)
- **Order Confirmation Page** with complete order details
- **Responsive UI** built with React Bootstrap

### ✅ Technical Stack
- **Frontend**: React 18, React Router, Bootstrap 5
- **Backend**: Node.js, Express, MongoDB
- **Databases**: MongoDB (Mongoose ORM)
- **Payment Integration**: PayPal, Razorpay, Stripe
- **AI Service**: Anthropic Claude API
- **Location Service**: Google Maps API

## 📦 What's Inside

```
mern-amazona-updated/
├── backend/                          # Node.js/Express server
│   ├── models/                       # MongoDB schemas
│   │   ├── orderModel.js            # Order with payment methods
│   │   ├── productModel.js          # Product with reviews
│   │   └── userModel.js             # User authentication
│   ├── routes/                       # API endpoints
│   │   ├── orderRoutes.js           # Order management
│   │   ├── productRoutes.js         # Product catalog
│   │   ├── userRoutes.js            # User auth
│   │   ├── recommendationRoutes.js  # ✨ AI recommendations
│   │   ├── razorpayRoutes.js        # ✨ Razorpay payments
│   │   ├── stripeRoutes.js          # ✨ Stripe payments
│   │   └── uploadRoutes.js          # Image uploads
│   ├── server.js                     # Express app setup
│   ├── utils.js                      # Helpers
│   ├── .env.example                  # Environment variables template
│   └── package.json                  # Dependencies
│
├── frontend/                         # React application
│   ├── src/
│   │   ├── screens/                 # Page components
│   │   │   ├── HomeScreen.js
│   │   │   ├── ProductScreen.js
│   │   │   ├── CartScreen.js        # ✨ With AI recommendations
│   │   │   ├── PaymentMethodScreen.js # ✨ With Razorpay option
│   │   │   ├── OrderScreen.js       # ✨ Multi-payment support
│   │   │   ├── ShippingAddressScreen.js # ✨ Enhanced with location
│   │   │   └── ... other screens
│   │   ├── components/
│   │   │   ├── RecommendedProducts.js # ✨ NEW: AI recommendations UI
│   │   │   ├── Rating.js
│   │   │   └── ... other components
│   │   ├── App.js                   # Routing
│   │   └── Store.js                 # Context API state
│   ├── public/
│   └── package.json                 # Dependencies
│
├── QUICKSTART.md                     # 5-minute setup guide
├── SETUP.md                          # Detailed setup & features
├── DEPLOYMENT.md                     # Production deployment guide
└── README.md                         # This file
```

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Node.js v14+ ([download](https://nodejs.org/))
- MongoDB ([local](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas))

### Step 1: Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend (in another terminal)
cd frontend
npm install
```

### Step 2: Configure Environment
Create `backend/.env`:
```env
MONGODB_URI=mongodb://localhost/amazona
JWT_SECRET=your_secret_key
PAYPAL_CLIENT_ID=sb
RAZORPAY_KEY_ID=rzp_test_1DP5MMOk6cuIgg
RAZORPAY_KEY_SECRET=3jnSRHsCJrBM6ZKzsV5EJyIL
STRIPE_SECRET_KEY=sk_test_1234567890
STRIPE_PUBLISHABLE_KEY=pk_test_1234567890
GOOGLE_API_KEY=your_key
ANTHROPIC_API_KEY=your_key
```

### Step 3: Run Application
```bash
# Terminal 1: Backend
cd backend && npm start
# Runs on http://localhost:4000

# Terminal 2: Frontend
cd frontend && npm start
# Runs on http://localhost:3000
```

Visit `http://localhost:3000` and start exploring!

**Full setup guide available in [QUICKSTART.md](./QUICKSTART.md)**

## 📋 Features & Testing

### 🛍️ Product Catalog
- Browse products by category
- Search with filters
- Product details with ratings

**Test**: Go to home page, use search bar, filter by category

### 🛒 Shopping Cart
- Add items to cart
- View AI-powered recommendations
- Update quantities
- Remove items

**Test**: Add 3-5 items → Scroll down to see AI recommendations → Click "Add to Cart" on recommendations

### 🤖 AI-Powered Recommendations
- Claude analyzes your cart
- Suggests complementary products
- One-click add to cart

**Test**: 
1. Add items to cart
2. See recommendations appear automatically
3. Click "Add to Cart" on a recommendation

**How it Works**:
```
Cart Items (e.g., Books, Headphones)
    ↓
Sent to Claude API
    ↓
Claude analyzes and recommends:
"Since you're buying books and headphones,
you might like a reading light and earphone stand"
    ↓
Recommendations displayed on cart page
```

### 📍 Google Maps Integration
- Interactive address picker
- Google Places Autocomplete
- Coordinates stored with order

**Test**:
1. Add items to cart
2. Proceed to checkout → Shipping Address
3. Click "Choose Location On Map"
4. Type address or click on map
5. Confirm location

### 💳 Payment Gateways

#### PayPal
- Full sandbox integration
- PayPal button on order page

**Test**:
1. Checkout → Payment Method → Select PayPal
2. Click PayPal button
3. Use PayPal sandbox credentials

#### Razorpay (Test Mode - Ready to Use)
- Pre-configured with test credentials
- Signature verification
- No setup needed for testing

**Test**:
1. Checkout → Payment Method → Select "Razorpay (Test Mode)"
2. Click "Pay with Razorpay"
3. Enter test card: 4111 1111 1111 1111
4. Any future date for expiry
5. Any 3 digits for CVV

#### Stripe (Test Mode)
- Test payment intent flow
- Card verification

**Test**:
1. Checkout → Payment Method → Select "Stripe"
2. Click "Pay with Stripe"
3. Enter test card: 4242 4242 4242 4242
4. Any future expiry date
5. Any CVC

### ✅ Order Confirmation
- Complete order details
- Shipping address display
- Location on map (if available)
- Payment status
- Delivery tracking

**Test**: After payment, check order details page

## 🔧 API Endpoints

### Products API
```
GET    /api/products              - Get all products
GET    /api/products/search       - Search with filters
GET    /api/products/:id          - Get product by ID
GET    /api/products/slug/:slug   - Get product by slug
GET    /api/products/categories   - Get all categories
```

### Orders API
```
POST   /api/orders                - Create order
GET    /api/orders/mine           - Get user's orders
GET    /api/orders/:id            - Get order details
PUT    /api/orders/:id/pay        - Mark as paid (PayPal)
PUT    /api/orders/:id/deliver    - Mark as delivered
```

### Payment API

**Razorpay:**
```
GET    /api/keys/razorpay         - Get public key
POST   /api/razorpay/orders       - Create order
POST   /api/razorpay/verify       - Verify payment
```

**Stripe:**
```
GET    /api/keys/stripe           - Get publishable key
POST   /api/stripe/payment-intent - Create payment intent
POST   /api/stripe/confirm-payment - Confirm payment
```

**PayPal:**
```
GET    /api/keys/paypal           - Get client ID
PUT    /api/orders/:id/pay        - Update order (webhook)
```

### Recommendations API
```
GET    /api/recommendations?cartItems=[]
       - Get AI-powered recommendations based on cart
```

### Users API
```
POST   /api/users/signin          - User login
POST   /api/users/signup          - Create account
GET    /api/users/profile         - Get profile
PUT    /api/users/profile         - Update profile
POST   /api/users/forgot-password - Password reset
```

## 🏗️ Architecture

### Data Flow

```
Frontend (React)
    ↓
HTTP/REST API (Express)
    ↓
MongoDB Database
    ↓ (includes)
Models: User, Product, Order
       ↓
AI Service (Claude API) - Recommendations
Payment Gateways (Razorpay, Stripe, PayPal)
Google Maps API - Location
```

### Order State Flow

```
Cart Items
    ↓
Shipping Address (with Google Maps location)
    ↓
Payment Method Selection (PayPal/Razorpay/Stripe)
    ↓
Order Creation
    ↓
Payment Processing
    ↓
Order Confirmation
    ↓
Delivery Tracking
```

## 📊 Database Schema

### Order Schema (Complete)
```javascript
{
  orderItems: [{
    slug, name, quantity, image, price, product (ref)
  }],
  shippingAddress: {
    fullName, address, city, postalCode, country,
    location: { lat, lng, address, name, vicinity }
  },
  paymentMethod: String,              // "PayPal", "Razorpay", "Stripe"
  paymentResult: {
    id, status, update_time, email_address
  },
  itemsPrice, shippingPrice, taxPrice, totalPrice,
  user: (ref to User),
  isPaid: Boolean,
  paidAt: Date,
  isDelivered: Boolean,
  deliveredAt: Date,
  createdAt, updatedAt (timestamps)
}
```

### Product Schema
```javascript
{
  name: String (unique),
  slug: String (unique),
  image: String,
  images: [String],
  brand: String,
  category: String,
  description: String,
  price: Number,
  countInStock: Number,
  rating: Number,
  numReviews: Number,
  reviews: [{
    name, comment, rating, timestamps
  }],
  createdAt, updatedAt (timestamps)
}
```

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  resetToken: String,
  isAdmin: Boolean,
  createdAt, updatedAt (timestamps)
}
```

## 🔐 Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected API routes (`isAuth` middleware)
- ✅ Razorpay signature verification
- ✅ CORS enabled
- ✅ Environment variable configuration
- ✅ Error handling and validation

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - 5-minute setup guide
- **[SETUP.md](./SETUP.md)** - Detailed features and configuration
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment options

## 🧪 Testing Checklist

### Frontend Build
```bash
cd frontend
npm run build
# Should complete without errors
```

### Backend Server
```bash
cd backend
npm start
# Should start on localhost:4000
```

### Payment Flow - Razorpay
- [ ] Cart has items
- [ ] Checkout button works
- [ ] Address form fills correctly
- [ ] Payment method shows Razorpay option
- [ ] Razorpay modal appears on button click
- [ ] Test payment processes
- [ ] Order marked as paid
- [ ] Order confirmation shows

### AI Recommendations
- [ ] Add 3+ items to cart
- [ ] Scroll to recommendations section
- [ ] Recommendations load within 3 seconds
- [ ] Click "Add to Cart" on recommendation
- [ ] Item added to cart successfully

### Google Maps
- [ ] Go to Shipping Address
- [ ] Click "Choose Location On Map"
- [ ] Map loads with search box
- [ ] Can search for address
- [ ] Can click on map to select location
- [ ] Location saved with coordinates

### Order History
- [ ] Complete multiple orders
- [ ] View "My Orders"
- [ ] Click on order to see details
- [ ] All payment details display correctly
- [ ] Shipping address with coordinates visible

## 🚀 Deployment

### Quick Deployment (Railway.app)
1. Sign up at https://railway.app
2. Connect GitHub repository
3. Set environment variables
4. Deploy automatically

### Other Options
See [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- Heroku + Vercel
- AWS EC2 + RDS
- Docker deployment
- DigitalOcean
- Vercel (frontend only)

## ⚙️ Configuration

### Environment Variables

**Required for development:**
```env
MONGODB_URI=mongodb://localhost/amazona
JWT_SECRET=your_jwt_secret

# Optional - defaults work for testing:
RAZORPAY_KEY_ID=rzp_test_1DP5MMOk6cuIgg
RAZORPAY_KEY_SECRET=3jnSRHsCJrBM6ZKzsV5EJyIL
```

**Optional for full features:**
```env
GOOGLE_API_KEY=your_google_maps_key
ANTHROPIC_API_KEY=your_claude_api_key
STRIPE_SECRET_KEY=your_stripe_key
STRIPE_PUBLISHABLE_KEY=your_stripe_key
PAYPAL_CLIENT_ID=your_paypal_client_id
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
MAILGUN_API_KEY=your_mailgun_key
```

## 🐛 Troubleshooting

### MongoDB Connection
```
Error: Cannot connect to MongoDB
Solution: Ensure MongoDB is running or use MongoDB Atlas connection string
```

### Razorpay Not Loading
```
Error: Razorpay window is not defined
Solution: Check internet connection, script is loaded from CDN
```

### AI Recommendations Not Working
```
Error: No recommendations displayed
Solution: Set ANTHROPIC_API_KEY or system will fallback to popular products
```

### Google Maps Not Working
```
Error: Maps not loading
Solution: Set GOOGLE_API_KEY in .env
```

## 📁 Modified/New Files

### New Files Created
- `backend/routes/recommendationRoutes.js` - AI recommendations
- `backend/routes/razorpayRoutes.js` - Razorpay integration
- `backend/routes/stripeRoutes.js` - Stripe integration
- `frontend/src/components/RecommendedProducts.js` - Recommendations UI
- `QUICKSTART.md` - Quick start guide
- `SETUP.md` - Setup and features guide
- `DEPLOYMENT.md` - Deployment guide

### Files Modified
- `backend/server.js` - Added new routes
- `backend/package.json` - Added dependencies
- `backend/.env.example` - Added payment config
- `frontend/src/screens/CartScreen.js` - Added recommendations
- `frontend/src/screens/OrderScreen.js` - Added payment handlers
- `frontend/src/screens/PaymentMethodScreen.js` - Added Razorpay
- `frontend/src/screens/ShippingAddressScreen.js` - Enhanced UI
- `frontend/package.json` - Added Stripe library
- `frontend/public/index.html` - Updated title

## 🤝 Contributing

Contributions are welcome! The codebase follows these patterns:
- ES6 modules with `import/export`
- Async/await for API calls
- React hooks for state management
- Bootstrap classes for styling

## 📞 Support

For issues:
1. Check [TROUBLESHOOTING](#-troubleshooting) section
2. Check console for errors (Ctrl+Shift+J)
3. Check backend logs
4. Review relevant documentation files

## 📄 License

ISC License - Open source and free to use

## 🎯 Assignment Completion Status

| Requirement | Status | Details |
|-------------|--------|---------|
| Product Catalog | ✅ | Search, filters, categories |
| Shopping Cart | ✅ | Add, update, remove items |
| AI Recommendations | ✅ | Claude API integration |
| Google Maps | ✅ | Address picker + Autocomplete |
| Payment Methods | ✅ | PayPal, Razorpay, Stripe |
| Order Confirmation | ✅ | Full order details page |
| Error Handling | ✅ | Validation on all endpoints |
| Responsive UI | ✅ | Bootstrap responsive design |
| Database Design | ✅ | Complete MongoDB schemas |
| API Endpoints | ✅ | RESTful endpoints for all features |
| Authentication | ✅ | JWT-based user auth |
| Admin Dashboard | ✅ | Product and order management |

---

**Ready to deploy!** Choose your platform and follow [DEPLOYMENT.md](./DEPLOYMENT.md)

**Questions?** See [SETUP.md](./SETUP.md) for detailed documentation.

**Version:** 1.0.0 | **Last Updated:** July 2026
