# Gourmet Digital - Premium Smart Menu 🍽️

A high-end, interactive digital menu system built for modern restaurants. Gourmet Digital provides a seamless, futuristic dining experience from table-side ordering to real-time order tracking, while providing restaurant owners with intelligent management tools.

## ✨ Key Features

- **Theme-Aware Design**: A stunning, modern UI with support for both Light and Dark modes to match any restaurant's ambiance.
- **Dynamic Menu**: Real-time fetching of dishes with high-quality imagery and detailed nutritional information.
- **AI-Powered Recommendations**: Smart suggestions based on cart contents and emergent technology to highlight chef's choices.
- **Multilingual Support**: Real-time translation into multiple languages including Hindi, Kannada, Tamil, and Telugu for an inclusive dining experience.
- **Seamless Checkout**: Table-specific ordering with multiple payment methods (UPI, Card, Cash).
- **Interactive Order Tracking & Entertainment**: Live progress visualization for diners, featuring built-in smart trivia to keep guests engaged and entertained while they wait.
- **Admin Analytics & AI Food Waste Reduction**: Business intelligence dashboard for restaurant owners, featuring real-time revenue tracking and AI-driven predictive alerts to minimize food waste and optimize inventory.

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Streamlit

### Installation
1. Clone the repository to your local machine:
   ```bash
   git clone <repository_url>
   cd <repository_directory>
   ```
2. Install the necessary dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the application:
   ```bash
   streamlit run script.py
   ```

## 🛠️ Architecture & Tech Stack
- **Frontend & Routing**: Streamlit (Python) providing a responsive, single-page application feel.
- **Styling**: Custom CSS with Glassmorphism, Modern Typography, and dynamic light/dark mode variables.
- **Data Management**: JSON-based local storage (`menu_db.json`, `orders_db.json`, `feedback_db.json`) & REST APIs for fetching live menu items.
- **Translation Engine**: Google Translator API via `deep-translator`.

---
*Created with ❤️ for premium, sustainable dining experiences.*
