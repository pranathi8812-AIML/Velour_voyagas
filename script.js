// =============================================
//  Velour Voyages — script.js
// =============================================


// ----- 1. NAVBAR: change style on scroll -----
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


// ----- 2. HAMBURGER MENU (mobile) -----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});


// ----- 3. IMAGE SLIDER -----
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots   = document.querySelectorAll('.dot');

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function changeSlide(direction) {
  goToSlide(currentSlide + direction);
}

let autoPlay = setInterval(() => {
  goToSlide(currentSlide + 1);
}, 4000);

document.querySelectorAll('.arrow').forEach(arrow => {
  arrow.addEventListener('click', () => {
    clearInterval(autoPlay);
    autoPlay = setInterval(() => goToSlide(currentSlide + 1), 4000);
  });
});


// ----- 4. SCROLL ANIMATION for cards -----
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 100);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.card').forEach(card => {
  observer.observe(card);
});


// ----- 5. BOOKING FORM SUBMIT -----
const bookingForm  = document.getElementById('bookingForm');
const formSuccess  = document.getElementById('formSuccess');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name  = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!name || !email) {
    alert('Please fill in at least your name and email.');
    return;
  }

  formSuccess.style.display = 'block';
  bookingForm.reset();

  setTimeout(() => {
    formSuccess.style.display = 'none';
  }, 5000);
});


// ----- 6. COUNTER ANIMATION -----
const counters = document.querySelectorAll('.counter');

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = +entry.target.dataset.target;
      let count = 0;
      const step = Math.ceil(target / 80);
      const timer = setInterval(() => {
        count += step;
        if (count >= target) {
          entry.target.textContent = target.toLocaleString();
          clearInterval(timer);
        } else {
          entry.target.textContent = count.toLocaleString();
        }
      }, 20);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => countObserver.observe(counter));


// ----- 7. DESTINATION POPUP MODAL -----
const destinationData = {
  "Paris, France": {
    tag: "Europe",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
    desc: "Paris, the City of Light, is one of the world's most romantic and iconic destinations. From the majestic Eiffel Tower to the world-class Louvre Museum, charming cobblestone streets, and exquisite French cuisine — Paris offers an unforgettable blend of art, culture, and elegance.",
    reviews: [
      { name: "Ananya R.", stars: 5, text: "Absolutely magical! The Eiffel Tower at night is something I'll never forget. Velour Voyages made everything seamless." },
      { name: "Karthik M.", stars: 4, text: "Great experience overall. The hotel was central and the guided tour was very informative." }
    ]
  },
  "Rajasthan, India": {
    tag: "Asia",
    img: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800",
    desc: "Rajasthan is India's royal heartland — a land of magnificent forts, vibrant bazaars, golden deserts, and colourful festivals. Visit Jaipur's Amber Fort, Udaipur's lake palaces, and ride camels across the Thar Desert for an experience like no other.",
    reviews: [
      { name: "Priya S.", stars: 5, text: "The desert safari was breathtaking. Our guide was knowledgeable and the hotel was stunning!" },
      { name: "Rohan V.", stars: 5, text: "Best trip of my life. The food, the culture, the people — everything was perfect." }
    ]
  },
  "Santorini, Greece": {
    tag: "Europe",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
    desc: "Santorini is a dream island perched on volcanic cliffs above the Aegean Sea. Famous for its iconic white-washed buildings with blue domes, stunning sunsets in Oia, black sand beaches, and exceptional local wine — it is romance and beauty personified.",
    reviews: [
      { name: "Divya K.", stars: 5, text: "The sunset from Oia is unreal. Santorini is worth every rupee spent!" },
      { name: "Arun T.", stars: 4, text: "Beautiful place, great food. The Velour Voyages package was well organized." }
    ]
  },
  "Rome, Italy": {
    tag: "Europe",
    img: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800",
    desc: "Rome is an open-air museum where ancient history meets vibrant modern life. Toss a coin in the Trevi Fountain, marvel at the Colosseum, explore Vatican City, and indulge in authentic pasta and gelato — every corner of Rome tells a story thousands of years old.",
    reviews: [
      { name: "Meera L.", stars: 5, text: "Rome is incredible. The Colosseum visit was the highlight of our trip!" },
      { name: "Suresh P.", stars: 4, text: "Amazing history and food. The tour guide was excellent and very punctual." }
    ]
  },
  "Dubai, UAE": {
    tag: "Middle East",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800",
    desc: "Dubai is a city of superlatives — the world's tallest building, largest malls, and most luxurious hotels. Experience the thrill of desert dune bashing, shop at the Gold Souk, dine at sky-high restaurants, and watch the spectacular Dubai Fountain show.",
    reviews: [
      { name: "Harini B.", stars: 5, text: "Dubai is unlike any city I've visited. The Burj Khalifa view is jaw-dropping!" },
      { name: "Vijay N.", stars: 5, text: "Luxury at every step. Velour Voyages Dubai package was excellent value." }
    ]
  },
  "Rio de Janeiro": {
    tag: "South America",
    img: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800",
    desc: "Rio de Janeiro is a city bursting with energy, colour, and natural beauty. From the iconic Christ the Redeemer statue to the golden sands of Copacabana, the rhythm of samba, and the lush Atlantic Forest — Rio is a destination that awakens all your senses.",
    reviews: [
      { name: "Lakshmi G.", stars: 4, text: "Rio is so vibrant! The cable car to Sugarloaf Mountain was unforgettable." },
      { name: "Nikhil R.", stars: 4, text: "Loved the beaches and the food. Very well planned trip by Velour Voyages." }
    ]
  },
  "Bali, Indonesia": {
    tag: "Asia",
    img: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800",
    desc: "Bali is a tropical paradise of terraced rice paddies, ancient Hindu temples, surf beaches, and rich cultural traditions. Whether you seek spiritual retreats in Ubud, surf lessons in Kuta, or cliff-top sunsets in Uluwatu — Bali has something magical for every traveller.",
    reviews: [
      { name: "Sneha D.", stars: 5, text: "Bali was pure magic. The rice terraces and temple visits were breathtaking!" },
      { name: "Rahul C.", stars: 5, text: "Loved every moment. The Velour Voyages team sorted everything perfectly." }
    ]
  },
  "New Zealand": {
    tag: "Oceania",
    img: "https://images.unsplash.com/photo-1469521669194-babb45599def?w=800",
    desc: "New Zealand is an adventurer's paradise with dramatic fjords, snow-capped mountains, pristine beaches, and Maori culture. Go bungee jumping in Queenstown, hike the Milford Track, explore Hobbiton, or simply soak in some of the most breathtaking landscapes on the planet.",
    reviews: [
      { name: "Pooja M.", stars: 5, text: "New Zealand is straight out of a movie. Absolutely stunning everywhere you look." },
      { name: "Arjun S.", stars: 5, text: "The fjords were unbelievable. Best adventure trip I've ever taken!" }
    ]
  },
  "Marrakech, Morocco": {
    tag: "Africa",
    img: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
    desc: "Marrakech is a sensory explosion of colour, scent, and sound. Lose yourself in the ancient Medina's labyrinthine souks, marvel at the ornate Bahia Palace, sip mint tea in a riad courtyard, and watch the spectacle of Djemaa el-Fna square come alive at dusk.",
    reviews: [
      { name: "Deepa K.", stars: 4, text: "Marrakech is like stepping into another world. The souks were incredible!" },
      { name: "Vikram T.", stars: 4, text: "Loved the culture and food. The riad stay was a unique experience." }
    ]
  },
  "Maldives": {
    tag: "Asia",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800",
    desc: "The Maldives is the ultimate escape — a necklace of coral islands scattered across the Indian Ocean with impossibly clear turquoise water, vibrant coral reefs, and overwater bungalows that sit directly above the lagoon. Perfect for honeymooners, divers, and anyone craving paradise.",
    reviews: [
      { name: "Kavya R.", stars: 5, text: "Absolutely the most beautiful place I've ever seen. Pure paradise!" },
      { name: "Siddharth N.", stars: 5, text: "The overwater villa was a dream. Velour Voyages made our honeymoon perfect." }
    ]
  }
};

// Add click listener to all cards
document.querySelectorAll('.card').forEach(card => {
  card.style.cursor = 'pointer';
  card.addEventListener('click', () => {
    const title = card.querySelector('h3').textContent;
    const data  = destinationData[title];
    if (!data) return;

    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalTag').textContent   = data.tag;
    document.getElementById('modalImg').src           = data.img;
    document.getElementById('modalDesc').textContent  = data.desc;

    const reviewsHTML = data.reviews.map(r => `
      <div class="review-item">
        <div class="reviewer">${r.name}</div>
        <div class="stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
        <div class="review-text">${r.text}</div>
      </div>
    `).join('');
    document.getElementById('reviewsList').innerHTML = reviewsHTML;

    const overlay = document.getElementById('modalOverlay');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    document.getElementById('modalBtn').addEventListener('click', () => {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
});

// Close modal on X button
document.getElementById('modalClose').addEventListener('click', () => {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
});

// Close modal on clicking outside
document.getElementById('modalOverlay').addEventListener('click', (e) => {
  if (e.target === document.getElementById('modalOverlay')) {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ----- Set minimum date to today -----
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.min = today;