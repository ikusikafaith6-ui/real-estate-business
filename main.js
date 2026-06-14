/* ============================================================
   HouseConnect NG — Global JavaScript
   ============================================================ */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");
    });
}

/* ─── PROPERTIES DATA ───────────────────────────────────── */
const PROPERTIES = [
  {
    id: 1, name: "Cedarwood Heights Duplex", type: "duplex",
    status: "sale", price: 68000000, priceLabel: "₦68,000,000",
    location: "Lekki Phase 1, Lagos", beds: 4, baths: 3, area: 280,
    desc: "A stunning 4-bedroom duplex nestled in the heart of Lekki Phase 1. Finished with imported Italian tiles, oak staircases, and a landscaped garden. Features a well-equipped modern kitchen, a spacious living room, boys' quarters, and a 2-car garage. Gated estate with 24/7 security and steady water supply.",
    amenities: ["Swimming Pool", "24/7 Security", "Boys' Quarters", "2-Car Garage", "Landscaped Garden", "Backup Generator", "DSTV Connections", "Water Treatment"],
    images: [
  "images/duplex1.jpg",
  "images/duplex1.jpg",
  "images/duplex1.jpg",
  "images/duplex1.jpg"
],
    imgLabels: ["Front View", "Living Room", "Master Bedroom", "Backyard"],
    mapSrc: "https://maps.google.com/maps?q=Lekki+Phase+1+Lagos&output=embed",
    agent: "Mrs. Funke Adeyemi",
    featured: true
  },
  {
    id: 2, name: "Palmwood Estate Mansion", type: "mansion",
    status: "sale", price: 480000000, priceLabel: "₦480,000,000",
    location: "Banana Island, Lagos", beds: 7, baths: 6, area: 1200,
    desc: "An architectural masterpiece on Banana Island, Lagos' most exclusive address. Features 7 en-suite bedrooms, a 25m swimming pool, home cinema, 6-car garage, staff quarters, and a private garden with koi pond. Smart home technology throughout. Commanding lagoon views from upper floors.",
    amenities: ["25m Swimming Pool", "Home Cinema", "6-Car Garage", "Smart Home", "Koi Pond Garden", "Staff Quarters", "Gym Room", "Panic Room"],
    images: ["images/mansionB.jpg", "", "", ""],
    imgLabels: ["Grand Facade", "Pool & Garden", "Grand Foyer", "Master Suite"],
    mapSrc: "https://maps.google.com/maps?q=Banana+Island+Lagos&output=embed",
    agent: "Mr. Emeka Obi",
    featured: true
  },
  {
    id: 3, name: "Amber Row Terrace", type: "terrace",
    status: "rent", price: 3500000, priceLabel: "₦3,500,000/yr",
    location: "Victoria Island, Lagos", beds: 3, baths: 2, area: 190,
    desc: "A contemporary 3-bedroom terrace home in Victoria Island's most coveted new development. Clean lines, open-plan kitchen-dining, private courtyard, and 24/7 security. Walking distance to major banks, restaurants, and the beach. Ideal for professionals and young families.",
    amenities: ["Private Courtyard", "24/7 Security", "CCTV", "Backup Generator", "Water Treatment", "Intercom System", "Close to Beach", "Tiled Compound"],
    images: ["images/terrace.jpg", "", "", ""],
    imgLabels: ["Street View", "Open Kitchen", "Courtyard", "Master Bedroom"],
    mapSrc: "https://maps.google.com/maps?q=Victoria+Island+Lagos&output=embed",
    agent: "Miss Kemi Nwosu",
    featured: false
  },
  {
    id: 4, name: "Greenleaf Bungalow", type: "bungalow",
    status: "sale", price: 28000000, priceLabel: "₦28,000,000",
    location: "Ajah, Lagos", beds: 3, baths: 2, area: 155,
    desc: "A charming 3-bedroom bungalow in a serene gated estate in Ajah. Spacious rooms, wide veranda, large rear garden, and natural ventilation throughout. Excellent for families wanting a quiet environment outside central Lagos. Close to the Abraham Adesanya roundabout and major shopping centres.",
    amenities: ["Wide Veranda", "Large Garden", "Gated Estate", "Tiled Floors", "Fitted Kitchen", "Backup Generator", "Borehole Water", "Car Park"],
    images: ["images/bungalow.jpg", "", "", ""],
    imgLabels: ["Front View", "Living Room", "Garden", "Kitchen"],
    mapSrc: "https://maps.google.com/maps?q=Ajah+Lagos&output=embed",
    agent: "Mr. Tunde Ibidapo",
    featured: false
  },
  {
    id: 5, name: "Sunrise 2-Bedroom Flat", type: "flat",
    status: "rent", price: 1200000, priceLabel: "₦1,200,000/yr",
    location: "Ikeja GRA, Lagos", beds: 2, baths: 2, area: 100,
    desc: "A well-finished 2-bedroom flat in the prestigious Ikeja GRA. All rooms are en-suite with quality fittings. Features an open-plan living and dining area, fitted kitchen with cabinets, and a secure parking space within a managed block.",
    amenities: ["En-Suite Rooms", "Fitted Kitchen", "Parking Space", "24/7 Security", "Backup Generator", "Water Heater", "CCTV", "Tiled Throughout"],
    images: ["images/rent.jpg", "", "", ""],
    imgLabels: ["Block View", "Living Room", "Master Bedroom", "Kitchen"],
    mapSrc: "https://maps.google.com/maps?q=Ikeja+GRA+Lagos&output=embed",
    agent: "Mrs. Funke Adeyemi",
    featured: false
  },
  {
    id: 6, name: "The Royal Crest Mansion", type: "mansion",
    status: "sale", price: 500000000, priceLabel: "₦500,000,000",
    location: "Old Ikoyi, Lagos", beds: 9, baths: 7, area: 1800,
    desc: "The pinnacle of luxury living in Old Ikoyi. This grand 9-bedroom property sits on over 1,800m² with mature trees, a private chapel, and a fully equipped events pavilion. Recently refurbished to international standards with German kitchen fittings and Italian marble floors.",
    amenities: ["Private Chapel", "Events Pavilion", "9 En-Suite Rooms", "German Kitchen", "Italian Marble", "Smart Home", "Solar Backup", "Staff Quarters × 4"],
    images: ["images/ROYAL1.jpg", "", "", ""],
    imgLabels: ["Aerial View", "Front Gate", "Pool Area", "Chapel"],
    mapSrc: "https://maps.google.com/maps?q=Old+Ikoyi+Lagos&output=embed",
    agent: "Mr. Emeka Obi",
    featured: true
  },
  {
    id: 7, name: "Stonegate Duplex", type: "duplex",
    status: "new", price: 95000000, priceLabel: "₦95,000,000",
    location: "Ikoyi, Lagos", beds: 5, baths: 4, area: 320,
    desc: "Brand new 5-bedroom duplex in the quiet residential stretch of Ikoyi. Fully detached with a private gate, generous compound space, fitted wardrobes in all rooms, and a modern open-plan kitchen-dining-living area. Ready for immediate occupation.",
    amenities: ["Fully Detached", "Fitted Wardrobes", "Open Plan Living", "Private Gate", "2-Car Garage", "BQ", "Backup Generator", "Water Treatment"],
    images: ["images/duplex2.jpg", "", "", ""],
    imgLabels: ["Front View", "Living Area", "Master Suite", "Compound"],
    mapSrc: "https://maps.google.com/maps?q=Ikoyi+Lagos&output=embed",
    agent: "Miss Kemi Nwosu",
    featured: false
  },
  {
    id: 8, name: "Hopeville Self-Contain", type: "self-contain",
    status: "rent", price: 400000, priceLabel: "₦400,000/yr",
    location: "Ile-oluji, Ondo", beds: 1, baths: 1, area: 45,
    desc: "Clean, well-maintained self-contained apartment with private kitchen and bathroom. Reliable water supply, pre-paid electricity meter, and a small personal compound space. Great for working-class individuals or young professionals.",
    amenities: ["Private Kitchen", "Pre-paid Meter", "Personal Compound", "Tiled Floors", "Security Door", "Water Storage Tank", "DSTV Point", "Close to Bus Stop"],
    images: ["images/selfcon.jpg", "", "", ""],
    imgLabels: ["Entrance", "Room Interior", "Kitchen", "Bathroom"],
    mapSrc: "https://maps.google.com/maps?q=Ile-oluji+Ondo&output=embed",
    agent: "Mr. Tunde Ibidapo",
    featured: false
  },
  {
    id: 9, name: "Campus Lodge Hostel", type: "hostel",
    status: "rent", price: 150000, priceLabel: "₦150,000/yr",
    location: "okitipupa, ondo (Near oaustech)", beds: 1, baths: 1, area: 18,
    desc: "Purpose-built student hostel within walking distance of the University of Lagos. Single-occupancy rooms with reading desks, wardrobes, and shared modern bathroom facilities per floor. 24/7 security, Wi-Fi, steady electricity, and a common kitchen area. Caretaker on-site.",
    amenities: ["Wi-Fi Included", "24/7 Security", "Common Kitchen", "Reading Desk", "Wardrobe", "Study Lounge", "Laundry Area", "CCTV"],
    images: ["images/hostel1.jpg", "", "", ""],
    imgLabels: ["Building Front", "Room Interior", "Study Lounge", "Bathroom"],
    mapSrc: "https://maps.google.com/maps?q=okitipupa+ondo+oaustech&output=embed",
    agent: "Mrs. Funke Adeyemi",
    featured: false
  },
  {
    id: 10, name: "Tranquil Room & Parlour", type: "room-parlour",
    status: "rent", price: 280000, priceLabel: "₦280,000/yr",
    location: "okitipupa, Ondo", beds: 1, baths: 1, area: 30,
    desc: "Decent room and parlour apartment in a well-maintained compound in Surulere. Pre-paid electricity meter, a private bathroom and toilet, a personal kitchen space, and compound car parking. Very close to National Stadium and NITEL junction.",
    amenities: ["Pre-paid Meter", "Private Bathroom", "Personal Kitchen", "Car Park", "Tiled Floors", "Painted Walls", "Security Gate", "Water Tank"],
    images: ["images/hostel2.jpg", "", "", ""],
    imgLabels: ["Compound View", "Parlour", "Room", "Kitchen Area"],
    mapSrc: "https://maps.google.com/maps?q=okitipupa+ondo&output=embed",
    agent: "Mr. Tunde Ibidapo",
    featured: false
  },
  {
    id: 11, name: "Harbour View Terrace", type: "terrace",
    status: "sold", price: 55000000, priceLabel: "₦55,000,000",
    location: "toll-gate, Lagos", beds: 4, baths: 3, area: 240,
    desc: "A beautiful 4-bedroom terrace house with partial harbour views. Tastefully finished with quality materials, open-plan living spaces, and a fitted kitchen. Property was recently sold — contact us to explore similar available listings.",
    amenities: ["Harbour Views", "Fitted Kitchen", "Open Plan Living", "24/7 Security", "BQ", "Backup Generator", "Water Treatment", "2-Car Garage"],
    images: ["images/terrace2.jpg", "", "", ""],
    imgLabels: ["Front View", "Living Room", "View from Balcony", "Kitchen"],
    mapSrc: "https://maps.google.com/maps?q=toll-gate+Lagos&output=embed",
    agent: "Miss Kemi Nwosu",
    featured: false
  },
  {
    id: 12, name: "Abuja 4-Bed Duplex", type: "duplex",
    status: "sale", price: 60000000, priceLabel: "₦60,000,000",
    location: "Jabi, Abuja", beds: 4, baths: 4, area: 300,
    desc: "Newly built 4-bedroom fully detached duplex in the fast-developing Jabi District of Abuja. Boab stone perimeter wall, private swimming pool, solar power system, and a spacious BQ for staff. Close to Jabi Lake and the Abuja Shopping Mall.",
    amenities: ["Private Pool", "Solar System", "BQ", "Stone Perimeter Wall", "Fitted Kitchen", "Smart Home", "4-Car Garage", "Serene Neighbourhood"],
    images: ["images/mansion.webp", "", "", ""],
    imgLabels: ["Front View", "Pool Area", "Living Room", "Master Bedroom"],
    mapSrc: "https://maps.google.com/maps?q=Jabi+Abuja&output=embed",
    agent: "Mr. Emeka Obi",
    featured: true
  }
];

/* ─── FAVOURITES ────────────────────────────────────────── */
function getFavs() { return JSON.parse(localStorage.getItem('hcng_favs') || '[]'); }
function saveFavs(arr) { localStorage.setItem('hcng_favs', JSON.stringify(arr)); updateFavCount(); }
function isFav(id) { return getFavs().includes(id); }
function toggleFav(id) {
  let favs = getFavs();
  if (favs.includes(id)) { favs = favs.filter(f => f !== id); showToast('Removed from saved properties'); }
  else { favs.push(id); showToast('Property saved!'); }
  saveFavs(favs);
  return favs.includes(id);
}
function updateFavCount() {
  const count = getFavs().length;
  document.querySelectorAll('.fav-count').forEach(el => {
    el.textContent = count;
    el.classList.toggle('visible', count > 0);
  });
}

/* ─── TOAST ─────────────────────────────────────────────── */
function showToast(msg) {
  let t = document.getElementById('toast');
  if (!t) return;
  t.querySelector('span').textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ─── NAVIGATION ────────────────────────────────────────── */
function initNav() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', scrollY > 40);
  });

  hamburger?.addEventListener('click', () => {
    mobileNav?.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === currentPage || (currentPage === '' && a.getAttribute('href') === 'index.html')) {
      a.classList.add('active');
    }
  });

  updateFavCount();
}

/* ─── SCROLL FADE OBSERVER ──────────────────────────────── */
function initFadeIn() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
}

/* ─── ENQUIRY MODAL ─────────────────────────────────────── */
function openEnquiry(propName) {
  const overlay = document.getElementById('enquiryOverlay');
  const pnField = document.getElementById('enq-prop-name');
  if (pnField) pnField.value = propName || '';
  overlay?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeEnquiry(e) {
  if (e && e.target !== document.getElementById('enquiryOverlay')) return;
  document.getElementById('enquiryOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── ENQUIRY FORM SUBMIT via Formspree ─────────────────── */
async function submitEnquiry(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('.enq-submit');
  const orig = btn.textContent;
  btn.textContent = 'Sending…'; btn.disabled = true;

  const data = new FormData(form);

  try {
    const res = await fetch('https://formspree.io/f/xgvenwga', {
      method: 'POST', body: data, headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      btn.textContent = '✓ Sent! We\'ll be in touch.';
      btn.style.background = '#2E7D52';
      form.reset();
      setTimeout(() => {
        closeEnquiry({ target: document.getElementById('enquiryOverlay') });
        btn.textContent = orig; btn.disabled = false; btn.style.background = '';
      }, 2600);
    } else {
      throw new Error('Failed');
    }
  } catch {
    btn.textContent = 'Failed — try WhatsApp below'; btn.disabled = false;
  }
}

/* ─── PROPERTY CARD BUILDER ─────────────────────────────── */
function statusBadge(s) {
  const map = { sale: ['badge-sale','For Sale'], rent: ['badge-rent','For Rent'], sold: ['badge-sold','Sold'], new: ['badge-new','New Listing'] };
  const [cls, label] = map[s] || ['badge-listing','Listed'];
  return `<span class="badge ${cls}">${label}</span>`;
}

function propCardHTML(p, linkToDetail = true) {
  const fav = isFav(p.id);
  const typeLabels = { duplex:'Duplex', bungalow:'Bungalow', flat:'Flat', terrace:'Terrace', 'self-contain':'Self-Contain', 'room-parlour':'Room & Parlour', hostel:'Student Hostel', mansion:'Mansion' };
  const href = linkToDetail ? `property.html?id=${p.id}` : '#';
  return `
<div class="prop-card fade-in" data-type="${p.type}" data-status="${p.status}" data-price="${p.price}" data-id="${p.id}">
  <div class="prop-card-img" onclick="location.href='${href}'">
    ${p.images[0] ? `<img src="${p.images[0]}" alt="${p.name}" loading="lazy">` : `<div class="prop-img-placeholder">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
      <span>Add property image</span>
    </div>`}
    <div class="prop-badges">${statusBadge(p.status)}${p.featured ? '<span class="badge badge-listing">Featured</span>' : ''}</div>
    <button class="prop-fav ${fav ? 'saved' : ''}" onclick="handleFavClick(event,${p.id},this)" aria-label="Save property">${fav ? '♥' : '♡'}</button>
  </div>
  <div class="prop-card-body">
    <div class="prop-type-label">${typeLabels[p.type] || p.type}</div>
    <div class="prop-name" onclick="location.href='${href}'">${p.name}</div>
    <div class="prop-loc"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>${p.location}</div>
    <div class="prop-specs">
      <div class="prop-spec"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>${p.beds} Beds</div>
      <div class="prop-spec"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h16v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6zM6 12V5a2 2 0 012-2h8a2 2 0 012 2v7"/></svg>${p.baths} Baths</div>
      <div class="prop-spec"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>${p.area}m²</div>
    </div>
    <div class="prop-price-row">
      <div class="prop-price">${p.priceLabel}<small>${p.status === 'rent' ? 'Annual rent' : 'Asking price'}</small></div>
      <button class="btn btn-sm btn-primary" onclick="openEnquiry('${p.name.replace(/'/g,"\\'")}')">Enquire</button>
    </div>
  </div>
</div>`;
}

function handleFavClick(e, id, btn) {
  e.stopPropagation();
  const saved = toggleFav(id);
  btn.classList.toggle('saved', saved);
  btn.textContent = saved ? '♥' : '♡';
}

/* ─── ENQUIRY MODAL SYSTEM ────────────────────────────────── */

function injectEnquiryModal() {
  const html = `
<div class="modal-overlay" id="enquiryOverlay" onclick="closeEnquiry(event)">
  <div class="modal">
    <div class="modal-header">
      <div class="modal-title">Make an Enquiry</div>
      <button class="modal-close" onclick="closeEnquiry(event)">✕</button>
    </div>

    <p style="font-size:.85rem;color:var(--stone-lt);margin-bottom:1.3rem">
      Fill in your details and we'll get back to you within 24 hours.
    </p>

    <form id="enquiryForm" onsubmit="submitEnquiry(event)">
      <input type="hidden" name="_subject" value="New Property Enquiry — HouseConnect NG">
      <input type="hidden" name="_replyto" value="ikusikafaith6@gmail.com">

      <div class="form-row2">
        <div class="form-group">
          <label>Full Name *</label>
          <input name="name" type="text" placeholder="Oluwaseun Adeyemi" required>
        </div>

        <div class="form-group">
          <label>Phone Number *</label>
          <input name="phone" type="tel" placeholder="0801 234 5678" required>
        </div>
      </div>

      <div class="form-group">
        <label>Email Address *</label>
        <input name="email" type="email" placeholder="you@example.com" required>
      </div>

      <div class="form-group">
        <label>Property of Interest</label>
        <input name="property" id="enq-prop-name" type="text" readonly>
      </div>

      <div class="form-group">
        <label>I am interested in</label>
        <select name="intent">
          <option value="">Select one...</option>
          <option>Buying this property</option>
          <option>Renting this property</option>
          <option>Scheduling a viewing</option>
          <option>Getting more details</option>
          <option>Something else</option>
        </select>
      </div>

      <div class="form-group">
        <label>Your Message</label>
        <textarea name="message" placeholder="Tell us anything else..."></textarea>
      </div>

      <button type="submit" class="btn btn-primary enq-submit">
        Send Enquiry →
      </button>

      <p style="text-align:center;font-size:.75rem;color:var(--stone-lt);margin-top:.85rem">
        Or reach us instantly on
        <a href="https://wa.me/2347030311249" target="_blank" style="color:var(--orange);font-weight:600">
          WhatsApp
        </a>
      </p>
    </form>
  </div>
</div>
`;

  document.body.insertAdjacentHTML('beforeend', html);
}

/* ─── OPEN MODAL ─── */
function openEnquiry(propertyName) {
  document.getElementById("enq-prop-name").value = propertyName || "";
  document.getElementById("enquiryOverlay").style.display = "flex";
}

/* ─── CLOSE MODAL ─── */
function closeEnquiry(e) {
  if (!e || e.target.id === "enquiryOverlay") {
    document.getElementById("enquiryOverlay").style.display = "none";
  }
}

/* ─── SUBMIT ENQUIRY (FORMSPREE) ─── */
async function submitEnquiry(e) {
  e.preventDefault();

  const form = e.target;
  const data = new FormData(form);

  try {
    const res = await fetch("https://formspree.io/f/xkoapwzg", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    });

    if (res.ok) {
      alert("Enquiry sent successfully!");
      document.getElementById("enquiryOverlay").style.display = "none";
      form.reset();
    } else {
      alert("Failed to send enquiry. Try again.");
    }

  } catch (err) {
    alert("Network error. Try again.");
  }
}

/* ─── LOAD MODAL INTO PAGE ─── */
injectEnquiryModal();
  

/* ─── NAVBAR HTML ───────────────────────────────────────── */
function injectNav() {
  const navHTML = `
<nav id="navbar">
  <a class="nav-logo" href="index.html"><span>House</span>Connect <span>NG</span></a>
  <ul class="nav-links">
    <li><a href="index.html">Home</a></li>
    <li><a href="properties.html">Properties</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="contact.html">Contact</a></li>
    <li><a href="saved.html">
      <button class="nav-fav-btn" style="display:flex;align-items:center;gap:.35rem;background:none;border:none;cursor:pointer;font-size:.875rem;font-weight:500;color:var(--stone);font-family:Inter,sans-serif">
        <span>♡</span> Saved <span class="fav-count">0</span>
      </button>
    </a></li>
  </ul>
  <div class="nav-actions">
    <a href="contact.html" class="btn btn-primary btn-sm" style="display:inline-flex">Book Viewing</a>
  </div>
  <button class="hamburger" id="hamburger" aria-label="Toggle menu">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="mobile-nav" id="mobileNav">
  <a href="index.html">Home</a>
  <a href="properties.html">Properties</a>
  <a href="about.html">About Us</a>
  <a href="contact.html">Contact</a>
  <a href="saved.html">♡ Saved Properties</a>
  <a href="contact.html" class="btn btn-primary btn-sm" style="display:inline-block;text-align:center;margin-top:.5rem">Book a Viewing</a>
</div>`;
  document.body.insertAdjacentHTML('afterbegin', navHTML);
}

/* ─── FOOTER HTML ───────────────────────────────────────── */
function injectFooter() {
  const footHTML = `
<footer id="footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <a class="nav-logo" href="index.html" style="color:#fff"><span style="color:var(--orange)">House</span>Connect <span style="color:var(--orange)">NG</span></a>
      <p>Nigeria's trusted real estate platform. Connecting buyers, renters, and landlords across the country since 2020.</p>
      <div class="footer-social">
        <a class="social-btn" href="https://wa.me/2347030311249" target="_blank" title="WhatsApp">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.555 4.124 1.527 5.856L0 24l6.293-1.503A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.015-1.371l-.36-.214-3.733.891.942-3.638-.234-.374A9.77 9.77 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
        </a>
        <a class="social-btn" href="https://www.instagram.com/faithsilver733?igsh=MWk5ZWNjaHdlOTByMA==" target="_blank" title="Instagram">IG</a>
        <a class="social-btn" href="https://www.facebook.com/profile.php?id=100090586881337" target="_blank" title="Facebook">FB</a>
        <a class="social-btn" href="https://x.com/silbarry1" target="_blank" title="Twitter/X">𝕏</a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Properties</h4>
      <ul>
        <li><a href="properties.html?type=duplex">Duplexes</a></li>
        <li><a href="properties.html?type=mansion">Mansions</a></li>
        <li><a href="properties.html?type=bungalow">Bungalows</a></li>
        <li><a href="properties.html?type=flat">Flats</a></li>
        <li><a href="properties.html?type=self-contain">Self-Contain</a></li>
        <li><a href="properties.html?type=hostel">Student Hostels</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="about.html">About Us</a></li>
        <li><a href="properties.html">Browse Properties</a></li>
        <li><a href="contact.html">Contact Us</a></li>
        <li><a href="saved.html">Saved Properties</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contact</h4>
      <div class="footer-contact-item">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.53 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.44 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.91 8.1a16 16 0 006 6l.61-.61a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 15.92z"/></svg>
        <span><a href="tel:07030311249" style="color:rgba(255,255,255,.6)">07030311249</a></span>
      </div>
      <div class="footer-contact-item">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
        <span><a href="mailto:ikusikafaith6@gmail.com" style="color:rgba(255,255,255,.6)">ikusikafaith6@gmail.com</a></span>
      </div>
      <div class="footer-contact-item">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>Ondo, Lagos & Abuja, Nigeria</span>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2026 HouseConnect NG. All rights reserved.</p>
    <p>Designed & built with care for Nigeria 🇳🇬</p>
  </div>
</footer>
<a class="wa-fab" href="https://wa.me/2347030311249?text=Hello!%20I%20found%20you%20on%20HouseConnect%20NG%20and%20I'm%20interested%20in%20a%20property." target="_blank" title="Chat on WhatsApp" aria-label="WhatsApp">
  <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.555 4.124 1.527 5.856L0 24l6.293-1.503A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.015-1.371l-.36-.214-3.733.891.942-3.638-.234-.374A9.77 9.77 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
</a>
<div id="toast"><div class="toast-dot"></div><span></span></div>`;
  document.body.insertAdjacentHTML('beforeend', footHTML);
}

/* ─── INIT ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  injectNav();
  injectFooter();
  injectEnquiryModal();
  initNav();
  initFadeIn();
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
      document.body.style.overflow = '';
    }
  });
});