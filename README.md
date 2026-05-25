# Toobat - Food Delivery App 🍕

## Overview

Toobat is a full-stack MERN (MongoDB, Express, React, Node.js) application that replicates Talabat with a unique XP and map unlocking gamification system.

## 🎮 Features

### Core Features
- **User Authentication**: Register, login, and manage user profiles
- **Restaurant Browsing**: Browse restaurants by city (Dubai, Sharjah, Abu Dhabi, Riyadh)
- **Menu Management**: Browse and search for food items
- **Shopping Cart**: Add items, manage quantities, and checkout
- **Order Tracking**: Real-time order status updates with socket.io
- **Payment Methods**: Credit card, debit card, cash, and wallet options

### Gamification System 🎯
- **XP System**: Earn XP points with every order
  - XP earned = (order total * 0.5)
  - Example: A $100 order earns 50 XP

- **Leveling System**: 
  - Start at Level 1 with 100 XP to next level
  - Each level requires progressively more XP
  - Formula: XP required = current level * 100

- **Map Unlocking**: Unlock new cities as you progress
  - 🏙️ **Dubai**: Unlocked by default
  - 🌆 **Sharjah**: 500 XP required
  - 🏛️ **Abu Dhabi**: 1000 XP required
  - 🕌 **Riyadh**: 1500 XP required

- **Badges**: 
  - Bronze (0-500 XP)
  - Silver (500-1500 XP)
  - Gold (1500-3000 XP)
  - Platinum (3000+ XP)

- **Leaderboard**: Compete with other users globally

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Socket.io** - Real-time communication
- **Bcryptjs** - Password hashing
- **JWT** - Authentication

### Frontend
- **React** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Zustand** - State management
- **Socket.io Client** - Real-time updates

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas)
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/muhammadnauman27/toobat-delivery.git
cd toobat-delivery
```

2. **Install dependencies**
```bash
npm install-all
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and add your:
- MongoDB URI
- JWT secret
- API keys (Google Maps, Stripe, Firebase)

4. **Start the server**
```bash
npm run dev
```

5. **Start the client (in another terminal)**
```bash
npm run client
```

The app should be running at `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Restaurants
- `GET /api/restaurants/:city` - Get restaurants by city
- `GET /api/restaurants/details/:id` - Get restaurant details
- `GET /api/restaurants/search/:query` - Search restaurants

### Orders
- `POST /api/orders` - Create new order (protected)
- `GET /api/orders/user/history` - Get user's order history (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `PATCH /api/orders/:id/status` - Update order status
- `PATCH /api/orders/:id/rate` - Rate completed order (protected)

### Maps
- `GET /api/maps` - Get all maps
- `GET /api/maps/unlocked` - Get user's unlocked maps (protected)
- `GET /api/maps/:city` - Get map details
- `GET /api/maps/:city/access` - Check access to map (protected)

### Users
- `GET /api/users/profile` - Get user profile (protected)
- `PATCH /api/users/profile` - Update profile (protected)
- `GET /api/users/xp/details` - Get XP details (protected)
- `POST /api/users/favorites/:restaurantId` - Add favorite restaurant (protected)
- `GET /api/users/leaderboard/top` - Get top 50 users on leaderboard

## 🎯 How XP Works

### Earning XP
1. Place an order
2. System calculates XP: `floor(order_total * 0.5)`
3. XP is added to user's account immediately after order
4. User level automatically increases when threshold is reached

### Unlocking Cities
```
Dubai (default) → Sharjah (500 XP) → Abu Dhabi (1000 XP) → Riyadh (1500 XP)
```

Once you reach the required XP for a city, it automatically unlocks!

## 📱 Frontend Pages

- `/` - Home page with city selection
- `/login` - Login page
- `/register` - Registration page
- `/restaurants/:city` - Browse restaurants in city
- `/restaurant/:id` - Restaurant menu and details
- `/cart` - Shopping cart and checkout
- `/orders` - Order history
- `/profile` - User profile with XP info
- `/maps` - City maps and unlocking status
- `/leaderboard` - Global leaderboard

## 🚀 Future Enhancements

- [ ] Push notifications for order updates
- [ ] Real-time delivery tracking with Google Maps
- [ ] Restaurant owner dashboard
- [ ] Delivery agent app
- [ ] Rating and review system
- [ ] Promo codes and discounts
- [ ] Payment gateway integration (Stripe)
- [ ] Multiple language support
- [ ] Admin panel
- [ ] Analytics dashboard

## 🏗️ Project Structure

```
toobat-delivery/
├── server/
│   ├── models/
│   │   ├── User.js
│   │   ├── UserXP.js
│   │   ├── Restaurant.js
│   │   ├── Menu.js
│   │   ├── Order.js
│   │   └── Map.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── restaurants.js
│   │   ├── orders.js
│   │   ├── maps.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js
│   ├── .env.example
│   └── server.js
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.js
│   │   │   ├── Navbar.js
│   │   │   └── Footer.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Restaurants.js
│   │   │   ├── RestaurantDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Orders.js
│   │   │   ├── Profile.js
│   │   │   ├── Maps.js
│   │   │   └── Leaderboard.js
│   │   ├── stores/
│   │   │   ├── authStore.js
│   │   │   └── cartStore.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 📝 Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/toobat
JWT_SECRET=your_super_secret_jwt_key_here
GOOGLE_MAPS_API_KEY=your_google_maps_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
FIREBASE_API_KEY=your_firebase_key
FIREBASE_PROJECT_ID=your_firebase_project_id
```

## 🤝 Contributing

Contributions are welcome! Feel free to open issues and pull requests.

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

ISC

## 👤 Author

Muhammad Nauman

## 📧 Contact

- GitHub: [@muhammadnauman27](https://github.com/muhammadnauman27)
- Email: muhammad.nauman27@yahoo.com

## 🙏 Acknowledgments

- Talabat for inspiration
- MERN community for amazing resources
- All contributors and supporters

---

**Happy coding! 🚀**
