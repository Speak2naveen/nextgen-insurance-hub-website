const WHATSAPP_NUMBER = "918310903823";

window.si = window.si || function () {
  (window.siq = window.siq || []).push(arguments);
};

const themeToggle = document.querySelector(".theme-toggle");
const themePreferenceKey = "nextgen-theme";
let currentTheme = "light";

try {
  currentTheme = localStorage.getItem(themePreferenceKey) === "dark" ? "dark" : "light";
} catch (error) {
  console.error("Unable to read the saved theme preference.", error);
}

document.documentElement.dataset.theme = currentTheme;

function updateThemeToggle() {
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  const label = `Switch to ${nextTheme} mode`;
  themeToggle?.setAttribute("aria-label", label);
  themeToggle?.setAttribute("title", label);
  themeToggle?.setAttribute("aria-pressed", String(currentTheme === "dark"));
  const text = themeToggle?.querySelector(".theme-toggle-label");
  if (text) text.textContent = `${nextTheme[0].toUpperCase()}${nextTheme.slice(1)} mode`;
}

updateThemeToggle();
themeToggle?.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = currentTheme;
  updateThemeToggle();

  try {
    localStorage.setItem(themePreferenceKey, currentTheme);
  } catch (error) {
    console.error("Unable to save the theme preference.", error);
  }
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open menu");
  });
});

const insuranceSelect = document.querySelector("#insurance-type");
document.querySelectorAll("a[data-insurance]").forEach((link) => {
  link.addEventListener("click", () => {
    const insuranceType = link.dataset.insurance;
    if (insuranceSelect && insuranceType) {
      insuranceSelect.value = insuranceType;
    }
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector("#consultation-form");
form?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const insurance = String(data.get("insurance") || "").trim();
  const message = String(data.get("message") || "").trim();

  const lines = [
    "Hello NextGen Insurance Hub, I'd like to book a free 15-minute clarity call with Naveen.",
    "",
    `Name: ${name}`,
    `Topic: ${insurance}`,
    message ? `Additional details: ${message}` : "",
    "",
    "Please contact me on WhatsApp to coordinate a suitable time."
  ].filter(Boolean);

  const whatsappUrl = `https://wa.me/918310903823?text=${encodeURIComponent(lines.join("\n"))}`;
  const status = document.querySelector("#form-status");
  if (status) {
    status.textContent = "Opening WhatsApp with your consultation request…";
    status.classList.add("is-visible");
  }
  window.location.assign(whatsappUrl);
});

const calculator = document.querySelector("#calculator");
if (calculator) {
  const floatingWhatsApp = document.querySelector(".floating-whatsapp");
  if (floatingWhatsApp && "IntersectionObserver" in window) {
    const calculatorObserver = new IntersectionObserver(([entry]) => {
      floatingWhatsApp.classList.toggle("is-hidden", entry.isIntersecting);
    }, { threshold: 0.01 });
    calculatorObserver.observe(calculator);
  }

  const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  });
  const compactCurrencyFormatter = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 1
  });
  const formatCurrency = (amount) => currencyFormatter.format(Math.round(amount));
  const formatRange = ([low, high]) => `${formatCurrency(low)} – ${formatCurrency(high)}`;
  const formatCover = (amount) => {
    if (amount >= 10000000) {
      return `₹${compactCurrencyFormatter.format(amount / 10000000)} crore`;
    }
    if (amount >= 100000) {
      return `₹${compactCurrencyFormatter.format(amount / 100000)} lakh`;
    }
    return currencyFormatter.format(amount);
  };
  const findAgeSlab = (age, slabs) => slabs.find((slab) => age <= slab.max) || slabs[slabs.length - 1];
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };
  const tabs = Array.from(calculator.querySelectorAll("[data-calculator-tab]"));
  const panels = Array.from(calculator.querySelectorAll("[data-calculator-panel]"));
  const estimatePanels = Array.from(calculator.querySelectorAll("[data-estimate-panel]"));
  const estimateTitle = document.querySelector("#calculator-estimate-title");
  const quoteLink = document.querySelector("#calculator-whatsapp");
  const healthPlan = document.querySelector("#health-plan");
  const healthAdults = document.querySelector("#health-adults");
  const healthChildren = document.querySelector("#health-children");
  const termSmoker = document.querySelector("#term-smoker");
  const activeTabTitles = {
    term: "Term Life",
    health: "Health Insurance",
    motor: "Motor Insurance"
  };

  const termAgeRates = [
    { max: 25, low: 55, high: 90 },
    { max: 30, low: 75, high: 120 },
    { max: 35, low: 95, high: 150 },
    { max: 40, low: 130, high: 205 },
    { max: 45, low: 195, high: 310 },
    { max: 50, low: 300, high: 480 },
    { max: 55, low: 480, high: 760 },
    { max: 60, low: 720, high: 1150 }
  ];
  const healthAgeRates = [
    { max: 30, low: 6500, high: 10000 },
    { max: 40, low: 8000, high: 12500 },
    { max: 50, low: 12000, high: 19000 },
    { max: 60, low: 19000, high: 32000 },
    { max: 75, low: 32000, high: 55000 }
  ];
  const termDurationFactors = { 10: 0.72, 20: 0.86, 30: 1, 40: 1.3 };
  const vehicleOdRates = {
    car: {
      new: [0.023, 0.03],
      "1-3": [0.017, 0.024],
      "3-5": [0.013, 0.02],
      "5plus": [0.01, 0.017]
    },
    bike: {
      new: [0.03, 0.045],
      "1-3": [0.022, 0.036],
      "3-5": [0.018, 0.03],
      "5plus": [0.014, 0.026]
    }
  };

  function getActiveCalculatorType() {
    return tabs.find((tab) => tab.getAttribute("aria-selected") === "true")?.dataset.calculatorTab || "term";
  }

  function getTermEstimate() {
    const age = Number(document.querySelector("#term-age").value);
    const annualIncome = Number(document.querySelector("#term-income").value);
    const desiredCover = Number(document.querySelector("#term-cover").value);
    const policyTerm = Number(document.querySelector("#term-years").value);
    const smoker = termSmoker.checked;
    const ageRate = findAgeSlab(age, termAgeRates);
    const termFactor = termDurationFactors[policyTerm];
    const smokerFactors = smoker ? [1.5, 1.8] : [1, 1];
    const coverUnits = desiredCover / 100000;
    const annualLow = coverUnits * ageRate.low * termFactor * smokerFactors[0];
    const annualHigh = coverUnits * ageRate.high * termFactor * smokerFactors[1];
    const annualRange = [annualLow, annualHigh];

    setText("term-age-value", `${age} years`);
    setText("term-income-value", formatCover(annualIncome));
    setText("term-cover-value", formatCover(desiredCover));
    setText("term-smoker-label", smoker ? "Smoker" : "Non-Smoker");
    termSmoker.setAttribute("aria-checked", String(smoker));
    setText("term-recommended-cover", formatCover(annualIncome * 12));
    setText("term-monthly-range", formatRange(annualRange.map((amount) => amount / 12)));
    setText("term-annual-range", formatRange(annualRange));
    setText("term-estimate-basis", formatCover(desiredCover));

    return {
      age,
      annualIncome,
      desiredCover,
      policyTerm,
      smoker,
      annualRange,
      monthlyRange: annualRange.map((amount) => amount / 12),
      recommendedCover: annualIncome * 12
    };
  }

  function getHealthEstimate() {
    const plan = healthPlan.value;
    const age = Number(document.querySelector("#health-age").value);
    const adults = plan === "individual" ? 1 : Number(healthAdults.value);
    const children = plan === "individual" ? 0 : Number(healthChildren.value);
    const city = document.querySelector("#health-city").value;
    const sumInsured = Number(document.querySelector("#health-cover").value);
    const baseRate = findAgeSlab(age, healthAgeRates);
    const ageAdjustedMembers = plan === "individual"
      ? 1
      : 1 + 0.55 * (adults - 1) + 0.25 * children;
    const cityFactor = city === "metro" ? 1.15 : 1;
    const coverFactor = (sumInsured / 1000000) ** 0.82;
    const gstRate = 0;
    const annualRangeBeforeTax = [
      baseRate.low * ageAdjustedMembers * cityFactor * coverFactor,
      baseRate.high * ageAdjustedMembers * cityFactor * coverFactor
    ];
    const annualRange = annualRangeBeforeTax.map((amount) => amount * (1 + gstRate));
    const dailyRange = annualRange.map((amount) => amount / 365);

    setText("health-age-value", `${age} years`);
    setText("health-cover-value", formatCover(sumInsured));
    setText("health-annual-range", formatRange(annualRange));
    setText("health-daily-range", `${formatRange(dailyRange)} / day`);
    setText("health-gst", `${formatCurrency(annualRange[0] * gstRate)} (0%; current individual-policy exemption)`);

    return {
      plan,
      age,
      adults,
      children,
      city,
      sumInsured,
      annualRange,
      dailyRange,
      gstRate
    };
  }

  function getMotorEstimate() {
    const vehicleType = document.querySelector("#motor-type").value;
    const fuel = document.querySelector("#motor-fuel").value;
    const vehicleAge = document.querySelector("#motor-age").value;
    const idv = Number(document.querySelector("#motor-idv").value);
    const ncb = Number(document.querySelector("#motor-ncb").value) / 100;
    const zeroDep = document.querySelector("#motor-zero-dep").checked;
    const [odRateLow, odRateHigh] = vehicleOdRates[vehicleType][vehicleAge];
    const fuelFactors = { petrol: 1, diesel: 1.08, ev: 1.18 };
    const fuelFactor = fuelFactors[fuel];
    const odDiscount = 1 - ncb;
    const zeroDepRates = vehicleType === "car" ? [0.002, 0.004] : [0.003, 0.006];
    const zeroDepCost = zeroDep
      ? zeroDepRates.map((rate) => idv * rate)
      : [0, 0];
    const ownDamageRange = [
      idv * odRateLow * fuelFactor * odDiscount + zeroDepCost[0],
      idv * odRateHigh * fuelFactor * odDiscount + zeroDepCost[1]
    ];
    const thirdPartyRange = vehicleType === "car" ? [2000, 4500] : [800, 1700];
    const gstRate = 0.18;
    const gstRange = ownDamageRange.map((amount, index) => (amount + thirdPartyRange[index]) * gstRate);
    const totalRange = ownDamageRange.map((amount, index) => amount + thirdPartyRange[index] + gstRange[index]);

    setText("motor-idv-value", formatCover(idv));
    setText("motor-own-damage", formatRange(ownDamageRange));
    setText("motor-third-party", formatRange(thirdPartyRange));
    setText("motor-gst", formatRange(gstRange));
    setText("motor-total-range", formatRange(totalRange));

    return {
      vehicleType,
      fuel,
      vehicleAge,
      idv,
      ncb: ncb * 100,
      zeroDep,
      ownDamageRange,
      thirdPartyRange,
      gstRange,
      totalRange
    };
  }

  function buildQuoteMessage(type, estimate) {
    const lines = ["Hello NextGen Insurance Hub, I'd like an exact insurance quote.", `Insurance type: ${activeTabTitles[type]}`];
    if (type === "term") {
      lines.push(
        `Age: ${estimate.age}`,
        `Annual income: ${formatCurrency(estimate.annualIncome)}`,
        `Desired cover: ${formatCurrency(estimate.desiredCover)}`,
        `Recommended cover (12x income): ${formatCurrency(estimate.recommendedCover)}`,
        `Policy term: ${estimate.policyTerm} years`,
        `Smoker: ${estimate.smoker ? "Yes" : "No"}`,
        `Indicative annual premium: ${formatRange(estimate.annualRange)}`,
        `Indicative monthly premium: ${formatRange(estimate.monthlyRange)}`
      );
    } else if (type === "health") {
      lines.push(
        `Plan type: ${estimate.plan === "individual" ? "Individual" : "Family Floater"}`,
        `Eldest member age: ${estimate.age}`,
        `Adults: ${estimate.adults}`,
        `Children: ${estimate.children}`,
        `City tier: ${estimate.city === "metro" ? "Metro" : "Non-Metro"}`,
        `Sum insured: ${formatCurrency(estimate.sumInsured)}`,
        `Indicative annual premium (including applicable GST): ${formatRange(estimate.annualRange)}`,
        "Current GST estimate: 0% for individual health policies"
      );
    } else {
      const vehicleTypeName = estimate.vehicleType === "car" ? "Private Car" : "Two-Wheeler";
      const fuelName = estimate.fuel === "ev" ? "EV" : estimate.fuel[0].toUpperCase() + estimate.fuel.slice(1);
      const ageName = document.querySelector("#motor-age").selectedOptions[0].textContent;
      lines.push(
        `Vehicle type: ${vehicleTypeName}`,
        `Fuel type: ${fuelName}`,
        `Vehicle age: ${ageName}`,
        `IDV: ${formatCurrency(estimate.idv)}`,
        `NCB: ${estimate.ncb}%`,
        `Zero-depreciation add-on: ${estimate.zeroDep ? "Yes" : "No"}`,
        `Own-damage estimate: ${formatRange(estimate.ownDamageRange)}`,
        `Third-party estimate: ${formatRange(estimate.thirdPartyRange)}`,
        `GST estimate: ${formatRange(estimate.gstRange)}`,
        `Indicative annual premium: ${formatRange(estimate.totalRange)}`
      );
    }
    lines.push("", "I understand these are indicative estimates and would like help with an exact insurer quote.");
    return lines.join("\n");
  }

  function updateCalculator() {
    const type = getActiveCalculatorType();
    let estimate;
    if (type === "term") estimate = getTermEstimate();
    if (type === "health") estimate = getHealthEstimate();
    if (type === "motor") estimate = getMotorEstimate();
    if (estimateTitle) estimateTitle.textContent = activeTabTitles[type];
    if (quoteLink && estimate) {
      quoteLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildQuoteMessage(type, estimate))}`;
    }
  }

  function activateTab(tab, focus = false) {
    const type = tab.dataset.calculatorTab;
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.calculatorPanel !== type;
    });
    estimatePanels.forEach((panel) => {
      panel.hidden = panel.dataset.estimatePanel !== type;
    });
    if (focus) tab.focus();
    updateCalculator();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;
      if (nextIndex !== undefined) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  calculator.querySelectorAll("[data-calculator-input]").forEach((input) => {
    input.addEventListener(input.type === "range" ? "input" : "change", updateCalculator);
  });

  function syncHealthPlanFields() {
    const isIndividual = healthPlan.value === "individual";
    healthAdults.disabled = isIndividual;
    healthChildren.disabled = isIndividual;
    if (isIndividual) {
      healthAdults.value = "1";
      healthChildren.value = "0";
    }
    updateCalculator();
  }

  healthPlan.addEventListener("change", syncHealthPlanFields);
  syncHealthPlanFields();
}
