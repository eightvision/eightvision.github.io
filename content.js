/*
 * Everything on the page comes from this file.
 * Replace the sample projects and bio with your own content, then reload.
 */
window.SITE = {
  name: "Pranav",
  role: "Backend Engineer",
  tagline: "Building APIs and learning systems",
  avatar: "assets/me.jpeg",

  links: [
    { label: "GitHub", href: "https://github.com/eightvision", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/badgujarpranav", icon: "linkedin" },
    { label: "Email", href: "mailto:ethpranav@gmail.com", icon: "mail" }
  ],

  // Optional: add { name, href, avatar } entries and the section appears.
  organizations: [],

  about: [
    "Hi, I'm Pranav Badgujar.",
    "I like building software and figuring out how things work under the hood.",
    "This is where I keep the projects I'm working on."
  ],

  stack: [
    { name: "HTML5", icon: "assets/tech/html.svg" },
    { name: "CSS3", icon: "assets/tech/css.svg" },
    { name: "JavaScript", icon: "assets/tech/javascript.svg" },
    { name: "Python", icon: "assets/tech/python.svg" },
    { name: "React", icon: "assets/tech/react.svg" },
    { name: "Next.js", icon: "assets/tech/nextjs.svg", invertOnLight: true },
    { name: "Node.js", icon: "assets/tech/nodejs.svg" },
    { name: "Express", icon: "assets/tech/express.svg", iconLight: "assets/tech/express-light.svg" },
    { name: "PostgreSQL", icon: "assets/tech/postgresql.svg" },
    { name: "Docker", icon: "assets/tech/docker.svg" },
    { name: "Postman", icon: "assets/tech/postman.svg" }
  ],

  // The bongo cat panel replaces the old showcase video.
  showcase: {
    target: "The quick brown fox jumps over the lazy dog.",
    placeholder: "Start typing here...",
    messages: [
      "meow~ keep typing!",
      "purrr... nice clicks!",
      "i'm helping!",
      "*bonk bonk bonk*",
      "you type, i bonk."
    ]
  },

  // Sample cards — replace name, description, tags, language, and href.
  // Optional: add image: "assets/project.png" to use a screenshot.
  projects: [
    {
      owner: "eightvision",
      name: "portfolio",
      description: "The site you're looking at — a dependency-free personal page with a dark theme and a bento project grid.",
      tags: ["html", "css", "javascript"],
      language: "JavaScript",
      color: "#f1e05a",
      stars: 0,
      forks: 0,
      hue: 220,
      hue2: 260,
      href: "https://github.com/eightvision"
    },
    {
      owner: "eightvision",
      name: "Neetwork- Unreleased",
      description: "A NEET counselling platform with actual NEET Cut-Offs Data arranged for you to view and export.",
      tags: ["typescript", "nextjs", "python"],
      language: "TypeScript",
      color: "#3178c6",
      stars: 0,
      forks: 0,
      hue: 210,
      hue2: 240,
      href: "https://github.com/eightvision"
    },
    {
      owner: "eightvision",
      name: "sol-pay-app",
      description: "Built for MLH Solana Hackathon 2026, UPI inspired Pay to QR App.",
      tags: ["rust", "anchor", "solana"],
      language: "Rust",
      color: "#B7410E",
      stars: 0,
      forks: 0,
      hue: 25,
      hue2: 45,
      href: "https://github.com/eightvision"
    },
  ]
};
