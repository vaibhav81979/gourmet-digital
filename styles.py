
def get_custom_css():
    return """
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');

    :root {
        --primary: #E23744;
        --primary-light: rgba(226, 55, 68, 0.1);
        --card-bg-light: rgba(255, 255, 255, 0.85);
        --card-bg-dark: rgba(30, 30, 30, 0.85);
    }

    /* Streamlit handles basic light/dark, we just add premium gradients */
    .stApp {
        background-image: 
            radial-gradient(at 0% 0%, rgba(226, 55, 68, 0.05) 0, transparent 50%), 
            radial-gradient(at 50% 0%, rgba(0, 0, 0, 0.03) 0, transparent 50%);
    }

    /* Hero Section */
    .hero-container {
        padding: 40px 0;
        text-align: center;
        margin-bottom: 20px;
    }

    .hero-title {
        font-family: 'Playfair Display', serif;
        font-size: 4rem;
        font-weight: 700;
        margin-bottom: 0;
        line-height: 1.1;
    }

    .hero-subtitle {
        font-family: 'Outfit', sans-serif;
        font-size: 1.2rem;
        color: #636e72;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin-top: 10px;
    }

    /* Premium Cards */
    [data-testid="stVerticalBlockBorderWrapper"] {
        border-radius: 28px !important;
        background: var(--card-bg-light); /* Fallback */
        backdrop-filter: blur(12px) saturate(180%);
        -webkit-backdrop-filter: blur(12px) saturate(180%);
        border: 1px solid rgba(128, 128, 128, 0.2) !important;
        box-shadow: 0 15px 35px rgba(0,0,0,0.05) !important;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
        overflow: hidden;
    }
    
    @media (prefers-color-scheme: dark) {
        [data-testid="stVerticalBlockBorderWrapper"] {
             background: var(--card-bg-dark) !important;
             box-shadow: 0 15px 35px rgba(0,0,0,0.3) !important;
        }
    }

    [data-testid="stVerticalBlockBorderWrapper"]:hover {
        transform: translateY(-8px) scale(1.02);
        box-shadow: 0 25px 50px rgba(226, 55, 68, 0.15) !important;
        border-color: rgba(226, 55, 68, 0.4) !important;
    }

    /* Modern Buttons */
    .stButton > button {
        border-radius: 16px !important;
        font-weight: 700 !important;
        padding: 12px 28px !important;
        transition: all 0.3s ease !important;
        letter-spacing: 0.5px;
    }

    button[data-testid="baseButton-secondary"] {
        border: 2px solid var(--primary) !important;
        color: var(--primary) !important;
    }

    button[data-testid="baseButton-secondary"]:hover {
        background: var(--primary) !important;
        color: white !important;
        box-shadow: 0 8px 20px rgba(226, 55, 68, 0.3);
    }

    button[data-testid="baseButton-primary"] {
        background: linear-gradient(135deg, #E23744 0%, #ff6b6b 100%) !important;
        color: white !important;
        border: none !important;
        box-shadow: 0 8px 15px rgba(226, 55, 68, 0.2);
    }

    /* Inputs */
    .stTextInput input {
        border-radius: 18px !important;
        border: 2px solid #f1f3f5 !important;
        padding: 14px 20px !important;
        font-size: 16px !important;
    }

    /* Sidebar Luxury */
    [data-testid="stSidebar"] {
        border-right: 1px solid rgba(128, 128, 128, 0.2) !important;
    }

    /* Status Journey */
    .status-node {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 20px;
        padding: 15px;
        border-radius: 20px;
        background: rgba(128,128,128,0.1);
        border-left: 4px solid rgba(128,128,128,0.3);
    }

    .status-node.active {
        background: var(--primary-light);
        border-left-color: var(--primary);
    }

    .status-icon {
        font-size: 24px;
    }

    /* Animations */
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    .animate-in {
        animation: fadeIn 0.6s ease-out forwards;
    }
    </style>
    """

def get_admin_css():
    return """
    <style>
    @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800&display=swap');
    
    .stApp {
        background-color: #0f172a !important; /* Force dark for admin */
        color: #f8fafc !important;
    }

    .metric-card {
        background: #1e293b;
        border-radius: 20px;
        padding: 20px;
        border: 1px solid #334155;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    }

    [data-testid="stMetric"] {
        background: #1e293b !important;
        border-radius: 15px !important;
        padding: 15px !important;
        border: 1px solid #334155 !important;
    }
    
    .ticket {
        background: #1e293b;
        border-radius: 18px;
        padding: 20px;
        border-left: 6px solid #ef4444;
        margin-bottom: 15px;
    }
    </style>
    """
