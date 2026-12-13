// Centralized Product Catalog (SV Modern Rice Mill)
const products = [
    {
        id: 1,
        name: 'Meenakshi Special — No.1 Rajabogam',
        code: 'SVM-MS25',
        category: 'Rajabogam',
        price: 'Wholesale / Retail Quote',
        unitNote: '25 kg Pack',
        weightKg: 25,
        weight: '25 kg',
        fssai: '12418024000750',
        highlights: ['Computer Sortex Cleaned', 'Black & Brown Grains Removed', 'Extra Long Grain'],
        description: 'Signature No.1 Rajabogam rice from SV Modern Rice Mill, Pudupet Road, Chengam. Computer-sorted to remove black and brown grains for consistent taste and aroma.',
        image: './images/products/meenakshi-special-bag.jpg',
        featured: true
    },
    {
        id: 2,
        name: 'Gold Winner — No.1 Rajabogam',
        code: 'SVM-GW25',
        category: 'Rajabogam',
        price: '₹1,800',
        unitNote: '₹72.00 / kg • 25 kg',
        weightKg: 25,
        weight: '25 kg',
        fssai: '12421024000558',
        highlights: ['Easy to Prepare Rice', 'Stone, Broken & Black Rice Removed', 'Sortex Quality Assurance'],
        description: 'Easy-to-prepare No.1 Rajabogam variety. Stone, broken, and black rice removed through multi-stage Sortex cleaning for fluffy, non-sticky everyday meals.',
        image: './images/products/gold-winner-bag.jpg',
        featured: true
    },
    {
        id: 3,
        name: 'Meenakshi Brand — Classic Express',
        code: 'SVM-MB25',
        category: 'Rajabogam',
        price: 'Wholesale / Retail Quote',
        unitNote: '25 kg Pack',
        weightKg: 25,
        weight: '25 kg',
        fssai: '12418024000750',
        highlights: ['Original Meenakshi Special', '100% Natural & Extra Long', 'Traditional Taste'],
        description: 'Original Meenakshi Special Classic Express No.1 Rajabogam — 100% natural, extra-long grains with authentic traditional taste, computer-sorted for purity.',
        image: './images/products/meenakshi-brand-bag.jpg',
        featured: true
    },
    {
        id: 4,
        name: 'Chittukuruvi — No.1 Rajabogam',
        code: 'SVM-CK26',
        category: 'Rajabogam',
        price: '₹1,560',
        unitNote: '₹60.00 / kg • 26 kg',
        weightKg: 26,
        weight: '26 kg',
        fssai: '12421024000558',
        highlights: ['Meenakshi Special Brand', '100% Natural Family Pack', 'Sortex Cleaned'],
        description: "Meenakshi Special's Chittukuruvi Brand Rice in a 26 kg family & wholesale pack. Computer-sorted No.1 Rajabogam with zero black or brown grains.",
        image: './images/products/chittukuruvi-bag.jpg',
        featured: true
    },
    {
        id: 5,
        name: 'Lalitha Brand — No.1 Premium Rice',
        code: 'SVM-LB25',
        category: 'Premium / Thidam',
        price: 'Wholesale / Retail Quote',
        unitNote: '25 kg Pack',
        weightKg: 25,
        weight: '25 kg',
        fssai: 'Sortex Certified',
        highlights: ['No.1 Thidam Arisi (Kalambur)', 'Stone, Broken & Black Rice Removed', 'Sortex Cleaned'],
        description: 'Lalitha Brand No.1 Premium Rice (Thidam Arisi), Sortex cleaned to remove stones, broken grains, and black rice for rich traditional meals.',
        image: './images/products/lalitha-bag.jpg',
        featured: true
    },
    {
        id: 6,
        name: 'Premium Basmati Rice',
        code: 'SVM-B01',
        category: 'Specialty',
        price: '₹120',
        unitNote: 'per 1 kg',
        weightKg: 1,
        weight: '1 kg',
        fssai: '12418024000750',
        highlights: ['Aged Aromatic Grains', '100% Sortex Clean', 'Ideal for Biryani & Pulao'],
        description: 'Long-grain aged Basmati rice processed at SV Modern Mill for festive biryanis and restaurant-grade cooking.',
        image: './images/hero-rice.jpg',
        featured: false
    },
    {
        id: 7,
        name: 'Healthy Brown Rice',
        code: 'SVM-BR1',
        category: 'Specialty',
        price: '₹95',
        unitNote: 'per 1 kg',
        weightKg: 1,
        weight: '1 kg',
        fssai: '12418024000750',
        highlights: ['High Fiber Bran Retained', 'Unpolished Whole Grain', 'Farm-Fresh Sourcing'],
        description: 'Nutrient-rich unpolished brown rice retaining natural bran and fiber, cleaned with optical precision.',
        image: './images/hero-rice.jpg',
        featured: false
    }
];

const whatsappNumber = '919443264420';

function createProductCardHTML(prod) {
    return `
        <article class="product-card animate-on-scroll sda-card">
            <div class="product-img-wrap" data-inspect-id="${prod.id}" role="button" tabindex="0" aria-label="Inspect ${prod.name} bag">
                <img src="${prod.image}" alt="${prod.name} (${prod.weight})" class="product-img" loading="lazy">
                <span class="product-bag-badge">${prod.weight}</span>
                <span class="product-sortex-tag">Sortex Cleaned</span>
            </div>
            <div class="product-category">${prod.category}</div>
            <h3 class="product-title">${prod.name}</h3>
            <div class="product-code">Code: ${prod.code} • ${prod.weight} Pack</div>
            <p class="product-features">${prod.highlights.join(' • ')}</p>
            <div class="product-actions">
                <button type="button" class="btn btn-inspect" data-inspect-id="${prod.id}">🔍 Inspect Bag</button>
                <button type="button" class="btn btn-whatsapp" onclick="enquireWhatsApp('${prod.code}', '${prod.name.replace(/'/g, "\\'")}')">💬 Enquire</button>
            </div>
        </article>
    `;
}

function renderProducts(filterCategory = 'All', searchTerm = '') {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    const query = searchTerm.trim().toLowerCase();
    const filtered = products.filter((p) => {
        const matchesCat = filterCategory === 'All' || p.category === filterCategory;
        const matchesQuery =
            !query ||
            p.name.toLowerCase().includes(query) ||
            p.code.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.highlights.some((h) => h.toLowerCase().includes(query));
        return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 40px 0;">No rice varieties matched "${searchTerm}". Try another brand or clear the filter.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(createProductCardHTML).join('');
    bindInspectTriggers(grid);
    initScrollAnimations();
}

function renderFeaturedBags() {
    const grid = document.getElementById('featured-bags-grid');
    if (!grid) return;
    const featured = products.filter((p) => p.featured);
    grid.innerHTML = featured.map(createProductCardHTML).join('');
    bindInspectTriggers(grid);
    initScrollAnimations();
}

function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('product-search');
    if (filterBtns.length === 0 && !searchInput) return;

    let activeCategory = 'All';
    let currentSearch = '';

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            activeCategory = e.currentTarget.dataset.filter || 'All';
            renderProducts(activeCategory, currentSearch);
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value;
            renderProducts(activeCategory, currentSearch);
        });
    }
}

function enquireWhatsApp(code, name, extra = '') {
    const suffix = extra ? ` ${extra}` : '';
    const message = encodeURIComponent(`Hi SV Modern Rice Mill, I would like to enquire about ${name} (Code: ${code}).${suffix} Please share availability and pricing.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank', 'noopener');
}

// ==========================================================================
// Native <dialog> Bag Inspector Modal (with Light-Dismiss Fallback)
// ==========================================================================
function ensureBagModal() {
    let dialog = document.getElementById('bag-inspector-dialog');
    if (dialog) return dialog;

    dialog = document.createElement('dialog');
    dialog.id = 'bag-inspector-dialog';
    dialog.className = 'bag-modal';
    dialog.setAttribute('closedby', 'any');
    dialog.setAttribute('aria-labelledby', 'modal-bag-title');
    dialog.innerHTML = `
        <button type="button" class="modal-close-btn" id="modal-close-btn" aria-label="Close bag inspector">&times;</button>
        <div class="modal-body" id="modal-bag-body"></div>
    `;
    document.body.appendChild(dialog);

    dialog.querySelector('#modal-close-btn').addEventListener('click', () => dialog.close());

    // Fallback for browsers without <dialog closedby="any">
    if (!('closedBy' in HTMLDialogElement.prototype)) {
        const outside = (e) => {
            const r = dialog.getBoundingClientRect();
            return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
        dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) dialog.close(); });
    }

    return dialog;
}

function openBagInspector(productId) {
    const prod = products.find((p) => p.id === Number(productId));
    if (!prod) return;

    const dialog = ensureBagModal();
    const body = dialog.querySelector('#modal-bag-body');
    body.innerHTML = `
        <div class="modal-img-box">
            <img src="${prod.image}" alt="${prod.name} bag design">
        </div>
        <div>
            <div class="product-category">${prod.category}</div>
            <h1 id="modal-bag-title" style="font-size: 24px; margin: 6px 0 8px;">${prod.name}</h1>
            <p style="font-size: 14px; color: var(--text-muted); margin-bottom: 12px;">${prod.description}</p>
            <ul class="modal-specs">
                <li><strong>Product Code:</strong> ${prod.code}</li>
                <li><strong>Pack Size:</strong> ${prod.weight}</li>
                <li><strong>FSSAI License:</strong> ${prod.fssai}</li>
                <li><strong>Quality Process:</strong> ${prod.highlights.join(' • ')}</li>
            </ul>
            <button type="button" class="btn btn-whatsapp" onclick="enquireWhatsApp('${prod.code}', '${prod.name.replace(/'/g, "\\'")}')">💬 Order / Enquire on WhatsApp</button>
        </div>
    `;
    dialog.showModal();
}

function bindInspectTriggers(scope = document) {
    scope.querySelectorAll('[data-inspect-id]').forEach((el) => {
        el.addEventListener('click', () => openBagInspector(el.dataset.inspectId));
        if (el.getAttribute('role') === 'button') {
            el.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openBagInspector(el.dataset.inspectId);
                }
            });
        }
    });
}

// ==========================================================================
// Wholesale Bulk Bag & Tonnage Calculator (Products Page)
// ==========================================================================
function initBulkCalculator() {
    const brandSelect = document.getElementById('bulk-brand');
    const bagRange = document.getElementById('bulk-bags');
    const bagCountLabel = document.getElementById('bulk-bag-count');
    const totalKgEl = document.getElementById('bulk-total-kg');
    const totalTonsEl = document.getElementById('bulk-total-tons');
    const vehicleEl = document.getElementById('bulk-vehicle');
    const quoteBtn = document.getElementById('bulk-quote-btn');
    if (!brandSelect || !bagRange) return;

    const baggedProducts = products.filter((p) => p.weightKg >= 25);
    brandSelect.innerHTML = baggedProducts
        .map((p) => `<option value="${p.id}">${p.name} (${p.weight})</option>`)
        .join('');

    function updateCalc() {
        const selected = baggedProducts.find((p) => p.id === Number(brandSelect.value)) || baggedProducts[0];
        const bags = Number(bagRange.value) || 20;
        const totalKg = bags * selected.weightKg;
        const tons = (totalKg / 1000).toFixed(2);

        bagCountLabel.textContent = `${bags} bags`;
        totalKgEl.textContent = `${totalKg.toLocaleString('en-IN')} kg`;
        totalTonsEl.textContent = `${tons} MT`;

        if (totalKg <= 1000) vehicleEl.textContent = 'Mini Tempo (≤ 1T)';
        else if (totalKg <= 3500) vehicleEl.textContent = '407 Pickup (≤ 3.5T)';
        else if (totalKg <= 9000) vehicleEl.textContent = '6-Wheeler Lorry';
        else vehicleEl.textContent = '10-Wheeler Heavy Load';
    }

    brandSelect.addEventListener('change', updateCalc);
    bagRange.addEventListener('input', updateCalc);
    quoteBtn.addEventListener('click', () => {
        const selected = baggedProducts.find((p) => p.id === Number(brandSelect.value)) || baggedProducts[0];
        const bags = Number(bagRange.value) || 20;
        const totalKg = bags * selected.weightKg;
        enquireWhatsApp(selected.code, selected.name, `Bulk requirement: ${bags} bags (${totalKg} kg total).`);
    });

    updateCalc();
}

// ==========================================================================
// Interactive Mill Pipeline (Process Page)
// ==========================================================================
function initMillPipeline() {
    const container = document.getElementById('mill-pipeline');
    if (!container) return;

    const stages = [
        {
            title: '1. Pre-Cleaning & Destoning',
            desc: 'Raw paddy passes through multi-deck vibrating sieves and gravity destoners to strip away dust, chaff, mud clods, and field stones before milling.',
            m1Label: 'Foreign Matter', m1Val: '< 0.05%',
            m2Label: 'Air Aspiration', m2Val: 'Dual-Stage'
        },
        {
            title: '2. Parboiling & Controlled Drying',
            desc: 'Nutrient-lock steam parboiling followed by automated warm-air column dryers ensures uniform kernel hardness and minimal breakage during de-husking.',
            m1Label: 'Target Moisture', m1Val: '13.5%',
            m2Label: 'Steam Temp', m2Val: '105 °C'
        },
        {
            title: '3. Precision Milling & Silky Polishing',
            desc: 'Rubber-roll shellers gently remove the husk, while vertical mist polishers give each Rajabogam and Thidam grain a clean, pearly finish.',
            m1Label: 'Head Rice Yield', m1Val: '94%+',
            m2Label: 'Bran Removal', m2Val: 'Uniform'
        },
        {
            title: '4. Imported Optical Sortex',
            desc: 'High-speed CCD cameras inspect every grain mid-air, using micro-air jets to eject black, chalky, brown, or discolored grains.',
            m1Label: 'Optical Purity', m1Val: '99.98%',
            m2Label: 'Black/Stone', m2Val: '0% Guaranteed'
        },
        {
            title: '5. Untouched Hygienic Packaging',
            desc: 'Automated weighers fill 25 kg & 26 kg woven bags (Meenakshi Special, Gold Winner, Chittukuruvi, Lalitha) with batch & FSSAI stamping.',
            m1Label: 'Pack Weights', m1Val: '25 kg / 26 kg',
            m2Label: 'Human Contact', m2Val: 'Zero Touch'
        }
    ];

    const buttons = container.querySelectorAll('.pipeline-step-btn');
    const titleEl = document.getElementById('pipeline-title');
    const descEl = document.getElementById('pipeline-desc');
    const m1LabelEl = document.getElementById('p-m1-label');
    const m1ValEl = document.getElementById('p-m1-val');
    const m2LabelEl = document.getElementById('p-m2-label');
    const m2ValEl = document.getElementById('p-m2-val');
    const tourBtn = document.getElementById('pipeline-tour-btn');

    let currentIdx = 0;
    let tourTimer = null;

    function selectStage(idx) {
        currentIdx = idx;
        buttons.forEach((b, i) => {
            b.classList.toggle('active', i === idx);
            b.setAttribute('aria-selected', String(i === idx));
        });
        const s = stages[idx];
        titleEl.textContent = s.title;
        descEl.textContent = s.desc;
        m1LabelEl.textContent = s.m1Label;
        m1ValEl.textContent = s.m1Val;
        m2LabelEl.textContent = s.m2Label;
        m2ValEl.textContent = s.m2Val;
    }

    buttons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            if (tourTimer) {
                clearInterval(tourTimer);
                tourTimer = null;
                if (tourBtn) tourBtn.textContent = '▶ Auto-Tour Mill';
            }
            selectStage(idx);
        });
    });

    if (tourBtn) {
        tourBtn.addEventListener('click', () => {
            if (tourTimer) {
                clearInterval(tourTimer);
                tourTimer = null;
                tourBtn.textContent = '▶ Auto-Tour Mill';
            } else {
                tourBtn.textContent = '⏸ Pause Tour';
                tourTimer = setInterval(() => {
                    selectStage((currentIdx + 1) % stages.length);
                }, 2600);
            }
        });
    }

    selectStage(0);
}

// ==========================================================================
// Ambient Grain Particles & Accessible Marquee Toggle
// ==========================================================================
function initGrainParticles() {
    const hero = document.querySelector('.hero');
    if (!hero || hero.querySelector('.grain-particles')) return;

    const layer = document.createElement('div');
    layer.className = 'grain-particles';
    layer.setAttribute('aria-hidden', 'true');

    for (let i = 0; i < 16; i++) {
        const g = document.createElement('span');
        g.className = 'grain-particle';
        g.style.left = `${(i * 6.5 + 3) % 96}%`;
        g.style.top = `${(i * 13 + 8) % 88}%`;
        g.style.setProperty('--dur', `${8 + (i % 6) * 2}s`);
        g.style.setProperty('--delay', `${-(i % 5)}s`);
        g.style.setProperty('--rot', `${(i * 23) % 180}deg`);
        g.style.setProperty('--dx', `${(i % 2 === 0 ? 1 : -1) * (15 + (i % 4) * 8)}px`);
        g.style.setProperty('--dy', `${20 + (i % 5) * 10}px`);
        layer.appendChild(g);
    }

    hero.prepend(layer);
}

// Scroll Animations (Intersection Observer fallback)
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll:not(.visible)').forEach((el) => {
        observer.observe(el);
    });
}

// Number Counters
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                let count = 0;
                const updateCount = () => {
                    const increment = target / 40;
                    if (count < target) {
                        count += increment;
                        entry.target.innerText = Math.ceil(count);
                        setTimeout(updateCount, 30);
                    } else {
                        entry.target.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach((counter) => observer.observe(counter));
}

// Responsive Navigation Handling
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');

    if (!menuToggle || !navLinks) return;

    function toggleNav() {
        const isOpen = navLinks.classList.contains('is-open');
        navLinks.classList.toggle('is-open', !isOpen);
        menuToggle.classList.toggle('is-active', !isOpen);
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
    }

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleNav();
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            if (window.innerWidth < 860) {
                navLinks.classList.remove('is-open');
                menuToggle.classList.remove('is-active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    });

    document.addEventListener('click', (e) => {
        if (navbar && !navbar.contains(e.target) && navLinks.classList.contains('is-open')) {
            navLinks.classList.remove('is-open');
            menuToggle.classList.remove('is-active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
            navLinks.classList.remove('is-open');
            menuToggle.classList.remove('is-active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 860 && navLinks.classList.contains('is-open')) {
            navLinks.classList.remove('is-open');
            menuToggle.classList.remove('is-active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });

    if (navbar) {
        const handleScroll = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }
}

// Navbar Active State
function setActiveNav() {
    const links = document.querySelectorAll('.nav-links a');
    let path = window.location.pathname.split('/').pop() || 'index.html';
    if (path === '') path = 'index.html';

    links.forEach((link) => {
        const href = link.getAttribute('href');
        if (href === path || (path === 'index.html' && (href === 'index.html' || href === './' || href === '/'))) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// ==========================================================================
// Illustrative 4-Step Journey: Order -> Pack -> Travel -> Reached You
// ==========================================================================
function initDeliveryJourney() {
    const wrapper = document.getElementById('journey-illustrator');
    if (!wrapper) return;

    const steps = wrapper.querySelectorAll('.journey-step-btn');
    const scenes = wrapper.querySelectorAll('.journey-scene');
    const progressFill = document.getElementById('journey-progress-fill');
    const captionTitle = document.getElementById('journey-caption-title');
    const captionDesc = document.getElementById('journey-caption-desc');

    const details = [
        {
            title: '1. Order — Instant Wholesale & Retail Booking',
            desc: 'Choose your preferred SV Modern Rice Mill brand (Meenakshi Special, Gold Winner, Chittukuruvi, or Lalitha) and confirm your bag count via WhatsApp or phone.'
        },
        {
            title: '2. Pack — Untouched Sortex Bagging',
            desc: 'Freshly Sortex-cleaned rice is automatically weighed into 25 kg & 26 kg woven bags, batch-stamped, and double-stitched with zero hand contact.'
        },
        {
            title: '3. Travel — SV Transports Dedicated Fleet',
            desc: 'Your order is loaded onto our weather-protected SV Transports lorries from Thokkavadi, Chengam for fast, damage-free regional & interstate dispatch.'
        },
        {
            title: '4. Reached You — Fresh From Mill to Kitchen',
            desc: 'Arrives on schedule at your store, mandapam, or home—ready to cook into fluffy, aromatic, stone-free Rajabogam & Thidam meals.'
        }
    ];

    let activeIndex = 0;
    let autoTimer = null;

    function setJourneyStep(idx) {
        activeIndex = idx;
        steps.forEach((btn, i) => {
            btn.classList.toggle('active', i === idx);
            btn.classList.toggle('completed', i < idx);
            btn.setAttribute('aria-selected', String(i === idx));
        });
        scenes.forEach((scene, i) => {
            scene.classList.toggle('active', i === idx);
        });
        if (progressFill) {
            progressFill.style.width = `${(idx / (steps.length - 1)) * 100}%`;
        }
        if (captionTitle && captionDesc) {
            captionTitle.textContent = details[idx].title;
            captionDesc.textContent = details[idx].desc;
        }
    }

    function startAutoRun() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (autoTimer) clearInterval(autoTimer);
        autoTimer = setInterval(() => {
            setJourneyStep((activeIndex + 1) % steps.length);
        }, 2800);
    }

    steps.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            setJourneyStep(idx);
            startAutoRun();
        });
    });

    setJourneyStep(0);
    startAutoRun();
}

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initGrainParticles();
    renderFeaturedBags();
    renderProducts();
    initFilters();
    initDeliveryJourney();
    initBulkCalculator();
    initMillPipeline();
    initScrollAnimations();
    initCounters();
    setActiveNav();
});
