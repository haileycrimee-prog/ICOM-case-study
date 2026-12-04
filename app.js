const countries = [
  { name: "China", color: "#252824", estimate: false },
  { name: "India", color: "#b5512f", estimate: false },
  { name: "Nigeria", color: "#efb51e", estimate: true },
  { name: "Pakistan", color: "#8fa6a1", estimate: true },
  { name: "Russia", color: "#5f7b74", estimate: false },
];

const dimensions = [
  {
    name: "Power Distance",
    short: "Power<br>Distance",
    values: [80, 77, 80, 55, 93],
    focus: false,
  },
  {
    name: "Individualism",
    short: "Individualism",
    values: [20, 48, 30, 14, 39],
    focus: true,
  },
  {
    name: "Masculinity",
    short: "Masculinity",
    values: [66, 56, 60, 50, 36],
    focus: false,
  },
  {
    name: "Uncertainty Avoidance",
    short: "Uncertainty<br>Avoidance",
    values: [30, 40, 55, 70, 95],
    focus: true,
  },
  {
    name: "Long Term Orientation",
    short: "Long-term<br>Orientation",
    values: [87, 51, 13, 50, 81],
    focus: true,
  },
  {
    name: "Indulgence",
    short: "Indulgence",
    values: [24, 26, 84, 0, 20],
    focus: false,
  },
];

function renderBarChart() {
  const plot = document.getElementById("chartPlot");
  const tableHost = document.getElementById("chartTable");
  if (!plot || !tableHost) return;

  dimensions.forEach((dimension, dimensionIndex) => {
    const group = document.createElement("div");
    group.className = `dimension${dimension.focus ? " is-focus" : ""}`;
    group.setAttribute("role", "group");
    group.setAttribute(
      "aria-label",
      `${dimension.name}: ${countries
        .map((country, countryIndex) => {
          const estimate = country.estimate ? " estimated" : "";
          return `${country.name}${estimate} ${dimension.values[countryIndex]}`;
        })
        .join(", ")}`
    );

    const bars = document.createElement("div");
    bars.className = "bars";

    countries.forEach((country, countryIndex) => {
      const value = dimension.values[countryIndex];
      const bar = document.createElement("button");
      bar.type = "button";
      bar.className = `bar${country.estimate ? " is-estimate" : ""}`;
      bar.style.setProperty("--height", `${value}%`);
      bar.style.setProperty("--bar-color", country.color);
      bar.style.setProperty(
        "--delay",
        `${dimensionIndex * 90 + countryIndex * 24}ms`
      );
      bar.dataset.tooltip = `${country.name}: ${value}`;
      bar.setAttribute(
        "aria-label",
        `${country.name}${country.estimate ? ", estimated" : ""}: ${value} in ${dimension.name}`
      );
      bars.appendChild(bar);
    });

    const label = document.createElement("div");
    label.className = "dimension-label";
    label.innerHTML = dimension.short;

    group.append(bars, label);
    plot.appendChild(group);
  });

  const table = document.createElement("table");
  const caption = document.createElement("caption");
  caption.textContent =
    "Country comparison bar chart with Hofstede cultural dimension scores";
  const head = document.createElement("thead");
  const headRow = document.createElement("tr");
  ["Dimension", ...countries.map(country => country.name)].forEach(label => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = label;
    headRow.appendChild(cell);
  });
  head.appendChild(headRow);
  table.append(caption, head);

  const body = document.createElement("tbody");
  dimensions.forEach(dimension => {
    const row = document.createElement("tr");
    const name = document.createElement("th");
    name.scope = "row";
    name.textContent = dimension.name;
    row.appendChild(name);
    dimension.values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = String(value);
      row.appendChild(cell);
    });
    body.appendChild(row);
  });
  table.appendChild(body);
  tableHost.appendChild(table);
}

function setupReveals() {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.setProperty(
      "--reveal-delay",
      `${Math.min(index % 4, 3) * 70}ms`
    );
    revealObserver.observe(element);
  });
}

function setupChartAnimation() {
  const chart = document.getElementById("hofstedeChart");
  if (!chart) return;

  const chartObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => chart.classList.add("is-chart-visible"));
        });
        chartObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  chartObserver.observe(chart);
}

function setupCounters() {
  const number = document.getElementById("uaiNumber");
  if (!number) return;
  const target = Number(number.dataset.count);

  const countObserver = new IntersectionObserver(
    entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      countObserver.disconnect();

      const start = performance.now();
      const duration = 1300;
      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        number.textContent = String(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
    { threshold: 0.45 }
  );

  countObserver.observe(number);
}

function setupSectionStates() {
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("pageProgress");
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = navLinks
    .map(link => document.getElementById(link.dataset.nav))
    .filter(Boolean);
  const street = document.getElementById("greetings");
  const interpretation = document.getElementById("interpretation");

  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const amount = max > 0 ? window.scrollY / max : 0;
    header?.classList.toggle("is-scrolled", window.scrollY > 42);
    if (progress) progress.style.transform = `scaleX(${amount})`;

    let current = "";
    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.45 && rect.bottom > window.innerHeight * 0.45) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle("is-active", link.dataset.nav === current);
    });

    if (street && street.getBoundingClientRect().top < window.innerHeight * 0.65) {
      street.classList.add("is-visible");
    }
    if (
      interpretation &&
      interpretation.getBoundingClientRect().top < window.innerHeight * 0.5
    ) {
      interpretation.classList.add("is-visible");
    }
  };

  let scrollQueued = false;
  window.addEventListener(
    "scroll",
    () => {
      if (scrollQueued) return;
      scrollQueued = true;
      requestAnimationFrame(() => {
        onScroll();
        scrollQueued = false;
      });
    },
    { passive: true }
  );
  onScroll();
}

function setupParallax() {
  const element = document.querySelector("[data-parallax]");
  if (!element) return;
  const factor = Number(element.dataset.parallax) || 0;

  const update = () => {
    const offset = Math.max(Math.min(window.scrollY * factor, 80), 0);
    element.style.transform = `translate3d(0, ${offset}px, 0) scale(1.02)`;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

renderBarChart();
setupReveals();
setupChartAnimation();
setupCounters();
setupSectionStates();
setupParallax();
