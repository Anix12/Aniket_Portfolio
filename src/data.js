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
  "I'm a full-stack software engineer from Pune. In six months at LeadsZone I've shipped production features across five product areas — WhatsApp, AI voice calling, the Android app, an HR and payroll platform and an education platform — used by real teams every day.",
  "I like turning messy real-world problems into simple screens, and I care about the details that make software dependable: clean data, fast pages and code a teammate can pick up.",
  "Before LeadsZone I built full-stack MERN projects and solved 150+ LeetCode questions to sharpen my data structures and algorithms.",
];

export const experience = [
  {
    role: "Software Engineer",
    company: "LeadsZone · AI-powered CRM",
    place: "Pune · Full-time",
    period: "Jun 2026 – Present",
    // headline numbers: only facts that are public or about my own work, no client data
    impact: [
      ["5", "product areas shipped"],
      ["9", "Indian languages in AI calling"],
      ["2", "platforms: web + Android"],
      ["CI/CD", "GitHub Actions to AWS"],
    ],
    points: [
      "Built the WhatsApp Cloud API module end to end: shared inbox, approved templates and the full chat on each lead, so agents reply from one screen instead of personal phones.",
      "Worked on AI voice calling that phones new leads in 9 Indian languages and saves the outcome and recording to the CRM, so teams follow up only on interested leads.",
      "Shipped features in the LeadsZone Android app (React Native, Expo) used by field and calling agents: calling, follow-ups and lead details.",
      "Built SalaryRoll, a multi-company HR and payroll SaaS: selfie face-punch attendance with GPS geofence, leave approvals and Indian payroll (PF, ESIC, PT, TDS), live on Google Play.",
      "Built the parent and student dashboards for LeadsZone Academics, giving families attendance, fees and results in one place.",
      "Worked in a feature-branch and pull-request flow with GitHub Actions deploying to AWS on every merge.",
    ],
    stack: ["Laravel", "React", "React Native", "MySQL", "AWS"],
  },
];

export const companyProjects = [{
  name: "LeadsZone AI-powered CRM",
  impact: [
    ["7", "core product modules"],
    ["9", "languages for AI calls"],
    ["2", "platforms, one backend"],
  ],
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
},
{
  name: "SalaryRoll HR & payroll",
  impact: [
    ["6", "HR modules"],
    ["4", "statutory deductions: PF, ESIC, PT, TDS"],
    ["Live", "on Google Play"],
  ],
  summary:
    "A multi-company HR and payroll SaaS: staff punch in with a selfie on their phone, managers approve leave, and payroll runs with Indian statutory deductions.",
  features: [
    ["Employees", "Employee records, documents and branch-wise teams."],
    ["Face punch attendance", "Selfie check-in with face match and a GPS geofence."],
    ["Leave and advances", "Requests with manager and branch approvals."],
    ["Payroll", "PF, ESIC, state-wise PT and TDS with payslips."],
    ["Recruitment", "Job posts, candidate pipeline and interview links."],
    ["Android app", "Published on Google Play for employees."],
  ],
  stack: ["Laravel", "React", "React Native", "MySQL", "AWS"],
  links: [
    ["Website", "https://salaryroll.com"],
    ["Android app", "https://play.google.com/store/apps/details?id=com.salaryroll.app"],
  ],
}];

export const projects = [
  {
    name: "URL shortener with AI",
    impact: "AI writes a summary and tags for every link",
    when: "Nov 2024 – Mar 2025",
    text: "Custom short links with click analytics, JWT login and AI-written summaries and tags for each link.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: "projects/url-shortener.webp",
    live: "https://url-shortner-ochre-phi.vercel.app/",
    code: "https://github.com/Anix12/Url-Shortner",
  },
  {
    name: "Wanderlust",
    impact: "Full booking-style flow, live on Render",
    when: "Jan 2024 – May 2024",
    text: "A rental listing platform with login, image uploads on Cloudinary and map locations for every listing.",
    stack: ["Node.js", "Express", "EJS", "MongoDB"],
    image: "projects/wanderlust.webp",
    live: "https://wanderlust-tjf3.onrender.com/listings",
    code: "https://github.com/Anix12/Wanderlust",
  },
  {
    name: "Freelancer Hub",
    impact: "Jobs, applications and accounts in one app",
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
  ["150+", "LeetCode questions solved"],
  ["5", "shipped projects"],
];

export const marquee = ["React", "React Native", "Node.js", "Express", "Laravel", "MySQL", "MongoDB", "AWS", "Java", "JavaScript", "REST APIs", "Git", "GitHub Actions", "Expo"];

