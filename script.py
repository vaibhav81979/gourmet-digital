import streamlit as st
import time
import requests
import hashlib
import os
from datetime import datetime
import streamlit.components.v1 as components
from deep_translator import GoogleTranslator

# Import custom modules
from styles import get_custom_css, get_admin_css
from utils import load_json, save_json, get_recommendations, get_analytics_data, DB_FILE, MENU_DB, FEEDBACK_DB

# --- 1. CONFIG & STYLES ---
st.set_page_config(page_title="Gourmet Digital", page_icon="✨", layout="wide")
st.markdown(get_custom_css(), unsafe_allow_html=True)

# --- 2. DATA FETCHING ---
@st.cache_data(show_spinner=False, ttl=60)
def fetch_menu():
    """Fetches real dishes from API AND local dishes."""
    menu = []
    # Fetch from API (Keeping the existing one as requested "except this")
    try:
        api_endpoints = [
            ("Veg", "https://www.themealdb.com/api/json/v1/1/filter.php?c=Vegetarian"),
            ("Non-Veg", "https://www.themealdb.com/api/json/v1/1/filter.php?c=Chicken"),
            ("Starters", "https://www.themealdb.com/api/json/v1/1/filter.php?c=Starter")
        ]
        for category, url in api_endpoints:
            response = requests.get(url, timeout=5).json()
            meals = response.get('meals', [])[:6]
            for m in meals:
                dish_id = m['idMeal']
                hash_num = int(hashlib.md5(dish_id.encode()).hexdigest(), 16)
                menu.append({
                    "id": dish_id,
                    "name_en": m['strMeal'],
                    "image": m['strMealThumb'],
                    "price": 180 + (hash_num % 400),
                    "calories": 250 + (hash_num % 450),
                    "category": category
                })
    except: pass
    
    # Local dishes
    local_dishes = load_json(MENU_DB)
    menu.extend(local_dishes)
    return menu

@st.cache_data(show_spinner=False)
def translate_text(text, target_lang):
    if target_lang == "en": return text
    try:
        return GoogleTranslator(source='en', target=target_lang).translate(str(text))
    except: return text

# --- 3. SESSION STATE ---
if 'cart' not in st.session_state: st.session_state.cart = []
if 'lang' not in st.session_state: st.session_state.lang = "en"

try:
    if 'view' not in st.session_state:
        st.session_state.view = st.query_params.get("view", "menu")
    if 'order_id' not in st.session_state:
        st.session_state.order_id = st.query_params.get("order_id", None)
    
    st.query_params["view"] = st.session_state.view
    if st.session_state.order_id:
        st.query_params["order_id"] = st.session_state.order_id
except Exception:
    if 'view' not in st.session_state: st.session_state.view = "menu"
    if 'order_id' not in st.session_state: st.session_state.order_id = None

# --- 4. UI COMPONENTS ---
def render_header():
    st.markdown(f"""
        <div class="hero-container animate-in">
            <h1 class="hero-title">Gourmet Digital</h1>
            <p class="hero-subtitle">Exquisite Flavors • Unmatched Experience</p>
        </div>
    """, unsafe_allow_html=True)

def render_sidebar():
    with st.sidebar:
        st.image("https://cdn-icons-png.flaticon.com/512/3170/3170733.png", width=100)
        st.title("Settings")
        lang_opt = {"English": "en", "हिन्दी": "hi", "ಕನ್ನಡ": "kn", "தமிழ்": "ta", "తెలుగు": "te"}
        sel_lang = st.selectbox("Global Language", list(lang_opt.keys()))
        st.session_state.lang = lang_opt[sel_lang]
        
        st.divider()
        if st.session_state.cart:
            st.subheader("🛒 Your Selection")
            total = sum(item['price'] for item in st.session_state.cart)
            for i, item in enumerate(st.session_state.cart):
                col1, col2 = st.columns([4, 1])
                col1.write(f"**{item['display_name']}**")
                col2.write(f"₹{item['price']}")
            
            st.markdown(f"### Total: ₹{total}")
            if st.button("Proceed to Checkout", type="primary", use_container_width=True):
                st.session_state.view = "checkout"
                st.rerun()
            if st.button("Clear Tray", use_container_width=True):
                st.session_state.cart = []
                st.rerun()
        else:
            st.info("Your tray is empty. Explore the menu to add flavors!")

        st.divider()
        with st.expander("🔐 Restaurant Management"):
            pin = st.text_input("Admin PIN", type="password")
            if pin == "1234":
                if st.button("Enter Dashboard", use_container_width=True):
                    st.session_state.view = "admin"
                    st.rerun()
            elif pin:
                st.error("Incorrect PIN")
        
        if st.session_state.view != "menu":
            if st.button("← Back to Guest Menu", use_container_width=True):
                st.session_state.view = "menu"
                st.rerun()

def render_menu(menu):
    # Search & Category Filter
    c1, c2 = st.columns([7, 3])
    with c1:
        query = st.text_input("Search for your favorite dish...", placeholder="e.g. Pasta, Gobi...")
    with c2:
        cat = st.selectbox("Category", ["All", "Veg", "Non-Veg", "Starters"])

    # Recs (Emergent Tech)
    recs = get_recommendations(st.session_state.cart, menu)
    if recs:
        st.markdown("### ✨ Recommended for You")
        r_cols = st.columns(3)
        for i, r in enumerate(recs):
            with r_cols[i]:
                with st.container(border=True):
                    st.image(r['image'], use_container_width=True)
                    st.markdown('<span style="background:#ffd700; color:#000; padding:2px 8px; border-radius:10px; font-size:10px; font-weight:bold;">✨ CHEF\'S CHOICE</span>', unsafe_allow_html=True)
                    st.write(f"**{r['name_en']}**")
                    if st.button(f"Add ₹{r['price']}", key=f"rec_{r['id']}"):
                        r['display_name'] = r['name_en']
                        st.session_state.cart.append(r)
                        st.rerun()

    st.divider()
    
    # Grid
    filtered = [d for d in menu if (cat == "All" or d['category'] == cat) and (query.lower() in d['name_en'].lower())]
    
    cols = st.columns(3)
    for i, dish in enumerate(filtered):
        with cols[i % 3]:
            with st.container(border=True):
                st.image(dish['image'], use_container_width=True)
                name = translate_text(dish['name_en'], st.session_state.lang)
                st.markdown(f"#### {name}")
                st.markdown(f"**₹{dish['price']}** | 🔥 {dish['calories']} kcal")
                if st.button("Add to Tray", key=f"add_{dish['id']}", use_container_width=True):
                    dish['display_name'] = name
                    st.session_state.cart.append(dish)
                    st.toast(f"Added {name}!")
                    st.rerun()

def render_checkout():
    st.markdown("## 💳 Secure Checkout")
    total = sum(item['price'] for item in st.session_state.cart)
    
    c1, c2 = st.columns([6, 4])
    with c1:
        with st.container(border=True):
            st.write("### Order Summary")
            for item in st.session_state.cart:
                st.write(f"- {item['display_name']} (₹{item['price']})")
            st.divider()
            st.write(f"#### Grand Total: ₹{total}")
    
    with c2:
        with st.form("pay_form"):
            name = st.text_input("Name")
            table = st.selectbox("Table Number", [f"T-{i}" for i in range(1, 21)])
            pay_method = st.radio("Payment Method", ["UPI", "Card", "Cash at Counter"])
            submit = st.form_submit_button("Confirm Order", type="primary", use_container_width=True)
            
            if submit:
                if name:
                    order = {
                        "order_id": f"ORD-{int(time.time())}",
                        "customer": name,
                        "table": table,
                        "items": st.session_state.cart,
                        "total": total,
                        "method": pay_method,
                        "status": "Pending",
                        "time": datetime.now().strftime("%Y-%m-%d %H:%M")
                    }
                    orders = load_json(DB_FILE)
                    orders.append(order)
                    save_json(DB_FILE, orders)
                    
                    st.session_state.order_id = order['order_id']
                    st.session_state.cart = []
                    st.session_state.view = "tracking"
                    st.rerun()
                else:
                    st.error("Please enter your name.")

    if st.button("← Back to Menu"):
        st.session_state.view = "menu"
        st.rerun()

def render_tracking():
    st.markdown(f"## 🕒 Tracking Order: {st.session_state.order_id}")
    
    steps = [
        ("👨‍🍳", "Kitchen Received", "We are prepping your ingredients."),
        ("🔥", "Cooking", "Chef is working their magic."),
        ("🍱", "Plating", "Adding final garnishes."),
        ("✨", "Ready", "Enjoy your meal!")
    ]
    
    # Remove time.sleep which causes lag. Calculate step based on time or just show as active.
    # We will simulate that order is in 'Cooking' phase immediately.
    active_step = 1 # 0: Received, 1: Cooking, 2: Plating, 3: Ready
    
    progress = st.progress(0)
    progress.progress((active_step + 1) * 25)
    
    for i, (icon, title, desc) in enumerate(steps):
        is_active = "active" if i <= active_step else ""
        st.markdown(f"""
            <div class="status-node {is_active} animate-in" style="animation-delay: {i*0.1}s">
                <div class="status-icon">{icon}</div>
                <div>
                    <h3 style="margin:0;">{title}</h3>
                    <p style="margin:0; color:var(--text); opacity:0.7;">{desc}</p>
                </div>
            </div>
        """, unsafe_allow_html=True)
    
    st.info("Estimated time remaining: 12 minutes")
    
    # --- SMART WAITING ENTERTAINMENT ---
    st.divider()
    st.markdown("### 🎮 Smart Waiting Entertainment")
    st.markdown("Play a quick trivia while you wait!")
    
    if 'trivia_q' not in st.session_state:
        st.session_state.trivia_q = 0
        st.session_state.score = 0
    
    trivia = [
        {"q": "Which fruit is known as the 'King of Fruits'?", "opts": ["Mango", "Durian", "Apple", "Banana"], "ans": "Durian"},
        {"q": "What is the main ingredient in traditional Japanese miso soup?", "opts": ["Soybeans", "Seaweed", "Fish", "Rice"], "ans": "Soybeans"},
        {"q": "Which country is the largest producer of coffee in the world?", "opts": ["Colombia", "Vietnam", "Brazil", "Ethiopia"], "ans": "Brazil"},
        {"q": "What kind of pasta has a name meaning 'little worms'?", "opts": ["Vermicelli", "Orzo", "Farfalle", "Linguine"], "ans": "Vermicelli"},
        {"q": "Which nut is used to make marzipan?", "opts": ["Walnut", "Peanut", "Almond", "Pecan"], "ans": "Almond"},
        {"q": "What is the most consumed manufactured drink in the world?", "opts": ["Coffee", "Tea", "Beer", "Cola"], "ans": "Tea"},
        {"q": "Which flower's bulbs can be used in place of onions?", "opts": ["Tulip", "Rose", "Daffodil", "Lily"], "ans": "Tulip"}
    ]
    
    if st.session_state.trivia_q < len(trivia):
        q = trivia[st.session_state.trivia_q]
        st.write(f"**Question {st.session_state.trivia_q + 1}:** {q['q']}")
        cols = st.columns(4)
        for i, opt in enumerate(q['opts']):
            if cols[i].button(opt, key=f"t_{st.session_state.trivia_q}_{i}", use_container_width=True):
                if opt == q['ans']:
                    st.session_state.score += 1
                    st.toast("Correct! 🎉")
                else:
                    st.toast(f"Oops! The answer was {q['ans']}.")
                st.session_state.trivia_q += 1
                st.rerun()
    else:
        st.success(f"Trivia finished! You scored {st.session_state.score}/{len(trivia)}.")
        if st.session_state.score == len(trivia):
            st.balloons()
            st.markdown("**Reward:** Show this to your waiter for a free dessert! 🍨")
            
        st.markdown("---")
        st.markdown("### 📖 Our Story")
        st.info("While our chefs meticulously prepare your meal, did you know that Gourmet Digital started as a small family dream? We source all our ingredients locally from sustainable farms, ensuring that every bite you take supports the community and delivers the freshest flavors. Our signature dish took 3 generations to perfect, blending ancient spices with modern culinary techniques. Sit back, relax, and get ready for a culinary journey!")

        if st.button("Play Again"):
            st.session_state.trivia_q = 0
            st.session_state.score = 0
            st.rerun()
    
    st.divider()
    with st.expander("💬 Share your experience"):
        with st.form("feedback_form"):
            rating = st.slider("Rating", 1, 5, 5)
            comment = st.text_area("What did you love?")
            if st.form_submit_button("Submit Feedback", use_container_width=True):
                feedback = {
                    "order_id": st.session_state.order_id,
                    "rating": rating,
                    "comment": comment,
                    "time": datetime.now().strftime("%Y-%m-%d %H:%M")
                }
                feedbacks = load_json(FEEDBACK_DB)
                feedbacks.append(feedback)
                save_json(FEEDBACK_DB, feedbacks)
                st.toast("Thank you for your kind words!")

    if st.button("Order More"):
        st.session_state.view = "menu"
        st.rerun()

def render_admin():
    st.markdown(get_admin_css(), unsafe_allow_html=True)
    c_head1, c_head2 = st.columns([8, 2])
    with c_head1:
        st.markdown("## 📊 Restaurant Analytics & Management")
    with c_head2:
        if st.button("Refresh Orders 🔄", use_container_width=True):
            st.rerun()
    
    data = get_analytics_data()
    if not data:
        st.warning("No order data available yet.")
        return

    # Metrics
    c1, c2, c3 = st.columns(3)
    with c1:
        st.metric("Total Revenue", f"₹{data['total_sales']:,}")
    with c2:
        st.metric("Total Orders", data['order_count'])
    with c3:
        st.metric("Avg Order Value", f"₹{int(data['total_sales']/data['order_count']) if data['order_count'] > 0 else 0}")

    st.divider()
    
    # Order List
    st.subheader("📝 Recent Orders")
    orders = load_json(DB_FILE)
    for order in reversed(orders):
        with st.container():
            items_html = "<br>".join([f"<b>{idx + 1}.</b> {i.get('display_name', i.get('name_en', 'Unknown'))}" for idx, i in enumerate(order.get('items', []))])
            st.markdown(f"""
                <div class="ticket">
                    <div style="display:flex; justify-content:space-between;">
                        <b>{order['order_id']}</b>
                        <span style="background:#ef4444; padding:2px 8px; border-radius:10px; font-size:12px;">{order['status']}</span>
                    </div>
                    <div style="margin-top:10px;">
                        👤 {order['customer']} | 🪑 {order['table']} | 💰 ₹{order['total']}
                    </div>
                    <div style="margin-top:10px; font-size:14px;">
                        <b>Ordered Items:</b><br>
                        <div style="margin-top:5px;">
                            {items_html}
                        </div>
                    </div>
                    <div style="font-size:12px; color:#94a3b8; margin-top:5px;">
                        {order['time']}
                    </div>
                </div>
            """, unsafe_allow_html=True)
            if order['status'] in ["Pending", "Served"]:
                c_btn1, c_btn2 = st.columns(2)
                with c_btn1:
                    if order['status'] == "Pending":
                        if st.button(f"Mark Served {order['order_id'][-4:]}", key=f"serv_{order['order_id']}", use_container_width=True):
                            for o in orders:
                                if o['order_id'] == order['order_id']:
                                    o['status'] = "Served"
                            save_json(DB_FILE, orders)
                            st.rerun()
                with c_btn2:
                    if st.button(f"Mark Paid {order['order_id'][-4:]}", key=f"paid_{order['order_id']}", use_container_width=True):
                        for o in orders:
                            if o['order_id'] == order['order_id']:
                                o['status'] = "Completed"
                        save_json(DB_FILE, orders)
                        st.rerun()

    # Top Items Chart & AI Food Waste System
    st.divider()
    c_chart, c_ai = st.columns([6, 4])
    
    with c_chart:
        st.subheader("🔥 Top Selling Flavors")
        top_items = data['top_items']
        if top_items:
            import pandas as pd
            df_items = pd.DataFrame(list(top_items.items()), columns=['Dish', 'Orders'])
            st.bar_chart(df_items.set_index('Dish'))
            
    with c_ai:
        st.subheader("♻️ AI Food Waste Prediction")
        st.info("**Analysis Engine Active**")
        
        # Simulate AI Prediction based on low-selling or common patterns
        st.markdown("""
        <div style="background: rgba(234, 179, 8, 0.1); border-left: 4px solid #eab308; padding: 15px; border-radius: 10px; margin-bottom: 10px;">
            <h4>⚠️ Prep Reduction Alert</h4>
            <p><strong>Spring Rolls:</strong> Demand predicted to drop by 30% today due to local weather patterns. Reduce prep to avoid waste.</p>
        </div>
        <div style="background: rgba(34, 197, 94, 0.1); border-left: 4px solid #22c55e; padding: 15px; border-radius: 10px;">
            <h4>✅ Ingredient Optimized</h4>
            <p><strong>Tomato Stocks:</strong> Optimal levels reached. Cross-utilize in 'Spicy Arrabbiata' to prevent expiry by tomorrow.</p>
        </div>
        """, unsafe_allow_html=True)
        
        if st.button("Apply AI Recommendations", use_container_width=True):
            st.toast("Kitchen Display System updated automatically.")

# --- 5. MAIN ROUTER ---
render_header()
render_sidebar()

menu_data = fetch_menu()

if st.session_state.view == "menu":
    render_menu(menu_data)
elif st.session_state.view == "checkout":
    render_checkout()
elif st.session_state.view == "tracking":
    render_tracking()
elif st.session_state.view == "admin":
    render_admin()

st.markdown("<br><br><p style='text-align:center; color:#999;'>Premium Dining Experience • Powered by SmartMenu</p>", unsafe_allow_html=True)