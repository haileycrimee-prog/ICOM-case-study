/*
  EDIT THE ENGLISH TEXT IN THIS FILE.
  Keep the quotation marks, commas and brackets in place.
  The website reads these values when index.html opens.
*/
window.SITE_CONTENT = {
  pageTitle: "Cross-Cultural Differences in Campus",

  navigation: {
    greetingWays: "Greeting ways",
    statistics: "Statistics",
    canteenChoices: "Canteen choices",
    limits: "Limits",
  },

  hero: {
    eyebrow: "Campus scenarios",
    title: "Cross-Cultural Differences in Campus:",
    titleAccent: "Greeting Ways and Canteen Choices",
    countries: ["China", "Russia", "Nigeria", "Pakistan", "India"],
    scrollLabel: "Continue to greeting ways",
  },

  introduction: {
    eyebrow: "Social and canteen scenarios",
    title: "Daily campus life",
    paragraphs: [
      "Daily campus encounters show how social expectations differ, and food choices at canteen to some extent reflect various cultural habits.",
      "I regularly meet international students generally from Russia, Nigeria, Pakistan and India on campus.",
      "Their roadside greetings and canteen choices offer a vivid sight into how culture patterns show in everyday behavior.",
    ],
  },

  street: {
    chapter: "01",
    title: "On public walkways",
    paragraphs: [
      {
        label: "Nigeria · Pakistan · India",
        title: "Specific students tend to pause fully when they run into someone they know.",
        body: [
          "After exchanging greetings, they very often start a conversation right on the spot.",
        ],
        icons: ["pause", "chat"],
      },
      {
        label: "Conversation right on the spot",
        title: "I once saw a student riding a bicycle notice a friend, turn back and return to shake his hand.",
        body: [],
        icons: ["bike"],
      },
      {
        label: "Along walkways",
        title: "Groups of three to five international students chatting at length along walkways",
        body: ["Sometimes even directly in the middle of a path."],
        icons: [],
      },
      {
        label: "China",
        title: "Chinese students usually offer a short verbal greeting and continue walking.",
        body: [
          "Handshakes and hugs feel overly formal for casual encounters. Chinese students seldom stay to chat after a casual greeting.",
          "When extended conversation is needed, they tend to arrange in places such as a café or a bench, rather than talking at length by the roadside.",
        ],
        icons: [],
      },
      {
        label: "Russia",
        title: "Russian students also tend to keep roadside greetings brief.",
        body: ["Although they may stop for a short exchange."],
        icons: [],
      },
    ],
  },

  statistics: {
    eyebrow: "Hofstede’s dimensions of culture",
    title: "Country comparison bar charts",
    chartLabel:
      "Grouped bar chart comparing five countries across six Hofstede dimensions",
    source:
      "Geert Hofstede country comparison · (est.) indicates an estimated score",
    countries: [
      { name: "China", estimate: false, color: "#252824" },
      { name: "India", estimate: false, color: "#b5512f" },
      { name: "Nigeria", estimate: true, color: "#efb51e" },
      { name: "Pakistan", estimate: true, color: "#8fa6a1" },
      { name: "Russia", estimate: false, color: "#5f7b74" },
    ],
    dimensions: [
      {
        name: "Power Distance",
        values: [80, 77, 80, 55, 93],
        focus: false,
      },
      {
        name: "Individualism",
        values: [20, 48, 30, 14, 39],
        focus: true,
      },
      {
        name: "Masculinity",
        values: [66, 56, 60, 50, 36],
        focus: false,
      },
      {
        name: "Uncertainty Avoidance",
        values: [30, 40, 55, 70, 95],
        focus: true,
      },
      {
        name: "Long-term Orientation",
        values: [87, 51, 13, 50, 81],
        focus: true,
      },
      {
        name: "Indulgence",
        values: [24, 26, 84, 0, 20],
        focus: false,
      },
    ],
    paragraphs: [
      "These differences can be interpreted through Hofstede’s cultural dimensions framework, supported by established cross-cultural data.",
      "According to Hofstede’s data, China scores 20 for individualism, Pakistan 14, Russia 39 and India 48. The overall low scores marking them as collectivist cultures. In collectivist contexts, maintaining in-group bonds and demonstrating interpersonal warmth are core social values.",
      "However, long-term orientation varies widely. Pakistan (50), India (51), and especially Nigeria (13) score relatively low on long-term orientation, indicating that their cultures lean more toward short-term normative values. They may value more on immediate social connection and present-moment relationships, which helps explain why a casual roadside meeting easily develops into an unplanned and lengthy conversation.",
    ],
  },

  canteen: {
    chapter: "02",
    title: "On the canteen scenarios",
    paragraphs: [
      {
        label: "Self-service counter",
        title: "Russian students very often choose the self-service counter.",
        body: [
          "Dishes are visible and they can see exactly what they are taking.",
        ],
        icons: ["tray"],
      },
      {
        label: "Ordering window",
        title:
          "I have seen students from Nigeria, Pakistan and India at the ordering window.",
        body: ["I have almost never seen a Russian student use it."],
        icons: ["menu"],
      },
      {
        label: "At that window",
        title: "The food is not visible.",
        body: [
          "Students must understand the menu and language to know what will arrive. This uncertainty may make the window less attractive to Russian students.",
        ],
        icons: [],
      },
    ],
  },

  uncertaintyAvoidance: {
    eyebrow: "Uncertainty avoidance",
    title:
      "Uncertainty avoidance offers a useful way to discuss this observation.",
    score: "95",
    country: "Russia",
    paragraphs: [
      "Russia scores 95 for uncertainty avoidance, which is relatively the highest among the countries where other international students come from.",
      "This may suggest a stronger preference for clear routines and predictable choices.",
      "A visible buffet gives Russian students more control and reduces dependence on unfamiliar wording.",
      "The ordering window can still be manageable, but it leaves more to interpretation, especially when language is a barrier.",
      "This does not mean that Russian students dislike trying new food. The process of choosing may matter as much as the food itself.",
    ],
  },

  limits: {
    eyebrow: "Several limits should be considered.",
    title:
      "Hofstede’s figures describe national averages rather than individual people.",
    paragraphs: [
      "The number of observed students is small, and international students are a selected group.",
      "Personalities, religion, English ability, urban or rural upbringing and length of stay abroad can all shape behavior.",
    ],
  },

  conclusion: {
    eyebrow: "Overall",
    title:
      "Campus greetings and canteen choices show how cultural patterns appear in small decisions about stopping, touching and selecting food.",
    paragraph:
      "Hofstede’s dimensions provide useful context to interpret these differences, which also helps improve intercultural communicating and understanding in our campus.",
  },

  footer: {
    sourceName: "Geert Hofstede",
    sourceUrl: "https://geerthofstede.com/",
    pageLabel: "Cross-Cultural Differences in Campus",
  },
};
