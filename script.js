
/* =========================================
   SAHARISH & BRINDHA WEDDING INVITATION
   CLEAN PREMIUM INTERACTIONS
========================================= */

const $ = (id) => document.getElementById(id);

const MAIN_VENUE = "Sri Kumaran Mahal A/C, Medavakkam";

/* =========================================
   1. EVENT INFORMATION
========================================= */

const eventData = {
  pandhakal: {
    title: "Pandhakal Ceremony",
    tamilTitle: "பந்தக்கால் விழா",
    date: "Sunday, 24 January 2027",
    time: "4:30 PM – 6:00 PM",
    tamilDate: "தை மாதம் 11-ம் நாள், ஞாயிற்றுக்கிழமை",
    tamilTime: "மாலை 4:30 மணி முதல் 6:00 மணிக்குள்",
    description:
      "Join us for the auspicious beginning of the wedding celebrations.",
    tamilDescription:
      "திருமண விழாவின் மங்களகரமான தொடக்க நிகழ்வான பந்தக்கால் விழாவில் கலந்து கொண்டு மணமக்களை வாழ்த்த அன்புடன் அழைக்கிறோம்.",
    venue: "மணமகன் / மணமகள் இல்லம்",
    venuePending: false,
    mapLink: "https://maps.app.goo.gl/ouPfBD2yQorcWBhm8?g_st=aw",
    image: "assets/images/pandhakal.png",
    icon: "🌿"
  },

  reception: {
    title: "Wedding Reception",
    tamilTitle: "திருமண வரவேற்பு",
    date: "Wednesday, 27 January 2027",
    time: "6:00 PM Onwards",
    tamilDate: "தை மாதம் 13-ம் நாள், புதன்கிழமை",
    tamilTime: "மாலை 6:00 மணி முதல்",
    description:
      "Join us for a beautiful evening celebrating Saharish and Brindha.",
    tamilDescription:
      "சஹரிஷ் மற்றும் பிருந்தாவின் திருமண வரவேற்பு விழாவில் குடும்பத்தினருடனும் நண்பர்களுடனும் கலந்து கொண்டு மணமக்களை வாழ்த்திட அன்புடன் அழைக்கிறோம்.",
    venue: MAIN_VENUE,
    image: "assets/images/reception.png",
    icon: "🪔"
  },

  music: {
    title: "Musical Evening",
    tamilTitle: "இன்னிசை நிகழ்ச்சி",
    date: "Wednesday, 27 January 2027",
    time: "6:00 PM Onwards",
    tamilDate: "தை மாதம் 13-ம் நாள், புதன்கிழமை",
    tamilTime: "மாலை 6:00 மணி முதல்",
    description:
      "A musical celebration presented by Sri Janani Music.",
    tamilDescription:
      "ஸ்ரீ ஜனனி மியூசிக் வழங்கும் இனிய இன்னிசை நிகழ்ச்சியில் கலந்து கொண்டு இசைமழையில் நனையுங்கள்.",
    venue: MAIN_VENUE,
    image: "assets/images/musicshow.jpeg",
    icon: "🎶"
  },

  muhurtham: {
    title: "Wedding Muhurtham",
    tamilTitle: "திருமண முகூர்த்தம்",
    date: "Thursday, 28 January 2027",
    time: "9:30 AM – 11:00 AM",
    tamilDate: "தை மாதம் 14-ம் நாள், வியாழக்கிழமை",
    tamilTime: "காலை 9:30 மணி முதல் 11:00 மணிக்குள்",
    description:
      "Witness the sacred wedding ceremony of Saharish and Brindha.",
    tamilDescription:
      "இறையருளுடன் நடைபெறும் சஹரிஷ் மற்றும் பிருந்தாவின் திருமண மங்கள நிகழ்வில் கலந்து கொண்டு மணமக்களை ஆசீர்வதிக்க அன்புடன் அழைக்கிறோம்.",
    venue: MAIN_VENUE,
    image: "assets/images/muhurtham.jpeg",
    icon: "🪔"
  }
};

/* =========================================
   2. CREATE EVENT FLIP CARDS
========================================= */

function createEventCard(originalCard) {
  const eventName = originalCard.dataset.event;
  const event = eventData[eventName];

  if (!event) return;

  const flipCard = document.createElement("div");

  flipCard.className = "event-card";
  flipCard.dataset.event = eventName;
  flipCard.setAttribute("role", "button");
  flipCard.setAttribute("tabindex", "0");
  flipCard.setAttribute("aria-pressed", "false");
  flipCard.setAttribute(
    "aria-label",
    `${event.title}. Select to flip and view event details.`
  );

  const mapUrl = event.venuePending
    ? ""
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue)}`;

  flipCard.innerHTML = `
    <div class="event-card-inner">

      <!-- FRONT -->
      <div
        class="event-card-front"
        style="--event-image: url('${event.image}')"
        aria-hidden="false"
      >
        <span class="event-icon">${event.icon}</span>
        <h3>${event.title}</h3>
        <p>${event.tamilTitle}</p>
        <small>✦ TAP TO DISCOVER ✦</small>
      </div>

      <!-- BACK -->
      <div
        class="event-card-back"
        aria-hidden="true"
      >
        <div class="back-ornament">✧ ❈ ✧</div>

        <h3>${event.title}</h3>
        <p class="back-tamil">${event.tamilTitle}</p>

        <p class="back-date">${event.date}</p>
        <p class="back-tamil-date">${event.tamilDate}</p>

        <p class="back-time">${event.time}</p>
        <p class="back-tamil-time">${event.tamilTime}</p>

        <p class="back-description">${event.description}</p>
        <p class="back-tamil-description">${event.tamilDescription}</p>

        <p class="back-venue">📍 ${event.venue}</p>

        ${
          event.venuePending
            ? `
              <p class="back-pending">
                வீட்டு முகவரி விரைவில் சேர்க்கப்படும்
              </p>
            `
            : `
              <a
                class="back-map"
                href="${mapUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                📍 GET DIRECTIONS
              </a>
            `
        }

        <small class="back-hint">Tap card to return</small>
      </div>

    </div>
  `;

  originalCard.replaceWith(flipCard);

  function toggleFlip() {
    const flipped = flipCard.classList.toggle("is-flipped");

    flipCard.setAttribute("aria-pressed", String(flipped));

    const front = flipCard.querySelector(".event-card-front");
    const back = flipCard.querySelector(".event-card-back");

    front.setAttribute("aria-hidden", String(flipped));
    back.setAttribute("aria-hidden", String(!flipped));
  }

  flipCard.addEventListener("click", (event) => {
    // Allow the directions link to work normally.
    if (event.target.closest(".back-map")) return;

    toggleFlip();
  });

  flipCard.addEventListener("keydown", (event) => {
    if (event.target.closest("a")) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleFlip();
    }
  });
}

function initializeEventCards() {
  document.querySelectorAll(".event-card").forEach((card) => {
    createEventCard(card);
  });
}

/* =========================================
   3. WELCOME SCREEN NAVIGATION
========================================= */

const coupleWelcomeScreen = $("coupleWelcomeScreen");
const welcomeScreen = $("welcomeScreen");
const mainScreen = $("mainScreen");

function showWeddingScreen(screenToShow) {
  const screens = [
    coupleWelcomeScreen,
    welcomeScreen,
    mainScreen
  ];

  screens.forEach((screen) => {
    if (screen) {
      screen.classList.remove("active");
    }
  });

  if (screenToShow) {
    screenToShow.classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });
}

/* Temple welcome → Vinayagar welcome */

const coupleContinueBtn = $("coupleContinueBtn");

if (coupleContinueBtn) {
  coupleContinueBtn.addEventListener("click", () => {
    showWeddingScreen(welcomeScreen);
  });
}

/* Vinayagar welcome → Main invitation */

const enterInvitationBtn = $("enterInvitationBtn");



if (enterInvitationBtn) {
  enterInvitationBtn.addEventListener("click", () => {
    showWeddingScreen(mainScreen);
  });
}

/* =========================================
   4. INITIALIZE WEBSITE
========================================= */

function initializeWeddingWebsite() {
  initializeEventCards();

  // Always begin with the temple welcome screen.
  showWeddingScreen(coupleWelcomeScreen);

  console.log(
    "Saharish & Brindha Wedding Invitation Loaded ❤️"
  );
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeWeddingWebsite
  );
} else {
  initializeWeddingWebsite();
}

/* =========================================
   5. WEDDING BACKGROUND MUSIC
========================================= */

const weddingMusic = $("weddingMusic");

if (weddingMusic) {
  weddingMusic.volume = 0.4;

  window.addEventListener("load", () => {
    weddingMusic.play().catch((error) => {
      console.log("Browser blocked autoplay:", error);
    });
  });
}
