from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from datetime import datetime
import os

app = Flask(__name__, static_folder='static')
CORS(app)

@app.route('/favicon.ico')
def favicon():
    return send_from_directory(os.path.join(app.root_path, 'static'),
                             'favicon.ico', mimetype='image/vnd.microsoft.icon')

@app.route('/')
def root():
    return jsonify({
        "message": "Welcome to ByteBites API",
        "version": "1.0",
        "endpoints": {
            "health": "/api/health",
            "restaurants": "/api/restaurants",
            "categories": "/api/categories",
            "orders": "/api/orders",
            "user": "/api/user/{user_id}"
        }
    })

# Database
restaurants_db = [
    {
        "id": 1,
        "name": "Pizza Paradise",
        "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop",
        "rating": 4.5,
        "time": "30-35 min",
        "cuisine": "Pizza, Italian",
        "price": 300,
        "offer": "50% OFF up to ₹100",
        "category": "Pizza",
        "menu": [
            {"id": 101, "name": "Margherita Pizza", "price": 299, "veg": True, "description": "Fresh tomatoes, mozzarella, basil, olive oil"},
            {"id": 102, "name": "Pepperoni Pizza", "price": 399, "veg": False, "description": "Spicy pepperoni, mozzarella, tomato sauce"},
            {"id": 103, "name": "BBQ Chicken Pizza", "price": 449, "veg": False, "description": "Grilled chicken, BBQ sauce, red onions, bell peppers"},
            {"id": 104, "name": "Quattro Formaggi", "price": 449, "veg": True, "description": "Four cheese blend: mozzarella, gorgonzola, parmesan, ricotta"},
            {"id": 105, "name": "Vegetarian Supreme", "price": 379, "veg": True, "description": "Mushrooms, olives, bell peppers, onions, corn"},
            {"id": 106, "name": "Hawaiian Pizza", "price": 399, "veg": False, "description": "Ham, pineapple, mozzarella cheese"},
            {"id": 107, "name": "Chicken Tikka Pizza", "price": 449, "veg": False, "description": "Tandoori chicken, onions, peppers, Indian spices"},
            {"id": 108, "name": "Garlic Bread", "price": 149, "veg": True, "description": "Freshly baked bread with garlic butter and herbs"},
            {"id": 109, "name": "Cheesy Dips", "price": 79, "veg": True, "description": "Choice of garlic, ranch, or marinara dip"}
        ]
    },
    {
        "id": 2,
        "name": "Burger King",
        "image": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        "rating": 4.2,
        "time": "25-30 min",
        "cuisine": "Burgers, Fast Food",
        "price": 200,
        "offer": "40% OFF",
        "category": "Burger",
        "menu": [
            {"id": 201, "name": "Classic Whopper", "price": 189, "veg": False, "description": "¼ pound beef patty, lettuce, tomatoes, mayo, pickles, onions"},
            {"id": 202, "name": "Veg Whopper", "price": 169, "veg": True, "description": "Plant-based patty, fresh veggies, signature sauce"},
            {"id": 203, "name": "Spicy Chicken Burger", "price": 149, "veg": False, "description": "Crispy spicy chicken patty, lettuce, mayo"},
            {"id": 204, "name": "Double Cheese Burger", "price": 219, "veg": False, "description": "Double beef patty, double cheese, pickles"},
            {"id": 205, "name": "Mushroom Swiss Burger", "price": 199, "veg": False, "description": "Beef patty, sautéed mushrooms, swiss cheese"},
            {"id": 206, "name": "Fish Burger", "price": 179, "veg": False, "description": "Crispy fish fillet, tartar sauce, lettuce"},
            {"id": 207, "name": "French Fries", "price": 99, "veg": True, "description": "Crispy golden fries with seasoning"},
            {"id": 208, "name": "Onion Rings", "price": 119, "veg": True, "description": "Crispy battered onion rings"},
            {"id": 209, "name": "Soft Serve Ice Cream", "price": 79, "veg": True, "description": "Vanilla soft serve with chocolate dip"}
        ]
    },
    {
        "id": 3,
        "name": "Chinese Wok",
        "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&h=300&fit=crop",
        "rating": 4.3,
        "time": "35-40 min",
        "cuisine": "Chinese, Asian",
        "price": 350,
        "offer": "₹125 OFF",
        "category": "Chinese",
        "menu": [
            {"id": 301, "name": "Veg Hakka Noodles", "price": 199, "veg": True, "description": "Stir-fried noodles with mixed vegetables"},
            {"id": 302, "name": "Veg Manchurian", "price": 229, "veg": True, "description": "Vegetable balls in spicy Chinese sauce"},
            {"id": 303, "name": "Veg Fried Rice", "price": 189, "veg": True, "description": "Wok-tossed rice with mixed vegetables"},
            {"id": 304, "name": "Chilli Chicken", "price": 299, "veg": False, "description": "Spicy Indo-Chinese style chicken"},
            {"id": 305, "name": "Kung Pao Chicken", "price": 319, "veg": False, "description": "Diced chicken with peanuts in spicy sauce"},
            {"id": 306, "name": "Schezwan Shrimp", "price": 349, "veg": False, "description": "Prawns in spicy Schezwan sauce"},
            {"id": 307, "name": "Sweet & Sour Soup", "price": 149, "veg": True, "description": "Classic Chinese soup with vegetables"},
            {"id": 308, "name": "Spring Rolls", "price": 179, "veg": True, "description": "Crispy rolls with vegetable stuffing"},
            {"id": 309, "name": "Dim Sums", "price": 249, "veg": True, "description": "Steamed dumplings with various fillings"}
        ]
    },
    {
        "id": 4,
        "name": "Biryani House",
        "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop",
        "rating": 4.6,
        "time": "40-45 min",
        "cuisine": "Biryani, Mughlai",
        "price": 400,
        "offer": "Free Delivery",
        "category": "Biryani",
        "menu": [
            {"id": 401, "name": "Chicken Biryani", "price": 299, "veg": False, "description": "Aromatic rice with tender chicken pieces and spices"},
            {"id": 402, "name": "Mutton Biryani", "price": 399, "veg": False, "description": "Rich biryani with tender mutton pieces"},
            {"id": 403, "name": "Veg Biryani", "price": 249, "veg": True, "description": "Fragrant rice with mixed vegetables and spices"},
            {"id": 404, "name": "Hyderabadi Biryani", "price": 349, "veg": False, "description": "Authentic Hyderabadi style chicken biryani"},
            {"id": 405, "name": "Egg Biryani", "price": 249, "veg": False, "description": "Flavorful rice with boiled eggs and spices"},
            {"id": 406, "name": "Chicken Tikka", "price": 299, "veg": False, "description": "Grilled marinated chicken pieces"},
            {"id": 407, "name": "Butter Naan", "price": 49, "veg": True, "description": "Freshly baked butter naan"},
            {"id": 408, "name": "Raita", "price": 79, "veg": True, "description": "Yogurt with mixed vegetables"},
            {"id": 409, "name": "Gulab Jamun", "price": 129, "veg": True, "description": "Traditional Indian sweet dumplings in sugar syrup"}
        ]
    },
    {
        "id": 5,
        "name": "Sweet Tooth",
        "image": "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop",
        "rating": 4.4,
        "time": "20-25 min",
        "cuisine": "Desserts, Bakery",
        "price": 150,
        "offer": "Buy 1 Get 1",
        "category": "Desserts",
        "menu": [
            {"id": 501, "name": "Chocolate Truffle Cake", "price": 399, "veg": True, "description": "Rich chocolate cake with ganache frosting"},
            {"id": 502, "name": "Triple Chocolate Sundae", "price": 199, "veg": True, "description": "Three types of ice cream with chocolate sauce"},
            {"id": 503, "name": "Fudge Brownie", "price": 149, "veg": True, "description": "Warm chocolate brownie with nuts"},
            {"id": 504, "name": "Red Velvet Cake", "price": 449, "veg": True, "description": "Classic red velvet with cream cheese frosting"},
            {"id": 505, "name": "Cheesecake", "price": 349, "veg": True, "description": "New York style cheesecake with berry compote"},
            {"id": 506, "name": "Tiramisu", "price": 299, "veg": True, "description": "Italian coffee-flavored dessert"},
            {"id": 507, "name": "Fruit Tart", "price": 249, "veg": True, "description": "Buttery tart with fresh seasonal fruits"},
            {"id": 508, "name": "Cookie Box", "price": 199, "veg": True, "description": "Assorted freshly baked cookies"},
            {"id": 509, "name": "Belgian Waffle", "price": 179, "veg": True, "description": "Crispy waffle with maple syrup and cream"}
        ]
    },
    {
        "id": 6,
        "name": "Healthy Bowl",
        "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        "rating": 4.7,
        "time": "30-35 min",
        "cuisine": "Healthy, Salads",
        "price": 250,
        "offer": "30% OFF",
        "category": "Healthy",
        "menu": [
            {"id": 601, "name": "Greek Salad", "price": 249, "veg": True, "description": "Fresh vegetables, olives, feta cheese"},
            {"id": 602, "name": "Quinoa Bowl", "price": 299, "veg": True, "description": "Quinoa with roasted vegetables and hummus"},
            {"id": 603, "name": "Grilled Chicken Salad", "price": 349, "veg": False, "description": "Mixed greens with grilled chicken breast"},
            {"id": 604, "name": "Buddha Bowl", "price": 329, "veg": True, "description": "Brown rice, avocado, chickpeas, greens"},
            {"id": 605, "name": "Poke Bowl", "price": 399, "veg": False, "description": "Raw tuna, rice, avocado, edamame"},
            {"id": 606, "name": "Smoothie Bowl", "price": 279, "veg": True, "description": "Acai blend with fresh fruits and granola"},
            {"id": 607, "name": "Detox Green Juice", "price": 179, "veg": True, "description": "Blend of green vegetables and apple"},
            {"id": 608, "name": "Protein Shake", "price": 199, "veg": True, "description": "Protein-rich shake with banana and almond milk"},
            {"id": 609, "name": "Fresh Fruit Bowl", "price": 199, "veg": True, "description": "Assorted seasonal fresh fruits"}
        ]
    }
]

orders_db = []
users_db = {
    "user123": {
        "id": "user123",
        "name": "John Doe",
        "email": "john.doe@example.com",
        "phone": "+91-9876543210",
        "addresses": [{"id": 1, "type": "Home", "address": "123 Main Street, Ludhiana, Punjab"}],
        "favorites": []
    }
}

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok", "message": "ByteBites API is running"})

@app.route('/api/restaurants', methods=['GET'])
def get_restaurants():
    category = request.args.get('category', 'All')
    search = request.args.get('search', '').lower()
    filtered = restaurants_db
    if category != 'All':
        filtered = [r for r in filtered if r['category'] == category]
    if search:
        filtered = [r for r in filtered if search in r['name'].lower() or search in r['cuisine'].lower()]
    return jsonify({"restaurants": filtered, "count": len(filtered)})

@app.route('/api/restaurants/<int:restaurant_id>', methods=['GET'])
def get_restaurant(restaurant_id):
    restaurant = next((r for r in restaurants_db if r['id'] == restaurant_id), None)
    if restaurant:
        return jsonify(restaurant)
    return jsonify({"error": "Restaurant not found"}), 404

@app.route('/api/categories', methods=['GET'])
def get_categories():
    categories = list(set([r['category'] for r in restaurants_db]))
    return jsonify({"categories": ['All'] + sorted(categories)})

@app.route('/api/orders', methods=['POST'])
def create_order():
    data = request.json
    order = {
        "id": len(orders_db) + 1,
        "user_id": data.get('user_id', 'user123'),
        "items": data.get('items', []),
        "total": data.get('total', 0),
        "delivery_address": data.get('delivery_address', ''),
        "status": "Pending",
        "created_at": datetime.now().isoformat(),
        "estimated_delivery": "30-40 min"
    }
    orders_db.append(order)
    return jsonify({"message": "Order placed successfully", "order": order}), 201

@app.route('/api/orders/<user_id>', methods=['GET'])
def get_user_orders(user_id):
    user_orders = [o for o in orders_db if o['user_id'] == user_id]
    return jsonify({"orders": user_orders, "count": len(user_orders)})

@app.route('/api/user/<user_id>', methods=['GET'])
def get_user(user_id):
    user = users_db.get(user_id)
    if user:
        return jsonify(user)
    return jsonify({"error": "User not found"}), 404

@app.route('/api/user/<user_id>/favorites/<int:restaurant_id>', methods=['POST'])
def add_favorite(user_id, restaurant_id):
    user = users_db.get(user_id)
    if user and restaurant_id not in user['favorites']:
        user['favorites'].append(restaurant_id)
    return jsonify({"message": "Added", "favorites": user['favorites']})

@app.route('/api/user/<user_id>/favorites/<int:restaurant_id>', methods=['DELETE'])
def remove_favorite(user_id, restaurant_id):
    user = users_db.get(user_id)
    if user and restaurant_id in user['favorites']:
        user['favorites'].remove(restaurant_id)
    return jsonify({"message": "Removed", "favorites": user['favorites']})

if __name__ == '__main__':
    print("🚀 ByteBites Backend Starting...")
    print("📍 Server: http://localhost:5000")
    print("✅ Backend is ready!")
    app.run(debug=True, port=5000, host='127.0.0.1')