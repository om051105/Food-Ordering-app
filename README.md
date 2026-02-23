# 🍕 ByteBites - Food Delivery Application

A full-stack food delivery application inspired by Swiggy, built with React and Flask.

## 🚀 Features

- Browse restaurants by category
- Search functionality
- Add items to cart
- Place orders
- Favorite restaurants
- User profile management
- Order history
- Real-time API integration

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Tailwind CSS
- Lucide React Icons

**Backend:**
- Python 3.8+
- Flask
- Flask-CORS

## 📦 Installation

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run the server:
```bash
python app.py
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

App will run on `http://localhost:3000`

## 🌐 API Endpoints

- `GET /api/health` - Health check
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/<id>` - Get restaurant details
- `GET /api/categories` - Get all categories
- `POST /api/orders` - Create new order
- `GET /api/orders/<user_id>` - Get user orders
- `GET /api/user/<user_id>` - Get user profile
- `POST/DELETE /api/user/<user_id>/favorites/<id>` - Manage favorites
- `GET /api/search?q=<query>` - Search restaurants

## 📱 Screenshots

### Home Page
Browse restaurants, search, and filter by category

### Restaurant Menu
View menu items and add to cart

### Cart
Review order and place it

### Orders
Track your order history

### Favorites
Save your favorite restaurants

## 🔮 Future Enhancements

- [ ] User authentication (JWT)
- [ ] Payment gateway integration (Razorpay/Stripe)
- [ ] Real-time order tracking with WebSockets
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Admin panel for restaurant management
- [ ] Push notifications
- [ ] Map integration for delivery tracking
- [ ] Reviews and ratings system

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer

Built with ❤️ for learning purposes

## 🤝 Contributing

Feel free to fork this project and submit pull requests!