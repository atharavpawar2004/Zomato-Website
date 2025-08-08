document.addEventListener('DOMContentLoaded', () => {
    const navbarToggle = document.querySelector('.navbar-toggle');
    const navbarMenu = document.querySelector('.navbar-menu');

    navbarToggle.addEventListener('click', () => {
        navbarToggle.classList.toggle('active');
        navbarMenu.classList.toggle('active');
    });

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // App link sharing (basic validation)
    const appLinkButton = document.querySelector('.app-link-sender button');
    const appLinkInput = document.querySelector('.app-link-sender input');

    appLinkButton.addEventListener('click', () => {
        const inputValue = appLinkInput.value.trim();
        
        if (inputValue === '') {
            alert('Please enter an email or phone number');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{10}$/;

        if (emailRegex.test(inputValue) || phoneRegex.test(inputValue)) {
            alert('App link sent successfully!');
            appLinkInput.value = '';
        } else {
            alert('Please enter a valid email or 10-digit phone number');
        }
    });
});


// Function to get user's location and fetch nearby restaurants
function getNearbyRestaurants() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetchRestaurants(lat, lon);
        }, error => {
            alert('Location access denied. Please enable location services.');
        });
    } else {
        alert('Geolocation is not supported by this browser.');
    }
}

// Function to fetch nearby restaurants using OpenStreetMap Overpass API
function fetchRestaurants(lat, lon) {
    const query = `
        [out:json];
        (
            node["amenity"="restaurant"](around:3000, ${lat}, ${lon});
            node["amenity"="cafe"](around:3000, ${lat}, ${lon});
        );
        out;
    `;
    
    const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;

    fetch(url)
        .then(response => response.json())
        .then(data => displayRestaurants(data.elements))
        .catch(error => console.error('Error fetching data:', error));
}

// Unsplash API Key (Get it from https://unsplash.com/developers)
const UNSPLASH_ACCESS_KEY = "YOUR_UNSPLASH_ACCESS_KEY";

// Function to get user's location and fetch nearby restaurants
function getNearbyRestaurants() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            fetchRestaurants(lat, lon);
        }, error => {
            alert("Location access denied. Please enable location services.");
        });
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

// Function to fetch nearby restaurants using OpenStreetMap Overpass API
function fetchRestaurants(lat, lon) {
    const query = `
        [out:json];
        (
            node["amenity"="restaurant"](around:3000, ${lat}, ${lon});
            node["amenity"="cafe"](around:3000, ${lat}, ${lon});
        );
        out;
    `;
    
    const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;

    fetch(url)
        .then(response => response.json())
        .then(data => displayRestaurants(data.elements))
        .catch(error => console.error("Error fetching data:", error));
}

// Function to fetch restaurant images from Unsplash
const searchBtn = document.getElementById('search-btn');
const mealList = document.getElementById('meal');
const mealDetailsContent = document.querySelector('.meal-details-content');
const recipeCloseBtn = document.getElementById('recipe-close-btn');

// event listeners
searchBtn.addEventListener('click', getMealList);
mealList.addEventListener('click', getMealRecipe);
recipeCloseBtn.addEventListener('click', () => {
    mealDetailsContent.parentElement.classList.remove('showRecipe');
});


// get meal list that matches with the ingredients
function getMealList(){
    let searchInputTxt = document.getElementById('search-input').value.trim();
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${searchInputTxt}`)
    .then(response => response.json())
    .then(data => {
        let html = "";
        if(data.meals){
            data.meals.forEach(meal => {
                html += `
                    <div class = "meal-item" data-id = "${meal.idMeal}">
                        <div class = "meal-img">
                            <img src = "${meal.strMealThumb}" alt = "food">
                        </div>
                        <div class = "meal-name">
                            <h3>${meal.strMeal}</h3>
                            <a href = "#" class = "recipe-btn">Get Recipe</a>
                        </div>
                    </div>
                `;
            });
            mealList.classList.remove('notFound');
        } else{
            html = "Sorry, we didn't find any meal!";
            mealList.classList.add('notFound');
        }

        mealList.innerHTML = html;
    });
}


// get recipe of the meal
function getMealRecipe(e){
    e.preventDefault();
    if(e.target.classList.contains('recipe-btn')){
        let mealItem = e.target.parentElement.parentElement;
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealItem.dataset.id}`)
        .then(response => response.json())
        .then(data => mealRecipeModal(data.meals));
    }
}

// create a modal
function mealRecipeModal(meal){
    console.log(meal);
    meal = meal[0];
    let html = `
        <h2 class = "recipe-title">${meal.strMeal}</h2>
        <p class = "recipe-category">${meal.strCategory}</p>
        <div class = "recipe-instruct">
            <h3>Instructions:</h3>
            <p>${meal.strInstructions}</p>
        </div>
        <div class = "recipe-meal-img">
            <img src = "${meal.strMealThumb}" alt = "">
        </div>
        <div class = "recipe-link">
            <a href = "${meal.strYoutube}" target = "_blank">Watch Video</a>
        </div>
    `;
    mealDetailsContent.innerHTML = html;
    mealDetailsContent.parentElement.classList.add('showRecipe');
}