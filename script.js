const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));

const locationEl = document.getElementById("location");

if ("geolocation" in navigator) {
  navigator.geolocation.getCurrentPosition(success, error);
} else {
  locationEl.textContent = "Geolocation not supported by your browser.";
}

function success(position) {
  const { latitude, longitude } = position.coords;

  
  fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`)
    .then(response => response.json())
    .then(data => {
      const city = data.address.city || data.address.town || data.address.village || "your location";
      const country = data.address.country || "";
      locationEl.textContent = `📍 You are in ${city}, ${country}`;
    })
    .catch(() => {
      locationEl.textContent = "📍 Location found, but failed to identify.";
    });
}

function error() {
  locationEl.textContent = "📍 Unable to fetch your location.";
}


