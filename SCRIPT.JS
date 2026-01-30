// ================= LIVE LOCATION & FARMING AREA =================
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(function (pos) {

    let lat = pos.coords.latitude;
    let lon = pos.coords.longitude;

    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`)
      .then(res => res.json())
      .then(data => {

        let place =
          data.address.city ||
          data.address.town ||
          data.address.village ||
          data.address.suburb ||
          data.address.county ||
          "Your Area";

        let state = data.address.state || "India";

        if (document.getElementById("location")) {
          document.getElementById("location").innerText = "📍 " + place + ", " + state;
        }

        if (document.getElementById("locationTitle")) {
          document.getElementById("locationTitle").innerText =
            "🌾 Farming Area: " + place + ", " + state;
        }
      });
  });
}

// ================= MAP =================
if (document.getElementById("map")) {
  var map = L.map('map').setView([13.62, 79.42], 13);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

  L.marker([13.62, 79.42]).addTo(map).bindPopup("📍 Your Farm").openPopup();
}

// ================= STORE FARM DATA =================
function goRec() {
  localStorage.setItem("season", season.value);
  localStorage.setItem("budget", budget.value);
  localStorage.setItem("previous", previous.value);
  window.location = "recommend.html";
}

// ================= RECOMMENDATION PAGE =================
if (document.getElementById("grid")) {

  let season = localStorage.getItem("season");
  let budget = localStorage.getItem("budget");
  let prev = localStorage.getItem("previous");

  document.getElementById("past").innerText = "🌾 Previous Crop: " + prev;
  document.getElementById("present").innerText = "📅 Season: " + season;
  document.getElementById("future").innerText = "💰 Budget: " + budget;

  let crops = [];

  if (season == "Rabi") {
    if (budget == "Low") crops = ["Wheat", "Mustard"];
    if (budget == "Medium") crops = ["Maize", "Vegetables"];
    if (budget == "High") crops = ["Tomato", "Potato"];
  }

  if (season == "Kharif") {
    if (budget == "Low") crops = ["Millets", "Pulses"];
    if (budget == "Medium") crops = ["Maize", "Groundnut"];
    if (budget == "High") crops = ["Cotton", "Chilli"];
  }

  if (season == "Zaid") {
    crops = ["Watermelon", "Cucumber", "Vegetables"];
  }

  let images = {
    "Wheat": "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg",
    "Mustard": "https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg",
    "Maize": "https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg",
    "Vegetables": "https://images.pexels.com/photos/2255925/pexels-photo-2255925.jpeg",
    "Tomato": "https://images.pexels.com/photos/2286895/pexels-photo-2286895.jpeg",
    "Potato": "https://images.pexels.com/photos/144248/potatoes-vegetables-food-agriculture-144248.jpeg",
    "Millets": "https://images.pexels.com/photos/4110257/pexels-photo-4110257.jpeg",
    "Pulses": "https://images.pexels.com/photos/6294366/pexels-photo-6294366.jpeg",
    "Groundnut": "https://images.pexels.com/photos/4110254/pexels-photo-4110254.jpeg",
    "Cotton": "https://images.pexels.com/photos/209841/pexels-photo-209841.jpeg",
    "Chilli": "https://images.pexels.com/photos/1111318/pexels-photo-1111318.jpeg",
    "Watermelon": "https://images.pexels.com/photos/594607/pexels-photo-594607.jpeg",
    "Cucumber": "https://images.pexels.com/photos/5946075/pexels-photo-5946075.jpeg"
  };

  let grid = document.getElementById("grid");
  grid.innerHTML = "";

  crops.forEach(c => {
    grid.innerHTML += `
      <div class="crop">
        <img src="${images[c]}" alt="${c}">
        <h3>${c}</h3>
        <p>Best for ${season} season with ${budget} budget</p>
      </div>`;
  });
}