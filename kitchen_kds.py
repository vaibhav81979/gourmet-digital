import streamlit as st
import pandas as pd
import time
from styles import get_admin_css
from utils import load_json, save_json, get_analytics_data, DB_FILE, MENU_DB

# --- 1. CONFIG ---
st.set_page_config(page_title="Chef's Dashboard", page_icon="👨‍🍳", layout="wide")
st.markdown(get_admin_css(), unsafe_allow_html=True)

# --- 2. AUTH ---
if 'logged_in' not in st.session_state: st.session_state.logged_in = False

if not st.session_state.logged_in:
    c1, c2, c3 = st.columns([1, 1, 1])
    with c2:
        st.markdown("<h2 style='text-align:center;'>Kitchen Access</h2>", unsafe_allow_html=True)
        user = st.text_input("Username")
        pw = st.text_input("Password", type="password")
        if st.button("Login", use_container_width=True):
            if user == "admin" and pw == "123":
                st.session_state.logged_in = True
                st.rerun()
            else: st.error("Wrong credentials")
    st.stop()

# --- 3. MAIN DASHBOARD ---
st.title("🔥 Operations Hub")

tabs = st.tabs(["🛒 Live Orders", "📊 Business Insights", "🍽️ Menu Manager"])

with tabs[0]:
    orders = load_json(DB_FILE)
    pending = [o for o in orders if o['status'] == 'Pending']
    
    col1, col2 = st.columns([7, 3])
    with col1:
        st.subheader(f"New Tickets ({len(pending)})")
        for o in pending:
            with st.container():
                items_html = "<br>".join([f"<b>{idx + 1}.</b> {i.get('display_name', i.get('name_en', 'Unknown Item'))}" for idx, i in enumerate(o.get('items', []))])
                st.markdown(f"""
                    <div class="ticket">
                        <h3 style="margin:0;">{o['order_id']} - Table {o['table']}</h3>
                        <p style="margin:0; color:#cbd5e1;">Customer: {o['customer']}</p>
                        <hr style="border-color:#334155;">
                        <div style="font-size:16px;">
                            {items_html}
                        </div>
                    </div>
                """, unsafe_allow_html=True)
                if st.button("Mark as Served", key=f"serve_{o['order_id']}"):
                    for item in orders:
                        if item['order_id'] == o['order_id']:
                            item['status'] = 'Served'
                    save_json(DB_FILE, orders)
                    st.rerun()
    
    with col2:
        if st.button("Refresh Orders 🔄", use_container_width=True):
            st.rerun()
            
        with st.expander("✅ Previous Served Orders", expanded=True):
            served = [o for o in orders if o['status'] in ['Served', 'Completed']]
            if served:
                for o in served[-5:]:
                    st.markdown(f"**{o['order_id']}** - Table {o['table']}")
            else:
                st.info("No served orders yet.")
                
        st.subheader("Recent Feedbacks")
        # Placeholder for feedback logic
        st.info("No new feedback for today.")

with tabs[1]:
    st.subheader("📈 Performance Metrics")
    stats = get_analytics_data()
    if stats:
        m1, m2, m3 = st.columns(3)
        m1.metric("Total Sales", f"₹{stats['total_sales']}")
        m2.metric("Orders Today", stats['order_count'])
        m3.metric("Avg Order Value", f"₹{int(stats['total_sales']/stats['order_count']) if stats['order_count'] > 0 else 0}")
        
        st.divider()
        st.write("### 🏆 Top Selling Dishes")
        if stats['top_items']:
            item_df = pd.DataFrame(list(stats['top_items'].items()), columns=['Dish', 'Orders'])
            st.bar_chart(item_df.set_index('Dish'))
    else:
        st.info("Not enough data for analytics yet.")

with tabs[2]:
    st.subheader("Add New Specialty")
    with st.form("menu_form"):
        name = st.text_input("Dish Name")
        price = st.number_input("Price", min_value=10)
        kcal = st.number_input("Calories", min_value=10)
        cat = st.selectbox("Category", ["Veg", "Non-Veg", "Starters"])
        img_url = st.text_input("Image URL (Direct link)", placeholder="https://example.com/image.jpg")
        
        if st.form_submit_button("Publish to Menu"):
            if name and img_url:
                menu = load_json(MENU_DB)
                menu.append({
                    "id": f"LOCAL-{int(time.time())}",
                    "name_en": name,
                    "price": price,
                    "calories": kcal,
                    "category": cat,
                    "image": img_url
                })
                save_json(MENU_DB, menu)
                st.success(f"{name} is now live!")
            else: st.error("Please fill all fields")

st.sidebar.button("Logout", on_click=lambda: st.session_state.update({"logged_in": False}))