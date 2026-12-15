// ─────────────────────────────────────────────────────────────
//  ALL SITE TEXT LIVES HERE. Edit this file to update the site.
//  Anything marked TODO is a placeholder — replace it with real info.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Phudit Torsricharoen",
  shortName: "PHUDIT",
  nameThai: "ภูดิศ ต่อศรีเจริญ",
  firstName: "Phudit",
  title: ["Software", "Developer"],
  tagline: [
    "Curious, hands-on builder.",
    "Database to dashboard.",
    "Thinks like a player, not just a coder.",
  ],
  bio: "I'm Phudit, a Digital Engineering student at SIIT, Thammasat University. I build software end to end — from database design to the web dashboards people actually use — and I'm looking for an internship where I can ship real things with a real team.",
  status: "Open to internships",
  location: "Thailand",
  timeZone: "Asia/Bangkok",
  photo: "/me.jpg", // cropped from your résumé — replace public/me.jpg to change it
};

export const links = {
  email: "phudit.tor@gmail.com",
  linkedin: "https://www.linkedin.com/in/phudit-torsricharoen-b898183a9",
  resume: "/resume.pdf",
};

export const about = {
  heading: `Hi, I'm ${site.firstName}.`,
  paragraph:
    "I like understanding how a system works from the bottom up: how data is modelled, how it travels through a backend, how it runs on a Linux box in the cloud, and how it finally shows up on a screen. Outside of coursework I design games and events, which taught me to think about the person using what I build — not only the logic behind it.",
  stats: [
    { value: "3.12", label: "GPA" },
    { value: "7.0", label: "IELTS-equivalent English" },
    { value: "100+", label: "Hours in tech" },
  ],
};

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "C", "JavaScript", "HTML/CSS"] },
  {
    group: "Data & Backend",
    items: ["Node.js", "NestJS", "Express.js", "SQL"],
  },
  {
    group: "Cloud & Infra",
    items: ["AWS Services", "Security Groups", "Systems Manager"],
  },
  { group: "Design & UX", items: ["Godot", "Spine", "LibreSprite", "Krita"] },
];

export const education = {
  school: "Sirindhorn International Institute of Technology (SIIT)",
  university: "Thammasat University",
  degree: "Bachelor of Engineering — Digital Engineering",
  period: "Rangsit Campus · Aug 2024 – May 2028 (expected)",
  gpa: "", // TODO: e.g. "3.50" — leave empty to hide
  note: "",
  languages: [
    { name: "Thai", level: "Native" },
    { name: "English", level: "TU-GET — IELTS 7.0 equivalent" },
  ],
};

// Add competitions, hackathons, certificates, scholarships, club roles...
// The section hides itself while this list is empty.
export const awards: { date: string; title: string; detail: string }[] = [
  // { date: "JUN 2026", title: "Finalist — Some Hackathon", detail: "What you built, in one line." },
];

export const experience: {
  start: string;
  end: string;
  type: string;
  role: string;
  org: string;
  url?: string;
  bullets: string[];
  tags: string[];
}[] = [
  {
    start: "2026", // TODO: e.g. "Mar 2026"
    end: "2026", // TODO: e.g. "Apr 2026"
    type: "Internship",
    role: "Software Development Intern",
    org: "Infuse",
    url: "https://www.infuse.co.th/",
    bullets: [
      "Worked on an IoT automation platform that helps farmers monitor and control their farms.",
      "Sat at the same table as professional developers — pinpointing problems and proposing solutions as part of the team's process.",
      "Learned how a production team plans, reviews and ships, in a short but intensive placement.",
    ],
    tags: ["IoT", "Automation", "Teamwork"],
  },
];

export const projects: {
  title: string;
  description: string;
  image?: string; // put screenshots / GIFs in public/projects/
  tags: string[];
  code?: string;
  demo?: string;
}[] = [
  {
    title: "Godot Game", // TODO: real name
    description:
      "A 2.5D roguelike I'm currently developing. You play a raccoon chef trying to restore his master's scripture and save the world from gluttonous evil monsters called the Voidmaws.",
    image: "", // TODO: add a screenshot, e.g. "/projects/game.png"
    tags: ["Godot", "GDScript", "Roguelike", "2.5D", "Game design"],
    code: "",
    demo: "",
  },
  {
    title: "Database System Project", // TODO: real name
    description:
      "An interactive web dashboard for managing a simulated fast-food restaurant, built on MySQL with JavaScript. Created as the final project for my Database Systems course.",
    image: "/08.12.2026_23.03.58_REC.gif",
    tags: ["MySQL", "JavaScript", "Database design", "Web dashboard"],
    code: "",
    demo: "",
  },
];

export const contact = {
  headline: ["Let's build", "something", "great."],
  text: "Have an internship, a project, or an idea worth shipping? I'm open to opportunities and collaborations. Email is the fastest way to reach me.",
};
