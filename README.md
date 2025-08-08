# 🍽️ Zomato-Inspired Meal Finder Web App

This is a full-stack web application inspired by Zomato that helps users discover meals based on ingredients, locate nearby restaurants, explore dining options, and register on the platform.

---

## 📸 Screenshots



- **Homepage Hero**: `"C:\Users\Atharav\OneDrive\Pictures\Screenshots\Screenshot (150).png"`
- **Carousel Images**: `"C:\Users\Atharav\OneDrive\Pictures\Screenshots\Screenshot (149).png"`, etc.
- **Meal Search Results**: From TheMealDB API

---

## 🚀 Features

- 🔍 Search meals by ingredient using [TheMealDB API](https://www.themealdb.com/)
- 📱 Carousel & App Download UI like Zomato
- 📍 Find nearby restaurants using geolocation + Overpass API
- 📦 Register users via the MongoDB backend
- 🧾 Investor relations, collections, dining, and more

---

## 🛠️ Tech Stack

### Frontend:
- HTML5, CSS3, Bootstrap
- JavaScript (Vanilla)
- Font Awesome icons

### Backend:
- Node.js with Express.js
- MongoDB with Mongoose

### APIs:
- TheMealDB (for meal data)
- OpenStreetMap Overpass API (for nearby restaurants)
- Unsplash (optional for images)

---

## 📁 Project Structure

```
├── public/
│   ├── css/
│   ├── img/
│   └── script.js
├── index.html
├── login.html
├── add.html
├── getapp.html
├── investor.html
├── server.js
├── User.js
└── README.md
```

---

## ⚙️ Setup Instructions

1. Clone this repo
2. Run MongoDB locally (`mongodb://localhost:27017/zomatoDB`)
3. Install dependencies:

    ```bash
    npm install express mongoose body-parser
    ```

4. Start the server:

    ```bash
    node server.js
    ```

5. Open `http://localhost:3000` in browser

---

## ✉️ App Link Sharing

The app allows users to input email or phone number and share app links (frontend simulation).

---

## 🧑‍💻 Developer Notes

- Ensure all `/public/img/...` images are placed correctly
- Replace `YOUR_UNSPLASH_ACCESS_KEY` in `script.js` with a valid API key if image fetching is needed
- Ensure CSS files (`style.css`, `style2.css`, `style3.css`, etc.) are added for visual styling

---

## 📃 License

This project is open for educational and demo purposes.
