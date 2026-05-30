/* ==========================================================================
   TravelBloom - Interactive JavaScript Logic (Coursera Final Project)
   ========================================================================== */

// Travel Recommendations Database
const travelDestinations = [
  {
    id: 1,
    name: "Maldives Paradise Sanctuary",
    category: "beach",
    image: "images/beach1.png",
    description: "Indulge in absolute luxury with crystal-clear turquoise lagoons, serene overwater bungalows, and powdery white sands. Perfect for romance and diving.",
    price: "$1,299",
    duration: "5 Days"
  },
  {
    id: 2,
    name: "Golden Sunset Haven",
    category: "beach",
    image: "images/beach2.png",
    description: "Witness awe-inspiring golden sunsets reflecting off tranquil waters. Experience warm, tropical sea breezes and pure, uninterrupted relaxation.",
    price: "$949",
    duration: "4 Days"
  },
  {
    id: 3,
    name: "Kyoto Sakura Zen Temple",
    category: "temple",
    image: "images/temple1.png",
    description: "Step back in time at this historic wooden sanctuary, enveloped by glorious cherry blossoms and tranquil stone gardens. A true spiritual escape.",
    price: "$850",
    duration: "3 Days"
  },
  {
    id: 4,
    name: "Angkor Wat Sunrise Grandeur",
    category: "temple",
    image: "images/temple2.png",
    description: "Observe the majestic, ancient stone towers of Angkor Wat reflecting perfectly in lotus ponds under the golden glow of a tropical sunrise.",
    price: "$1,100",
    duration: "6 Days"
  },
  {
    id: 5,
    name: "Swiss Alps Alpine Wonderland",
    category: "country",
    image: "images/country1.png",
    description: "Wander through charming Swiss chalets nestled in flower-rich valleys, framed by breathtaking, snow-dusted peaks. A nature lover's paradise.",
    price: "$1,599",
    duration: "7 Days"
  },
  {
    id: 6,
    name: "Amalfi Coast Scenic Cliffs",
    category: "country",
    image: "images/country2.png",
    description: "Stroll along sun-drenched Italian cliffs with colorful houses cascading dramatically down to meet the sparkling sapphire Mediterranean sea.",
    price: "$1,450",
    duration: "5 Days"
  }
];

// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // Select DOM elements
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const clearBtn = document.getElementById("clear-btn");
  const recommendationsContainer = document.getElementById("recommendations-container");
  const contactForm = document.getElementById("contact-form");

  // Determine current page path
  const path = window.location.pathname;
  const isHomePage = path.endsWith("index.html") || path.endsWith("/") || (!path.includes("about.html") && !path.includes("contact.html"));

  // --- Search & Filter Logic ---
  
  // Function to render destinations dynamically
  const renderDestinations = (destinations) => {
    if (!recommendationsContainer) return;
    
    recommendationsContainer.innerHTML = "";
    
    if (destinations.length === 0) {
      recommendationsContainer.innerHTML = `
        <div class="no-results animate-fade-in">
          <div class="no-results-icon">🔍</div>
          <h3>No Destinations Found</h3>
          <p>We couldn't find matching locations. Try searching for <strong>"beach"</strong>, <strong>"temple"</strong>, or <strong>"country"</strong>!</p>
        </div>
      `;
      return;
    }
    
    destinations.forEach(dest => {
      const card = document.createElement("div");
      card.className = "card animate-card";
      card.innerHTML = `
        <div class="card-img-container">
          <img src="${dest.image}" alt="${dest.name}" loading="lazy">
          <span class="card-badge">${dest.category}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${dest.name}</h3>
          <p class="card-desc">${dest.description}</p>
          <div class="card-footer">
            <div class="card-price">${dest.price}<span> / person</span></div>
            <button class="btn btn-primary" onclick="alert('Thank you for your interest! Booking details for ${dest.name} will be sent to you.')">Book Now</button>
          </div>
        </div>
      `;
      recommendationsContainer.appendChild(card);
    });
  };

  // Main filter handler
  const handleSearch = (query) => {
    if (!query) {
      renderDestinations(travelDestinations);
      return;
    }

    const cleanQuery = query.toLowerCase().trim();
    
    // Check if searching from another page
    if (!isHomePage) {
      // Redirect to index.html with query parameter
      window.location.href = `index.html?search=${encodeURIComponent(cleanQuery)}`;
      return;
    }

    // Filter logic
    // Matches if the search query is found in the category (e.g. "beach", "temple", "country")
    // Or if the query is a substring of the destination name or description
    const filtered = travelDestinations.filter(dest => {
      // Direct category pluralization / singularization handling
      const singularQuery = cleanQuery.endsWith('es') ? cleanQuery.slice(0, -2) : (cleanQuery.endsWith('s') ? cleanQuery.slice(0, -1) : cleanQuery);
      
      return (
        dest.category.includes(singularQuery) ||
        dest.name.toLowerCase().includes(cleanQuery) ||
        dest.description.toLowerCase().includes(cleanQuery)
      );
    });

    renderDestinations(filtered);
    
    // Update active URL parameter cleanly without reloading the page
    const newUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}?search=${encodeURIComponent(cleanQuery)}`;
    window.history.replaceState({ path: newUrl }, "", newUrl);
  };

  // Search button click handler
  if (searchBtn) {
    searchBtn.addEventListener("click", (e) => {
      e.preventDefault();
      handleSearch(searchInput.value);
    });
  }

  // Clear button click handler
  if (clearBtn) {
    clearBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (searchInput) {
        searchInput.value = "";
      }
      
      if (isHomePage) {
        renderDestinations(travelDestinations);
        // Clear query param cleanly
        const cleanUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}`;
        window.history.replaceState({ path: cleanUrl }, "", cleanUrl);
      } else {
        window.location.href = "index.html";
      }
    });
  }

  // Enter key press support inside search input
  if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleSearch(searchInput.value);
      }
    });
  }

  // --- Initial Load Logic ---
  
  // 1. Render all recommendations by default on home page load
  if (isHomePage && recommendationsContainer) {
    // Check if query parameter exists
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get("search");
    
    if (searchQuery) {
      if (searchInput) {
        searchInput.value = searchQuery;
      }
      handleSearch(searchQuery);
    } else {
      renderDestinations(travelDestinations);
    }
  }

  // --- Contact Form Submission Handler ---
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        alert("Please fill out all the fields in the form.");
        return;
      }

      // Successful mock submission message
      alert(`Thank you, ${name}! Your inquiry has been sent successfully. We will get back to you at ${email} shortly.`);
      contactForm.reset();
    });
  }
});
