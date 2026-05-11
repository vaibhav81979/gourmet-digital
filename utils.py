import json
import os
import time
import pandas as pd
from datetime import datetime

DB_FILE = "orders_db.json"
MENU_DB = "menu_db.json"
FEEDBACK_DB = "feedback_db.json"

def load_json(file_path, default=[]):
    if not os.path.exists(file_path):
        return default
    try:
        with open(file_path, "r") as f:
            return json.load(f)
    except:
        return default

def save_json(file_path, data):
    with open(file_path, "w") as f:
        json.dump(data, f, indent=4)

def get_recommendations(cart_items, full_menu):
    """
    Emergent Tech: Rule-based recommendation engine.
    Suggests items from categories not in the cart, or popular pairings.
    """
    if not cart_items:
        # Suggest popular items if cart is empty
        return full_menu[:3]
    
    cart_categories = {item['category'] for item in cart_items}
    recs = []
    
    # Logic 1: Complementary Categories
    # If they have a main (Veg/Non-Veg), suggest Starters or Soups
    if any(c in ["Veg", "Non-Veg"] for c in cart_categories):
        complementary = [d for d in full_menu if d['category'] in ["Starters", "Soups"]]
        recs.extend(complementary[:2])
    
    # Logic 2: Calorie-based (if eating heavy, suggest light)
    total_kcal = sum(item.get('calories', 0) for item in cart_items)
    if total_kcal > 800:
        light_items = [d for d in full_menu if d.get('calories', 1000) < 300]
        recs.extend(light_items[:1])
        
    # Remove duplicates and items already in cart
    cart_ids = {item['id'] for item in cart_items}
    unique_recs = []
    seen = set()
    for r in recs:
        if r['id'] not in cart_ids and r['id'] not in seen:
            unique_recs.append(r)
            seen.add(r['id'])
            
    return unique_recs[:3]

def get_analytics_data():
    """
    Emergent Tech: Local data processing for business intelligence.
    """
    orders = load_json(DB_FILE)
    if not orders:
        return None
    
    df = pd.DataFrame(orders)
    # Simple analytics
    total_sales = df['total'].sum() if 'total' in df.columns else 0
    order_count = len(df)
    
    # Item frequency
    all_items = []
    for items in df['items']:
        for item in items:
            all_items.append(item['display_name'])
    
    item_counts = pd.Series(all_items).value_counts().to_dict()
    
    return {
        "total_sales": total_sales,
        "order_count": order_count,
        "top_items": item_counts
    }
