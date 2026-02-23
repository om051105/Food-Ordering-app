from datetime import datetime

class Restaurant:
    def __init__(self, id, name, image, rating, time, cuisine, price, offer, category):
        self.id = id
        self.name = name
        self.image = image
        self.rating = rating
        self.time = time
        self.cuisine = cuisine
        self.price = price
        self.offer = offer
        self.category = category
        self.menu = []

class Order:
    def __init__(self, id, user_id, items, total, delivery_address):
        self.id = id
        self.user_id = user_id
        self.items = items
        self.total = total
        self.delivery_address = delivery_address
        self.status = "Pending"
        self.created_at = datetime.now()