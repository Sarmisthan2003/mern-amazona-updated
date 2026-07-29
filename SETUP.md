# 🚀 Amazona - AI-Powered E-Commerce Platform

A modern, full-stack e-commerce application built with MERN (MongoDB, Express, React, Node.js) featuring AI-powered product recommendations, multiple payment gateways, and Google Maps integration.

## 📋 Features

### Core E-Commerce Features
✅ **Product Catalog**
- Browse products with search and category filtering
- Detailed product pages with ratings and reviews
- Stock management

✅ **Shopping Cart**
- Add, update, and remove items
- Real-time price calculations
- Persistent cart storage

✅ **Order Management**
- Complete checkout flow
- Order confirmation and history
- Order tracking with delivery status

✅ **User Accounts**
- User authentication with JWT
- User profile management
- Password reset functionality
- Admin dashboard for order management

### Payment Gateway Integration
✅ **Multiple Payment Methods**
- **PayPal** - Full integration with PayPal buttons
- **Razorpay** - Test mode with signature verification (default credentials included)
- **Stripe** - Payment intent flow with test mode support

✅ **Payment Features**
- Secure payment verification
- Order status updates after payment
- Payment error handling and retries
- Test mode for development

### AI & Location Features
✅ **AI-Powered Recommendations**
- Claude-based product recommendations
- Analyzes cart items to suggest complementary products
- Displays recommendations on cart page
- Graceful fallback to popular products

✅ **Google Maps Integration**
- Interactive map for delivery address selection
- Google Places Autocomplete for address search
- Location coordinates storage with orders
- Map view of order delivery location

### Admin Features
✅ **Dashboard**
- Sales analytics and charts
- Daily order tracking
- User and product management

✅ **Product Management**
- Create, edit, delete products
- Image uploads via Cloudinary
- Product categorization

✅ **Order Management**
- View all orders
- Update delivery status
- Email notifications

## 🛠️ Tech Stack

### Frontend
- **React 18** with React Router v6
- **Bootstrap 5** with React Bootstrap
- **Axios** for API calls
- **Stripe.js** & **Razorpay** for payments
- **Google Maps API** for location services
- **React Toastify** for notifications

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **Cloudinary** for image uploads
- **Mailgun** for email notifications
- **Anthropic Claude API** for AI recommendations

### Payment Gateways
- **PayPal** (Full integration)
- **Razorpay** (Test mode ready)
- **Stripe** (Test mode ready)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Steps

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd mern-amazona-updated
```

#### 2. Backend Setup
```bash
cd backend
npm install
```

#### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

#### 4. Environment Configuration

Create `.env` file in the backend directory with the following variables:

```env
# Database
MONGODB_URI=mongodb://localhost/amazona
# or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/amazona

# JWT
JWT_SECRET=your_jwt_secret_key

# Payment Gateways
PAYPAL_CLIENT_ID=your_paypal_client_id

# Razorpay (Test Mode - Default credentials provided)
RAZORPAY_KEY_ID=rzp_test_1DP5MMOk6cuIgg
RAZORPAY_KEY_SECRET=3jnSRHsCJrBM6ZKzsV5EJyIL

# Stripe (Test Mode - Use your test keys)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key

# Google Maps
GOOGLE_API_KEY=your_google_maps_api_key

# Cloudinary (Image Upload)
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret

# Email (Mailgun)
MAILGUN_DOMAIN=your_mailgun_domain
MAILGUN_API_KEY=your_mailgun_api_key

# AI Recommendations (Claude)
ANTHROPIC_API_KEY=your_anthropic_api_key
```

## 🚀 Running the Application

### Development Mode

#### Terminal 1 - Backend Server
```bash
cd backend
npm start
# Server runs on http://localhost:4000
```

#### Terminal 2 - Frontend Server
```bash
cd frontend
npm start
# App runs on http://localhost:3000
```

### Production Build
```bash
# Frontend
cd frontend
npm run build

# Then run backend which will serve the built frontend
cd ../backend
npm start
```

## 🧪 Testing Payment Methods

### Razorpay Testing
1. Go to checkout and select "Razorpay (Test Mode)"
2. Click "Pay with Razorpay"
3. Use test credentials (built-in for test mode)
4. Complete the payment flow

**Test Cards for Razorpay:**
- Card: 4111 1111 1111 1111
- Expiry: Any future date
- CVV: Any 3 digits

### Stripe Testing
1. Go to checkout and select "Stripe"
2. Click "Pay with Stripe"
3. Use Stripe test card: 4242 4242 4242 4242
4. Any future expiry and any CVC

### PayPal Testing
1. Go to checkout and select "PayPal"
2. Click PayPal button
3. Use PayPal sandbox credentials

## 🤖 AI Recommendations

The platform uses Claude API to generate intelligent product recommendations based on items in the user's cart.

### How It Works
1. When user adds items to cart, recommendations are fetched
2. Claude analyzes cart items and suggests complementary products
3. Recommended products are displayed on cart page
4. Users can add recommendations to cart with one click

### Configuration
Set `ANTHROPIC_API_KEY` in `.env` to enable AI recommendations.

If Claude API is unavailable, the system gracefully falls back to showing popular products.

## 📍 Google Maps Integration

### Features
- **Address Search**: Use Google Places Autocomplete to search for addresses
- **Interactive Map**: Click to select delivery location
- **Coordinates Storage**: Latitude/longitude saved with order
- **Order Tracking**: View delivery location on map

### Configuration
Set `GOOGLE_API_KEY` in `.env` file to enable Google Maps functionality.

## 📊 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/search` - Search with filters
- `GET /api/products/categories` - Get categories
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/slug/:slug` - Get product by slug

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/mine` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/pay` - Mark order as paid
- `PUT /api/orders/:id/deliver` - Mark order as delivered

### Payments
- `GET /api/keys/paypal` - Get PayPal key
- `GET /api/keys/razorpay` - Get Razorpay key
- `GET /api/keys/stripe` - Get Stripe key
- `POST /api/razorpay/orders` - Create Razorpay order
- `POST /api/razorpay/verify` - Verify Razorpay payment
- `POST /api/stripe/payment-intent` - Create Stripe payment intent
- `POST /api/stripe/confirm-payment` - Confirm Stripe payment

### Recommendations
- `GET /api/recommendations?cartItems=[]` - Get AI recommendations

### Users
- `POST /api/users/signin` - User login
- `POST /api/users/signup` - User registration
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/forgot-password` - Forgot password

## 📁 Project Structure

```
mern-amazona-updated/
├── backend/
│   ├── models/
│   │   ├── orderModel.js
│   │   ├── productModel.js
│   │   └── userModel.js
│   ├── routes/
│   │   ├── orderRoutes.js
│   │   ├── productRoutes.js
│   │   ├── userRoutes.js
│   │   ├── recommendationRoutes.js
│   │   ├── razorpayRoutes.js
│   │   ├── stripeRoutes.js
│   │   └── uploadRoutes.js
│   ├── server.js
│   ├── utils.js
│   ├── data.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── RecommendedProducts.js (NEW)
│   │   │   ├── SearchBox.js
│   │   │   ├── Rating.js
│   │   │   └── ... other components
│   │   ├── screens/
│   │   │   ├── CartScreen.js (UPDATED)
│   │   │   ├── OrderScreen.js (UPDATED)
│   │   │   ├── PaymentMethodScreen.js (UPDATED)
│   │   │   ├── ShippingAddressScreen.js (UPDATED)
│   │   │   └── ... other screens
│   │   ├── App.js
│   │   ├── Store.js
│   │   └── utils.js
│   └── package.json
└── README.md
```

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected API routes
- CORS enabled
- Environment variable configuration
- Secure payment verification

## 📝 Key Files Modified/Created

### New Files
- `backend/routes/recommendationRoutes.js` - AI recommendations
- `backend/routes/razorpayRoutes.js` - Razorpay payments
- `backend/routes/stripeRoutes.js` - Stripe payments
- `frontend/src/components/RecommendedProducts.js` - Recommendations UI

### Modified Files
- `backend/server.js` - Added new routes
- `backend/package.json` - Added dependencies
- `frontend/src/screens/CartScreen.js` - Added recommendations
- `frontend/src/screens/OrderScreen.js` - Added payment methods
- `frontend/src/screens/PaymentMethodScreen.js` - Added Razorpay
- `frontend/src/screens/ShippingAddressScreen.js` - Enhanced UI
- `frontend/package.json` - Added Stripe libraries

## 🐛 Troubleshooting

### Payment Integration Issues
**Problem**: Payment button not appearing
**Solution**: Ensure API keys are set in `.env` and server is restarted

**Problem**: Razorpay script not loading
**Solution**: Check internet connection and ensure CORS is enabled

**Problem**: Google Maps not working
**Solution**: Verify `GOOGLE_API_KEY` is set and API is enabled in Google Cloud Console

### Database Connection Issues
**Problem**: MongoDB connection error
**Solution**: 
- Check MongoDB is running locally or connection string for Atlas is correct
- Ensure network access is enabled in MongoDB Atlas

### AI Recommendations Not Loading
**Problem**: No recommendations displayed
**Solution**:
- Check if `ANTHROPIC_API_KEY` is set
- System will fallback to popular products if API fails
- Check backend logs for error details

## 📚 Additional Resources

- [PayPal Developer Documentation](https://developer.paypal.com/)
- [Razorpay Integration Guide](https://razorpay.com/docs/)
- [Stripe Documentation](https://stripe.com/docs)
- [Google Maps API Guide](https://developers.google.com/maps/documentation)
- [Anthropic Claude API](https://claude.ai/docs)

## 🚀 Deployment

### Deploying to Vercel (Frontend)
```bash
cd frontend
npm install -g vercel
vercel
```

### Deploying to Heroku (Backend)
```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
# ... set other environment variables
git push heroku main
```

### Using Docker
Dockerfile examples and docker-compose configuration can be added for containerized deployment.

## 📄 License

This project is open source and available under the ISC License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Made with ❤️ using MERN Stack + AI**

Last Updated: July 2026
