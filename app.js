const content = window.SITE_CONTENT;
const countries = content.statistics.countries;
const dimensions = content.statistics.dimensions;

function setText(id, text) {
  const element = document.getElementById(id);
  if (element) element.textContent = text;
}

function createParagraph(text, className) {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  if (className) paragraph.className = className;
  return paragraph;
}

function renderCountryLegend(host) {
  if (!host) return;
  host.replaceChildren(
    ...countries.map(country => {
      const item = document.createElement("span");
      const swatch = document.createElement("i");
      if (country.estimate) swatch.className = "is-estimate";
      swatch.style.setProperty("--legend", country.color);
      item.append(swatch, document.createTextNode(
        `${country.name}${country.estimate ? " (est.)" : ""}`
      ));
      return item;
    })
  );
}

function createIcon(name, className = "motion-icon") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  svg.setAttribute("class", className);
  svg.setAttribute("aria-hidden", "true");
  use.setAttribute("href", `#icon-${name}`);
  svg.appendChild(use);
  return svg;
}

function createStoryBlocks(host, blocks) {
  if (!host) return;
  blocks.forEach(block => {
    const article = document.createElement("article");
    article.className = "copy-block reveal";

    article.appendChild(createParagraph(block.label, "block-label"));

    const title = document.createElement("h3");
    title.textContent = block.title;
    article.appendChild(title);

    block.body.forEach(text => article.appendChild(createParagraph(text)));

    if (block.icons.length) {
      const iconLine = document.createElement("div");
      iconLine.className = "icon-line";
      iconLine.setAttribute("aria-hidden", "true");
      block.icons.forEach(name => {
        const icon = createIcon(
          name,
          name === "bike"
            ? "motion-icon bike-icon"
            : host.id === "streetFlow"
              ? "motion-icon"
              : "wide-icon motion-icon"
        );
        iconLine.appendChild(icon);
      });
      article.appendChild(iconLine);
    }

    host.appendChild(article);
  });
}

function applyContent() {
  document.title = content.pageTitle;
  setText("brandText", content.pageTitle);
  document.querySelector(".brand")?.setAttribute("aria-label", content.pageTitle);

  setText("navGreetings", content.navigation.greetingWays);
  setText("navStatistics", content.navigation.statistics);
  setText("navCanteen", content.navigation.canteenChoices);
  setText("navLimits", content.navigation.limits);

  setText("heroEyebrow", content.hero.eyebrow);
  setText("heroTitle", content.hero.title);
  setText("heroTitleAccent", content.hero.titleAccent);
  const countryList = document.getElementById("countryList");
  if (countryList) {
    countryList.replaceChildren(
      ...content.hero.countries.map(country => {
        const item = document.createElement("li");
        item.textContent = country;
        return item;
      })
    );
  }
  document.getElementById("scrollCue")?.setAttribute("aria-label", content.hero.scrollLabel);

  setText("introEyebrow", content.introduction.eyebrow);
  setText("lede-title", content.introduction.title);
  setText("introBody", content.introduction.paragraphs.join(" "));

  setText("streetChapter", content.street.chapter);
  setText("street-title", content.street.title);
  createStoryBlocks(document.getElementById("streetFlow"), content.street.paragraphs);

  setText("statisticsEyebrow", content.statistics.eyebrow);
  setText("statistics-title", content.statistics.title);
  setText("chartSource", content.statistics.source);
  document.getElementById("chartPlot")?.setAttribute(
    "aria-label",
    content.statistics.chartLabel
  );

  renderCountryLegend(document.getElementById("chartLegend"));
  renderCountryLegend(document.getElementById("miniChartLegend"));

  const analysis = document.getElementById("analysisCopy");
  if (analysis) {
    analysis.replaceChildren(
      ...content.statistics.paragraphs.map(text =>
        createParagraph(text, "analysis-paragraph")
      )
    );
  }

  setText("canteenChapter", content.canteen.chapter);
  setText("canteen-title", content.canteen.title);
  createStoryBlocks(document.getElementById("canteenFlow"), content.canteen.paragraphs);

  setText("uaiEyebrow", content.uncertaintyAvoidance.eyebrow);
  setText("interpretation-title", content.uncertaintyAvoidance.title);
  setText("uaiCountry", content.uncertaintyAvoidance.country);
  const number = document.getElementById("uaiNumber");
  if (number) number.dataset.count = content.uncertaintyAvoidance.score;
  const uaiParagraphs = document.getElementById("uaiParagraphs");
  if (uaiParagraphs) {
    uaiParagraphs.replaceChildren(
      ...content.uncertaintyAvoidance.paragraphs.map(text =>
        createParagraph(text, "reveal")
      )
    );
  }

  setText("limitsEyebrow", content.limits.eyebrow);
  setText("limits-title", content.limits.title);
  const limitsList = document.getElementById("limitsList");
  if (limitsList) {
    limitsList.replaceChildren(
      ...content.limits.paragraphs.map(text => createParagraph(text, "reveal"))
    );
  }

  setText("conclusionEyebrow", content.conclusion.eyebrow);
  setText("conclusion-title", content.conclusion.title);
  setText("conclusionParagraph", content.conclusion.paragraph);
  setText("sourceLink", content.footer.sourceName);
  setText("footerPageLabel", content.footer.pageLabel);
  document.getElementById("sourceLink")?.setAttribute("href", content.footer.sourceUrl);
}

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
    label.textContent = dimension.name;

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

function renderMiniChart() {
  const plot = document.getElementById("miniChartPlot");
  if (!plot) return;

  const focusedDimensions = dimensions.filter(dimension => dimension.focus);
  plot.style.gridTemplateColumns = `repeat(${focusedDimensions.length}, minmax(0, 1fr))`;
  plot.setAttribute(
    "aria-label",
    `Grouped bar chart comparing five countries on ${focusedDimensions
      .map(dimension => dimension.name.toLowerCase())
      .join(" and ")}`
  );

  focusedDimensions.forEach((dimension, dimensionIndex) => {
    const group = document.createElement("div");
    group.className = "mini-dimension";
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
    bars.className = "mini-bars";
    countries.forEach((country, countryIndex) => {
      const value = dimension.values[countryIndex];
      const bar = document.createElement("button");
      bar.type = "button";
      bar.className = `mini-bar${country.estimate ? " is-estimate" : ""}`;
      bar.style.setProperty("--height", `${value}%`);
      bar.style.setProperty("--bar-color", country.color);
      bar.style.setProperty(
        "--delay",
        `${dimensionIndex * 120 + countryIndex * 35}ms`
      );
      bar.dataset.tooltip = `${country.name}: ${value}`;
      bar.setAttribute(
        "aria-label",
        `${country.name}${country.estimate ? ", estimated" : ""}: ${value} in ${dimension.name}`
      );
      bars.appendChild(bar);
    });

    const label = document.createElement("div");
    label.className = "mini-dimension-label";
    label.textContent = dimension.name;

    group.append(bars, label);
    plot.appendChild(group);
  });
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

function setupStatisticsSequence() {
  const section = document.getElementById("statistics");
  const stage = document.getElementById("statisticsStage");
  const chartPage = document.getElementById("statisticsChartPage");
  const analysis = document.getElementById("statisticsAnalysis");
  const panel = document.getElementById("analysisChartPanel");
  const copy = document.getElementById("analysisCopy");
  const flightLayer = document.getElementById("chartFlightLayer");
  const sourcePlot = document.getElementById("chartPlot");
  const miniPlot = document.getElementById("miniChartPlot");
  if (
    !section ||
    !stage ||
    !chartPage ||
    !analysis ||
    !panel ||
    !copy ||
    !flightLayer ||
    !sourcePlot ||
    !miniPlot
  ) {
    return;
  }

  const sourceGroups = Array.from(sourcePlot.querySelectorAll(".dimension.is-focus"));
  const targetGroups = Array.from(miniPlot.querySelectorAll(".mini-dimension"));
  const sourceBars = sourceGroups.map(group => group.querySelector(".bars"));
  const targetBars = targetGroups.map(group => group.querySelector(".mini-bars"));
  const desktopQuery = window.matchMedia("(min-width: 821px)");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const flights = targetBars.map(targetBarSet => {
    const clone = targetBarSet.cloneNode(true);
    clone.classList.add("flight-bars");
    clone.querySelectorAll("button").forEach(button => {
      button.tabIndex = -1;
      button.removeAttribute("aria-label");
    });
    flightLayer.appendChild(clone);
    return clone;
  });

  let measurements = [];
  let frame = 0;

  const clamp = (value, min = 0, max = 1) =>
    Math.min(Math.max(value, min), max);
  const smoothstep = (start, end, value) => {
    const amount = clamp((value - start) / (end - start));
    return amount * amount * (3 - 2 * amount);
  };
  const lerp = (start, end, amount) => start + (end - start) * amount;

  const measure = () => {
    const stageRect = stage.getBoundingClientRect();
    measurements = flights.map((flight, index) => {
      const sourceRect = sourceBars[index].getBoundingClientRect();
      const targetRect = targetBars[index].getBoundingClientRect();
      return {
        sourceX: sourceRect.left - stageRect.left,
        sourceY: sourceRect.top - stageRect.top,
        sourceWidth: sourceRect.width,
        sourceHeight: sourceRect.height,
        targetX: targetRect.left - stageRect.left,
        targetY: targetRect.top - stageRect.top,
        targetWidth: targetRect.width,
        targetHeight: targetRect.height
      };
    });
  };

  const resetDesktopState = () => {
    section.style.removeProperty("--stats-progress");
    section.style.removeProperty("--non-focus-opacity");
    chartPage.style.removeProperty("opacity");
    chartPage.style.removeProperty("pointer-events");
    panel.style.removeProperty("opacity");
    panel.style.removeProperty("transform");
    copy.style.removeProperty("opacity");
    copy.style.removeProperty("transform");
    analysis.removeAttribute("aria-hidden");
    analysis.inert = false;
    chartPage.inert = false;
    sourceBars.forEach(barSet => {
      barSet.style.removeProperty("opacity");
      barSet.querySelectorAll("button").forEach(button => {
        button.tabIndex = 0;
      });
    });
    flights.forEach(flight => {
      flight.style.removeProperty("opacity");
      flight.style.removeProperty("transform");
      flight.style.removeProperty("width");
      flight.style.removeProperty("height");
    });
  };

  const update = () => {
    frame = 0;
    if (!desktopQuery.matches) {
      resetDesktopState();
      return;
    }

    const travel = Math.max(section.offsetHeight - window.innerHeight, 1);
    const progress = clamp(-section.getBoundingClientRect().top / travel);
    section.style.setProperty("--stats-progress", progress.toFixed(4));
    section.style.setProperty(
      "--non-focus-opacity",
      String(1 - smoothstep(0.05, 0.28, progress) * 0.84)
    );

    const chartReveal = 1 - smoothstep(0.56, 0.72, progress);
    const copyReveal = smoothstep(0.6, 0.8, progress);
    const miniReveal = smoothstep(0.6, 0.8, progress);
    const flightReveal = smoothstep(0.06, 0.16, progress) *
      (1 - smoothstep(0.72, 0.88, progress));
    const showAnalysis = progress >= 0.6;

    chartPage.style.opacity = String(reducedMotionQuery.matches ? (showAnalysis ? 0 : 1) : chartReveal);
    chartPage.style.pointerEvents = showAnalysis ? "none" : "";
    chartPage.inert = showAnalysis;
    analysis.toggleAttribute("aria-hidden", !showAnalysis);
    analysis.inert = !showAnalysis;

    sourceBars.forEach(barSet => {
      barSet.style.opacity = String(1 - flightReveal);
      barSet.querySelectorAll("button").forEach(button => {
        button.tabIndex = flightReveal > 0.5 ? -1 : 0;
      });
    });

    panel.style.opacity = String(miniReveal);
    copy.style.opacity = String(copyReveal);

    flights.forEach((flight, index) => {
      const measurement = measurements[index];
      if (!measurement) return;
      const stagger = index * 0.025;
      const amount = reducedMotionQuery.matches
        ? 1
        : smoothstep(0.14 + stagger, 0.66 + stagger, progress);
      const x = lerp(measurement.sourceX, measurement.targetX, amount);
      const y = reducedMotionQuery.matches
        ? measurement.targetY
        : lerp(measurement.sourceY, measurement.targetY, amount) -
          Math.sin(amount * Math.PI) * Math.min(window.innerHeight * 0.08, 72);
      const scaleX = lerp(measurement.sourceWidth / measurement.targetWidth, 1, amount);
      const scaleY = lerp(measurement.sourceHeight / measurement.targetHeight, 1, amount);

      flight.style.width = `${measurement.targetWidth}px`;
      flight.style.height = `${measurement.targetHeight}px`;
      flight.style.transform =
        `translate3d(${x}px, ${y}px, 0) scale(${scaleX}, ${scaleY})`;
      flight.style.opacity = reducedMotionQuery.matches
        ? "0"
        : String(flightReveal);
    });
  };

  const queueUpdate = () => {
    if (frame) return;
    frame = requestAnimationFrame(update);
  };
  const remeasure = () => {
    measure();
    queueUpdate();
  };

  window.addEventListener("scroll", queueUpdate, { passive: true });
  window.addEventListener("resize", remeasure);
  desktopQuery.addEventListener("change", remeasure);
  reducedMotionQuery.addEventListener("change", queueUpdate);
  window.addEventListener("load", remeasure, { once: true });

  requestAnimationFrame(() => {
    measure();
    update();
  });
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

applyContent();
renderBarChart();
renderMiniChart();
setupReveals();
setupChartAnimation();
setupStatisticsSequence();
setupCounters();
setupSectionStates();
setupParallax();
