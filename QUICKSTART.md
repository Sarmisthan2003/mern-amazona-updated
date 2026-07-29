# ⚡ Quick Start Guide

Get the Amazona e-commerce platform running in minutes!

## 5-Minute Setup

### Step 1: Prerequisites
- Install Node.js from https://nodejs.org/ (v14+)
- Install MongoDB from https://www.mongodb.com/ (or use MongoDB Atlas)

### Step 2: Clone & Install
```bash
# Clone the project
git clone <repository-url>
cd mern-amazona-updated

# Backend setup
cd backend
npm install

# Frontend setup (in another terminal)
cd frontend
npm install
```

### Step 3: Configure Environment
Create `backend/.env` file:
```env
MONGODB_URI=mongodb://localhost/amazona
JWT_SECRET=mysecretkey
PAYPAL_CLIENT_ID=sb
GOOGLE_API_KEY=
RAZORPAY_KEY_ID=rzp_test_1DP5MMOk6cuIgg
RAZORPAY_KEY_SECRET=3jnSRHsCJrBM6ZKzsV5EJyIL
STRIPE_SECRET_KEY=sk_test_1234567890
STRIPE_PUBLISHABLE_KEY=pk_test_1234567890
ANTHROPIC_API_KEY=
```

### Step 4: Start the App

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# Runs on http://localhost:4000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
# Runs on http://localhost:3000
```

### Step 5: Seed Sample Data (Optional)
Visit: `http://localhost:3000/api/seed`

## 🎯 Key Credentials (Test Mode)

### Razorpay Test
- Enabled by default
- Test card: 4111 1111 1111 1111
- Expiry: Any future date

### PayPal Sandbox
- Use PayPal sandbox account
- Set in `.env`

### Stripe Test
- Card: 4242 4242 4242 4242
- Expiry: Any future date

## 📚 Features to Try

### 1. Browse & Search
- Visit home page
- Use search bar
- Filter by category and price

### 2. Add to Cart
- Click "Add to Cart"
- See AI recommendations appear

### 3. Checkout
1. Add items to cart
2. Click "Proceed to Checkout"
3. Sign in (or create account)
4. Enter shipping address
5. Choose payment method
6. Complete payment

### 4. View Orders
- Go to "My Orders"
- Click on order to see details
- Check payment and delivery status

### 5. Admin Dashboard
- Create admin account
- Access `/admin/dashboard`
- Manage products and orders

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 4000
lsof -ti:4000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas:
# 1. Create account at https://www.mongodb.com/cloud/atlas
# 2. Get connection string
# 3. Update MONGODB_URI in .env
```

### npm install fails
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

## 📦 Project Structure

```
├── backend/
│   ├── routes/          # API endpoints
│   ├── models/          # Database schemas
│   ├── server.js        # Main server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── screens/     # Pages
│   │   ├── components/  # Reusable components
│   │   └── App.js
│   └── package.json
```

## 🔗 Useful Links

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **API Docs**: http://localhost:4000/api
- **Admin Panel**: http://localhost:3000/admin

## 💡 Tips

1. **Use React DevTools** - Chrome extension for debugging
2. **Check Console** - Browser console for errors
3. **Network Tab** - See API calls and responses
4. **Test Different Payments** - Try each payment gateway
5. **Check Email** - Mailgun integration for order confirmations

## 🚀 Next Steps

After basic setup:

1. **Configure Payment Gateways**
   - Get PayPal API keys
   - Get Stripe API keys
   - Get Google Maps API key

2. **Setup Cloudinary**
   - Account at https://cloudinary.com
   - Set credentials in .env

3. **Setup Email**
   - Account at https://www.mailgun.com
   - Set credentials in .env

4. **Enable AI Recommendations**
   - Get Anthropic API key
   - Set ANTHROPIC_API_KEY in .env

5. **Deploy**
   - See DEPLOYMENT.md for options

## 📞 Need Help?

- Check SETUP.md for detailed setup
- Check DEPLOYMENT.md for production deployment
- Check README.md for full documentation
- Review backend logs for errors
- Check browser console for frontend errors

## 🎉 You're Ready!

Your e-commerce platform is now running. Start exploring features and customizing for your needs!

---

**Happy Coding! 🚀**
