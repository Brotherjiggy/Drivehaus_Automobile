
/* =========================================
   DRIVEHAUS®
   AUTOMOTIVE INTERACTION ENGINE
========================================= */


/* 1. VEHICLE DATABASE */

const vehicles = [
  {
    id: 1,
    brand: "Mercedes-Benz",
    model: "AMG GT 63 S",
    year: 2024,
    price: 148000,
    mileage: "2,500 km",
    transmission: "Automatic",
    fuel: "Petrol",
    category: "LUXURY PERFORMANCE",
    badge: "FEATURED",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 2,
    brand: "BMW",
    model: "M4 Competition",
    year: 2023,
    price: 89000,
    mileage: "8,200 km",
    transmission: "Automatic",
    fuel: "Petrol",
    category: "SPORT PERFORMANCE",
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 3,
    brand: "Porsche",
    model: "911 Carrera",
    year: 2024,
    price: 132000,
    mileage: "1,900 km",
    transmission: "Automatic",
    fuel: "Petrol",
    category: "SPORTS COLLECTION",
    badge: "PREMIUM",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 4,
    brand: "Toyota",
    model: "Land Cruiser 300",
    year: 2023,
    price: 76000,
    mileage: "12,000 km",
    transmission: "Automatic",
    fuel: "Petrol",
    category: "LUXURY SUV",
    badge: "AVAILABLE",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 5,
    brand: "Mercedes-Benz",
    model: "G63 AMG",
    year: 2024,
    price: 185000,
    mileage: "3,100 km",
    transmission: "Automatic",
    fuel: "Petrol",
    category: "LUXURY SUV",
    badge: "EXCLUSIVE",
    image: "https://images.unsplash.com/photo-1520031441872-265b3ff70366?auto=format&fit=crop&w=1000&q=85"
  },
  {
    id: 6,
    brand: "BMW",
    model: "X7 M60i",
    year: 2023,
    price: 105000,
    mileage: "6,500 km",
    transmission: "Automatic",
    fuel: "Petrol",
    category: "EXECUTIVE SUV",
    badge: "POPULAR",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85"
  }
];


/* 2. SELECT WEBSITE ELEMENTS */

const inventoryGrid = document.getElementById("inventory-grid");
const searchInput = document.getElementById("searchInput");
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");

const leadForm = document.getElementById("leadForm");
const formMessage = document.getElementById("formMessage");

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");


/* 3. FORMAT VEHICLE PRICES */

function formatPrice(price) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(price);
}


/* 4. DISPLAY VEHICLES */

function displayVehicles(vehicleList) {

  if (!inventoryGrid) return;

  if (vehicleList.length === 0) {
    inventoryGrid.innerHTML = `
      <div class="empty-state">
        <h3>No vehicles found.</h3>
        <p>Try adjusting your search or filters.</p>
      </div>
    `;
    return;
  }

  inventoryGrid.innerHTML = vehicleList.map(vehicle => `

    <article class="car-card">

      <div class="car-image">

        <img
          src="${vehicle.image}"
          alt="${vehicle.year} ${vehicle.brand} ${vehicle.model}"
          loading="lazy"
          onerror="this.src='https://placehold.co/800x500/111518/c8a76a?text=DRIVEHAUS+VEHICLE'"
        >

        <span class="car-tag">${vehicle.badge}</span>

      </div>

      <div class="car-details">

        <span class="car-category">
          ${vehicle.category}
        </span>

        <h3>${vehicle.brand} ${vehicle.model}</h3>

        <div class="car-specs">
          <span>${vehicle.year}</span>
          <span>${vehicle.mileage}</span>
          <span>${vehicle.transmission}</span>
        </div>

        <div class="car-footer">

          <div class="car-price">
            ${formatPrice(vehicle.price)}
          </div>

          <button
            class="car-cta"
            data-enquire="${vehicle.id}"
          >
            Enquire ↗
          </button>

        </div>

      </div>

    </article>

  `).join("");

}


/* 5. SEARCH AND FILTER VEHICLES */

function filterVehicles() {

  const searchTerm = searchInput.value.toLowerCase().trim();

  const selectedBrand = brandFilter.value;

  const selectedPrice = priceFilter.value;

  const filteredVehicles = vehicles.filter(vehicle => {

    const searchableText = `
      ${vehicle.brand}
      ${vehicle.model}
      ${vehicle.year}
      ${vehicle.category}
    `.toLowerCase();

    const matchesSearch = searchableText.includes(searchTerm);

    const matchesBrand =
      selectedBrand === "all" ||
      vehicle.brand === selectedBrand;

    const matchesPrice =
      selectedPrice === "all" ||
      vehicle.price <= Number(selectedPrice);

    return matchesSearch && matchesBrand && matchesPrice;

  });

  displayVehicles(filteredVehicles);

}


/* 6. VEHICLE ENQUIRY */

function enquireVehicle(vehicleId) {

  const vehicle = vehicles.find(
    item => item.id === Number(vehicleId)
  );

  if (!vehicle) return;

  const message = `
Hello DRIVEHAUS,

I am interested in the following vehicle:

${vehicle.year} ${vehicle.brand} ${vehicle.model}

Listed price: ${formatPrice(vehicle.price)}

Please provide more information about availability,
vehicle specifications and booking a test drive.

Thank you.
  `.trim();

  const whatsappNumber = "2348000000000";

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");

}


/* 7. VEHICLE ENQUIRY BUTTON EVENTS */

if (inventoryGrid) {

  inventoryGrid.addEventListener("click", event => {

    const button = event.target.closest("[data-enquire]");

    if (!button) return;

    enquireVehicle(button.dataset.enquire);

  });

}


/* 8. MOBILE NAVIGATION */

if (menuToggle && navigation) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

  });

  navigation.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navigation.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");

    });

  });

}


/* 9. LEAD FORM VALIDATION AND WHATSAPP */

if (leadForm) {

  leadForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!leadForm.reportValidity()) return;

    const formData = new FormData(leadForm);

    const name = formData.get("name").trim();

    const email = formData.get("email").trim();

    const phone = formData.get("phone").trim();

    const interest = formData.get("interest");

    const message = formData.get("message").trim();

    const whatsappMessage = `
NEW DRIVEHAUS CUSTOMER ENQUIRY

Name: ${name}

Email: ${email}

Phone: ${phone}

Interested In: ${interest}

Additional Details:
${message || "No additional message."}

Please follow up with this prospect.
    `.trim();

    const whatsappNumber = "2348000000000";

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    formMessage.textContent =
      "Your enquiry is ready. Opening WhatsApp to complete submission.";

    formMessage.style.color = "#c8a76a";

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

  });

}


/* 10. INITIALIZE WEBSITE */

function initializeDrivehaus() {

  displayVehicles(vehicles);

  if (searchInput) {
    searchInput.addEventListener("input", filterVehicles);
  }

  if (brandFilter) {
    brandFilter.addEventListener("change", filterVehicles);
  }

  if (priceFilter) {
    priceFilter.addEventListener("change", filterVehicles);
  }

  console.log("DRIVEHAUS® automotive experience initialized.");

}

initializeDrivehaus();
    
