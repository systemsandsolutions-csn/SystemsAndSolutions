const siteTemplates = {
  medical: {
    sector: "Medical practice",
    brand: "CarePoint",
    accent: "#138b83",
    accentSoft: "#e5f5f2",
    headline: "A more connected",
    highlight: "patient visit.",
    intro: "A welcoming practice website concept with clear appointment pathways, patient information, and connected day-to-day operations.",
    boardTitle: "Practice overview",
    boardRows: [["Appointments", "SCHEDULE"], ["Patient records", "ORGANIZED"], ["Billing & follow-ups", "CONNECTED"]],
    features: [["Appointments", "Make appointment requests and visit information easy to find."], ["Patient coordination", "Keep registration, follow-ups, and communication in one workflow."], ["Practice insights", "Bring useful activity and billing summaries into one view."]],
    steps: [["Discover", "Map the patient journey and the team's daily workflow."], ["Shape", "Prioritize the pages, tools, and integrations that matter."], ["Launch", "Review the experience with your team before it goes live."]]
  },
  hospital: {
    sector: "Hospital operations",
    brand: "Northstar Care",
    accent: "#4969c7",
    accentSoft: "#edf0ff",
    headline: "A clearer view of",
    highlight: "every department.",
    intro: "A hospital website and operations portal concept built to make care information, department services, and patient pathways easier to navigate.",
    boardTitle: "Hospital operations",
    boardRows: [["Admissions & discharge", "WORKFLOW"], ["Department coordination", "CONNECTED"], ["Billing & reports", "IN ONE PLACE"]],
    features: [["Patient pathways", "Organize admissions, appointments, and care information."], ["Department operations", "Give teams clear views of requests, tasks, and handoffs."], ["Administrative tools", "Connect billing, reports, and operational workflows."]],
    steps: [["Map", "Understand departments, roles, and patient journeys."], ["Plan", "Define access, workflows, and system integrations."], ["Improve", "Launch in stages and refine from real team feedback."]]
  },
  laboratory: {
    sector: "Laboratory & diagnostics",
    brand: "ClearLab",
    accent: "#168a9a",
    accentSoft: "#e4f5f7",
    headline: "From sample to",
    highlight: "result, in sync.",
    intro: "A diagnostics and laboratory website concept with a clear patient entry point and a connected view of lab operations.",
    boardTitle: "Lab workflow",
    boardRows: [["Test requests", "RECEIVED"], ["Samples & work queues", "TRACKED"], ["Results & reports", "READY TO SHARE"]],
    features: [["Order handling", "Organize test requests and collection details."], ["Sample tracking", "Follow samples through each lab workflow stage."], ["Result delivery", "Prepare clear result and report communication."]],
    steps: [["Understand", "Map tests, sample handling, roles, and reporting needs."], ["Connect", "Plan the data flow from request through result."], ["Deliver", "Validate the workflow with the people who use it."]]
  },
  hotel: {
    sector: "Hotel & hospitality",
    brand: "Harbor House",
    accent: "#a2693a",
    accentSoft: "#faf0e5",
    headline: "Make every stay",
    highlight: "feel effortless.",
    intro: "A hospitality site concept that pairs a polished guest experience with practical reservation and property operations.",
    boardTitle: "Guest operations",
    boardRows: [["Reservations", "IN SYNC"], ["Rooms & housekeeping", "COORDINATED"], ["Guest billing", "READY"]],
    features: [["Guest-facing website", "Show rooms, amenities, policies, and useful local information."], ["Reservations", "Organize booking requests and stay details."], ["Property operations", "Connect front desk, room status, housekeeping, and billing."]],
    steps: [["Explore", "Review guest needs and property operations."], ["Design", "Create a smooth booking and arrival experience."], ["Connect", "Coordinate the tools used by front desk and operations."]]
  },
  billing: {
    sector: "Billing & point of sale",
    brand: "LedgerFlow",
    accent: "#6851b5",
    accentSoft: "#f0ecfb",
    headline: "Keep sales and",
    highlight: "billing connected.",
    intro: "A billing and point-of-sale concept for businesses that need a straightforward customer checkout and a useful operations view.",
    boardTitle: "Sales workspace",
    boardRows: [["Invoices & estimates", "ORGANIZED"], ["Payments & checkout", "CONNECTED"], ["Stock & daily reports", "IN VIEW"]],
    features: [["Billing flows", "Create clear invoice, estimate, and payment workflows."], ["Point of sale", "Make everyday transactions easier for staff and customers."], ["Stock visibility", "Connect product movement and useful day-end summaries."]],
    steps: [["Review", "Understand products, users, and current billing steps."], ["Configure", "Shape the checkout, invoice, and reporting experience."], ["Roll out", "Test the workflow with staff before launch."]]
  },
  transport: {
    sector: "Transport & travel agency",
    brand: "Routewise",
    accent: "#2871a5",
    accentSoft: "#e8f3fa",
    headline: "Bring every route",
    highlight: "into focus.",
    intro: "A transport agency site concept for presenting routes and organizing bookings, schedules, fleet operations, and agent workflows.",
    boardTitle: "Transport desk",
    boardRows: [["Bookings & tickets", "IN ONE VIEW"], ["Routes & schedules", "COORDINATED"], ["Fleet & agents", "CONNECTED"]],
    features: [["Bookings", "Make trip information and booking requests straightforward."], ["Route coordination", "Organize schedules, routes, and operational changes."], ["Agency tools", "Bring fleet activity, agent workflows, and settlements together."]],
    steps: [["Map routes", "Document services, schedules, and booking paths."], ["Design operations", "Plan agency roles and dispatch workflows."], ["Connect systems", "Align booking, fleet, and reporting tools."]]
  },
  inventory: {
    sector: "Inventory & supply",
    brand: "Stockwell",
    accent: "#4b8a52",
    accentSoft: "#edf6eb",
    headline: "Know what moves",
    highlight: "through your business.",
    intro: "An inventory website and operations portal concept to make stock, purchasing, suppliers, and location workflows easier to manage.",
    boardTitle: "Inventory overview",
    boardRows: [["Stock & locations", "VISIBLE"], ["Purchasing & suppliers", "CONNECTED"], ["Movement & reports", "TRACKED"]],
    features: [["Stock visibility", "Review product availability and movement across locations."], ["Purchasing", "Organize suppliers, purchase orders, and receiving."], ["Operations reports", "Bring useful inventory activity into a clear summary."]],
    steps: [["Audit", "Understand products, locations, and current stock processes."], ["Connect", "Plan purchasing, receiving, and inventory movement."], ["Optimize", "Refine the system as the operation grows."]]
  },
  education: {
    sector: "Education & institutes",
    brand: "CampusOne",
    accent: "#b65378",
    accentSoft: "#f9edf2",
    headline: "Bring campus life",
    highlight: "into one place.",
    intro: "An education website and portal concept for sharing institute information and organizing admissions, schedules, attendance, and communication.",
    boardTitle: "Campus workspace",
    boardRows: [["Admissions & student records", "ORGANIZED"], ["Timetables & attendance", "IN SYNC"], ["Fees & communication", "CONNECTED"]],
    features: [["Institute website", "Present programs, admissions information, and campus resources."], ["Student workflows", "Organize schedules, attendance, and student records."], ["Communication", "Make notices, updates, and fee information easier to access."]],
    steps: [["Listen", "Understand institute roles and student journeys."], ["Structure", "Plan portal access and academic workflows."], ["Support", "Launch with clear guidance for staff and learners."]]
  },
  restaurant: {
    sector: "Restaurant & food service",
    brand: "Table & Co.",
    accent: "#c05a37",
    accentSoft: "#fbefe9",
    headline: "A smoother service",
    highlight: "from table to kitchen.",
    intro: "A restaurant website concept that brings menus, reservations, ordering, and day-to-day service workflows together.",
    boardTitle: "Restaurant operations",
    boardRows: [["Menu & online orders", "UP TO DATE"], ["Reservations & tables", "COORDINATED"], ["Kitchen & billing", "CONNECTED"]],
    features: [["Online presence", "Show menus, opening hours, location, and dining options."], ["Orders & reservations", "Make customer requests and table planning easier to manage."], ["Service workflows", "Connect kitchen updates, billing, and daily operations."]],
    steps: [["Taste", "Understand the menu, service style, and customer journey."], ["Design", "Build an inviting experience across devices."], ["Connect", "Bring orders, tables, and service tools into alignment."]]
  },
  realestate: {
    sector: "Property & real estate",
    brand: "Keyline",
    accent: "#4c6b8c",
    accentSoft: "#edf2f7",
    headline: "Turn property searches",
    highlight: "into next steps.",
    intro: "A real estate website concept for presenting properties clearly and organizing enquiries, viewings, and follow-up activity.",
    boardTitle: "Property workspace",
    boardRows: [["Listings & availability", "CURRENT"], ["Enquiries & leads", "ORGANIZED"], ["Viewings & follow-up", "IN SYNC"]],
    features: [["Property listings", "Present property details, images, and search information."], ["Lead management", "Organize enquiries and keep follow-up activity visible."], ["Viewings", "Coordinate schedules and client communication."]],
    steps: [["Define", "Understand your listings, audience, and enquiry process."], ["Present", "Create clear property discovery and detail pages."], ["Connect", "Tie enquiries, viewings, and follow-ups together."]]
  }
};

const previewLayouts = {
  medical: `
    <div class="preview-clinic">
      <div class="clinic-top"><span class="clinic-mark">+</span><span>CAREPOINT <small>FAMILY PRACTICE</small></span><b>OPEN TODAY</b></div>
      <div class="clinic-welcome"><small>YOUR HEALTH, IN GOOD HANDS</small><h3>Care that feels<br>closer to home.</h3><p>Thoughtful care for every stage of life.</p></div>
      <div class="clinic-appointment"><div><small>NEXT AVAILABLE VISIT</small><strong>Today · 2:30 PM</strong></div><span>Request visit <b>↗</b></span></div>
      <div class="clinic-services"><span>Primary care</span><span>Wellness</span><span>Family health</span></div>
    </div>`,
  hospital: `
    <div class="preview-hospital">
      <aside class="hospital-sidebar"><b>NORTHSTAR</b><span>Overview</span><span>Departments</span><span>Patient flow</span><span>Reports</span></aside>
      <div class="hospital-main"><small>MONDAY · SHIFT OVERVIEW</small><h3>Hospital operations</h3><div class="hospital-stats"><span><small>Admissions</small><b>Patient flow</b></span><span><small>Departments</small><b>Team activity</b></span><span><small>Discharge</small><b>Care transitions</b></span></div><div class="hospital-ward"><b>Department overview</b><span>Emergency <i>Active</i></span><span>Outpatient <i>On schedule</i></span><span>Imaging <i>In progress</i></span></div></div>
    </div>`,
  laboratory: `
    <div class="preview-lab">
      <div class="lab-top"><b>CLEARLAB <small>DIAGNOSTICS</small></b><span>SPECIMEN TRACKING</span></div>
      <div class="lab-sample"><small>WORK ORDER · CL-2048</small><h3>Sample journey</h3><p>Track each step from collection through reviewed results.</p></div>
      <div class="lab-timeline"><span class="is-done"><i>✓</i>Collected</span><span class="is-done"><i>✓</i>Received</span><span class="is-current"><i>3</i>In analysis</span><span><i>4</i>Result review</span></div>
      <div class="lab-result"><span>RESULT DELIVERY</span><b>Secure report workflow <i>READY</i></b></div>
    </div>`,
  hotel: `
    <div class="preview-hotel">
      <div class="hotel-scene"><span>HARBOR HOUSE · COASTAL RETREAT</span><div class="hotel-sun"></div><div class="hotel-horizon"></div><div class="hotel-building"></div><div class="hotel-caption"><small>A PLACE TO SLOW DOWN</small><strong>Stay a little<br>closer to calm.</strong></div></div>
      <div class="hotel-booking"><div><small>CHECK IN</small><b>Choose a date</b></div><div><small>CHECK OUT</small><b>Choose a date</b></div><div><small>GUESTS</small><b>2 guests</b></div><span>Check dates <b>→</b></span></div>
    </div>`,
  billing: `
    <div class="preview-pos">
      <aside class="pos-sidebar"><b>LEDGERFLOW</b><span>Register</span><span>Products</span><span>Orders</span><span>Reports</span></aside>
      <div class="pos-main"><div class="pos-toolbar"><span>Counter sale</span><b>REGISTER OPEN</b></div><div class="pos-categories"><span>All items</span><span>Popular</span><span>Drinks</span></div><div class="pos-products"><i><b>Espresso</b><small>COFFEE</small></i><i><b>House blend</b><small>RETAIL</small></i><i><b>Pastry</b><small>BAKERY</small></i><i><b>Cold brew</b><small>DRINKS</small></i></div></div>
      <aside class="pos-order"><small>CURRENT ORDER</small><h3>Sale summary</h3><span>Items <b>2 selected</b></span><span>Payment <b>Choose method</b></span><button type="button" disabled>Review checkout</button></aside>
    </div>`,
  transport: `
    <div class="preview-transport">
      <div class="route-heading"><small>ROUTEWISE · JOURNEY PLANNER</small><h3>Where to next?</h3></div>
      <div class="route-search"><span><small>FROM</small><b>Choose origin</b></span><i>↔</i><span><small>TO</small><b>Choose destination</b></span><button type="button" disabled>Find a trip</button></div>
      <div class="route-map"><svg viewBox="0 0 500 150" role="presentation"><path d="M25 105 C110 105 85 35 185 50 S280 120 360 73 S420 30 480 38"/></svg><i class="route-stop route-stop-one"></i><i class="route-stop route-stop-two"></i><i class="route-stop route-stop-three"></i><span class="route-label route-label-one">Origin</span><span class="route-label route-label-two">Via point</span><span class="route-label route-label-three">Destination</span></div>
      <div class="route-meta"><span>Schedules</span><span>Bookings</span><span>Fleet updates</span><span>Agent desk</span></div>
    </div>`,
  inventory: `
    <div class="preview-inventory">
      <aside class="inventory-side"><b>STOCKWELL</b><span>Dashboard</span><span>Products</span><span>Purchasing</span><span>Locations</span></aside>
      <div class="inventory-main"><div class="inventory-head"><small>INVENTORY CONTROL</small><h3>Stock overview</h3></div><div class="inventory-tiles"><span><small>Stock levels</small><b>By location</b></span><span><small>Purchasing</small><b>Open orders</b></span><span><small>Movement</small><b>Recent activity</b></span></div><div class="inventory-table"><div><b>PRODUCT</b><b>LOCATION</b><b>STATUS</b></div><span><i>Packaging supplies</i><i>Warehouse A</i><em>In stock</em></span><span><i>Daily essentials</i><i>Storefront</i><em class="inventory-low">Review stock</em></span><span><i>Office materials</i><i>Warehouse B</i><em>In stock</em></span></div></div>
    </div>`,
  education: `
    <div class="preview-education">
      <div class="campus-nav"><b>CAMPUSONE</b><span>Programs</span><span>Admissions</span><span>Campus life</span><b>Student portal ↗</b></div>
      <div class="campus-welcome"><small>LEARN WITH PURPOSE</small><h3>Find your next<br>great idea.</h3><p>Explore programs, meet your community, and plan what comes next.</p><span>Explore programs <b>→</b></span></div>
      <div class="campus-programs"><span><i>01</i><b>Programs</b><small>Find your path</small></span><span><i>02</i><b>Admissions</b><small>Start your application</small></span><span><i>03</i><b>Campus</b><small>Life and learning</small></span></div>
    </div>`,
  restaurant: `
    <div class="preview-restaurant">
      <div class="restaurant-nav"><b>TABLE &amp; CO.</b><span>Our menu</span><span>Our story</span><span>Visit us</span><b>Reserve a table</b></div>
      <div class="restaurant-scene"><span>SEASONAL · LOCAL · MADE WITH CARE</span><h3>A good meal<br>brings us together.</h3><div class="restaurant-plate"><i></i><b></b><span></span></div><p>Thoughtful plates, warm welcomes, and a table saved for you.</p><a>Explore the menu&nbsp; →</a></div>
      <div class="restaurant-footer"><span>Lunch · Dinner · Gatherings</span><span>Reservations welcome</span></div>
    </div>`,
  realestate: `
    <div class="preview-property">
      <div class="property-nav"><b>KEYLINE</b><span>Buy</span><span>Rent</span><span>Sell</span><span>Our agents</span></div>
      <div class="property-search"><small>FIND A PLACE THAT FEELS LIKE YOURS</small><h3>Room for what's next.</h3><div><span>Location</span><span>Property type</span><button type="button" disabled>Search homes</button></div></div>
      <div class="property-listing"><div class="property-house"><i></i><b></b><span></span></div><div><small>FEATURED LISTING · SAMPLE</small><h4>A brighter way to come home.</h4><p>Thoughtfully presented homes and clear next steps.</p></div><strong>Explore listing&nbsp; →</strong></div>
    </div>`
};

const root = document.getElementById("template-root");
const page = siteTemplates[document.body.dataset.template];
const templateId = document.body.dataset.template;

if (!page) {
  root.textContent = "This site template could not be loaded.";
} else {
  document.documentElement.style.setProperty("--accent", page.accent);
  document.documentElement.style.setProperty("--accent-soft", page.accentSoft);
  document.title = `${page.sector} Website Concept | Systems and Solutions`;
  document.querySelector('meta[name="description"]').content = page.intro;
  root.innerHTML = `
    <div class="showcase-page template-${templateId}">
      <header class="showcase-header">
        <a class="showcase-brand" href="#home" aria-label="${page.brand} home">
          <span class="showcase-symbol">${page.brand.charAt(0)}</span>
          <span>${page.brand}<small>${page.sector}</small></span>
        </a>
        <nav class="showcase-nav" aria-label="Template navigation">
          <a href="#features">Features</a><a href="#workflow">How it works</a>
          <a href="../index.html#projects">All demos</a>
          <a class="showcase-nav-cta" href="../index.html#contact">Discuss a project</a>
        </nav>
      </header>
      <main>
        <section class="showcase-hero" id="home">
          <div class="showcase-copy">
            <span class="concept-label"><i></i> Client site concept · ${page.sector}</span>
            <h1>${page.headline}<br><span>${page.highlight}</span></h1>
            <p class="showcase-lead">${page.intro}</p>
            <div class="showcase-actions">
              <a class="showcase-button" href="../index.html#contact">Discuss a similar system</a>
              <a class="showcase-button showcase-button-quiet" href="#features">Explore the concept</a>
            </div>
            <div class="showcase-proof"><i></i> Sample layout · Tailored to each client's workflow</div>
          </div>
          <div class="showcase-board-wrap" aria-hidden="true">${previewLayouts[templateId]}</div>
        </section>
        <section class="showcase-section" id="features">
          <div class="showcase-section-head"><div><span class="showcase-kicker">Designed around your operation</span><h2>Tools that make the<br>everyday work easier.</h2></div><p>This is a starting point, not an off-the-shelf promise. We can adapt the structure, content, and workflows to your requirements.</p></div>
          <div class="showcase-features">${page.features.map(([title, copy], index) => `<article class="showcase-feature"><span class="feature-number">0${index + 1}</span><h3>${title}</h3><p>${copy}</p></article>`).join("")}</div>
        </section>
        <section class="showcase-section showcase-workflow" id="workflow">
          <div class="showcase-section-head"><div><span class="showcase-kicker">A practical process</span><h2>From your workflow<br>to a useful system.</h2></div><p>We start with how your team works today, then shape a system that fits the people using it.</p></div>
          <div class="showcase-steps">${page.steps.map(([title, copy], index) => `<article class="showcase-step"><b>0${index + 1}</b><div><h3>${title}</h3><p>${copy}</p></div></article>`).join("")}</div>
          <div class="showcase-cta" id="contact"><div><h2>Have a similar challenge?</h2><p>Tell Systems and Solutions about your business and the workflow you want to improve. We’ll use this concept as a starting point for the conversation.</p></div><a class="showcase-button" href="../index.html#contact">Start a conversation</a></div>
        </section>
      </main>
      <footer class="showcase-footer"><span>Concept website by Systems and Solutions · Replace sample content before launch.</span><a href="../index.html#projects">← Back to all solutions</a></footer>
    </div>`;
}
