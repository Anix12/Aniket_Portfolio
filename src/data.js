// All the page's words live here, so updating the portfolio means editing this one file.

export const profile = {
  name: "Aniket Adhav",
  role: "Software Engineer",
  location: "Pune, India",
  intro:
    "Full-stack software engineer. I build fast, reliable web and mobile apps with React, React Native, Node.js and Laravel, from the database to the last pixel.",
  email: "adhavaniket1221@gmail.com",
  photo: "profile.jpg", // add your photo as public/profile.jpg
  resume: "resume.pdf",
  links: {
    github: "https://github.com/Anix12",
    linkedin: "https://linkedin.com/in/aniket-adhav",
    leetcode: "https://leetcode.com/u/Aniket1221/",
    x: "https://x.com/Aniket_3_13",
  },
};

export const about = [
  "I'm a full-stack software engineer from Pune. For the last six months I've been shipping production features at LeadsZone, an AI-powered CRM: APIs, integrations, dashboards and an Android app used by real teams every day.",
  "I like turning messy real-world problems into simple screens, and I care about the details that make software dependable: clean data, fast pages and code a teammate can pick up.",
  "Before LeadsZone I built full-stack MERN projects and solved 100+ LeetCode problems to sharpen my data structures and algorithms.",
];

export const experience = [
  {
    role: "Software Engineer",
    company: "LeadsZone · AI-powered CRM",
    place: "Pune · Full-time",
    period: "Jun 2026 – Present",
    points: [
      "Built the WhatsApp Cloud API module: shared inbox, approved templates and the WhatsApp chat on each lead's timeline, on web and Android.",
      "Worked on AI voice calling: AI agents that call leads in Indian languages, with call logs, outcomes and recordings in the CRM.",
      "Developed features in the LeadsZone Android app (React Native, Expo): calling, follow-ups and lead details.",
      "Built the parent and student dashboards for LeadsZone Academics, the school and college management product.",
      "Shipped through GitHub pull requests with CI/CD that deploys to AWS on every merge.",
    ],
    stack: ["Laravel", "React", "React Native", "MySQL", "AWS"],
  },
];

export const featured = {
  name: "LeadsZone AI-powered CRM",
  summary:
    "A multi-company CRM for education and sales teams: leads come in from ads and websites, agents call and message them, and managers see every step live.",
  features: [
    ["Lead management", "Pipelines, custom fields, filters, assignment rules and bulk actions."],
    ["Calling", "Power dialer and IVR calling with recordings on every lead."],
    ["WhatsApp API", "Shared inbox, templates, broadcasts and an AI WhatsApp agent."],
    ["AI voice agents", "Outbound AI calls in 9 Indian languages with outcome detection."],
    ["Lead ads", "Meta and Google lead forms flow straight into campaigns."],
    ["Reports", "Call, stage and follow-up reports plus a live team floor."],
    ["Android app", "Agents call, follow up and chat from their phone."],
  ],
  stack: ["Laravel", "React", "React Native", "MySQL", "AWS EC2"],
  links: [
    ["Website", "https://leadszone.ai"],
    ["Android app", "https://play.google.com/store/apps/details?id=ai.leadszone.app"],
  ],
};

export const projects = [
  {
    name: "URL shortener with AI",
    when: "Nov 2024 – Mar 2025",
    text: "Custom short links with click analytics, JWT login and AI-written summaries and tags for each link.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: "projects/url-shortener.webp",
    live: "https://url-shortner-ochre-phi.vercel.app/",
    code: "https://github.com/Anix12/Url-Shortner",
  },
  {
    name: "Wanderlust",
    when: "Jan 2024 – May 2024",
    text: "A rental listing platform with login, image uploads on Cloudinary and map locations for every listing.",
    stack: ["Node.js", "Express", "EJS", "MongoDB"],
    image: "projects/wanderlust.webp",
    live: "https://wanderlust-tjf3.onrender.com/listings",
    code: "https://github.com/Anix12/Wanderlust",
  },
  {
    name: "Freelancer Hub",
    when: "2024",
    text: "A freelancer marketplace with job listings, applications and user accounts.",
    stack: ["Node.js", "Express", "EJS", "MongoDB"],
    image: "projects/freelancer.webp",
    code: "https://github.com/Anix12/FreelancerHub",
  },
];

export const skills = [
  ["Languages", ["Java", "JavaScript", "PHP", "SQL"]],
  ["Frontend", ["React", "React Native (Expo)", "HTML", "CSS"]],
  ["Backend", ["Laravel", "Node.js", "Express", "REST APIs"]],
  ["Data", ["MySQL", "MongoDB"]],
  ["Cloud and tools", ["AWS EC2", "Git", "GitHub Actions", "Vercel", "Render"]],
  ["Integrations", ["WhatsApp Cloud API", "Meta Lead Ads", "Telephony / IVR"]],
];

export const education = [
  { title: "B.E., Electronics & Telecommunication", place: "PES Modern College of Engineering, Pune", when: "2022 – 2026" },
  { title: "HSC, Science (82.33%)", place: "S.S.D Higher Secondary School, Pune", when: "2021 – 2022" },
  { title: "SSC (80%)", place: "Nutan School", when: "2019 – 2020" },
];

export const stats = [
  ["6 mo", "full-time engineering"],
  ["100+", "LeetCode problems solved"],
  ["4", "shipped projects"],
];

export const marquee = ["React", "React Native", "Node.js", "Express", "Laravel", "MySQL", "MongoDB", "AWS", "Java", "JavaScript", "REST APIs", "Git", "GitHub Actions", "Expo"];

