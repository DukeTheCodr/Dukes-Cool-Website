/* ==============================
   CUSTOMIZE YOUR WEBSITE HERE
   ============================== */

const profile = {
  name: "DUKE",
  role: "CYBERSECURITY STUDENT & CREATOR",
  intro: "Exploring the systems beneath the surface, learning to break, secure, and build better technology.",
  email: "hello@example.com",

  aboutLead: "I’m curious about how technology works—and what happens when it doesn’t.",
  aboutBody: "Cybersecurity gives me a way to turn curiosity into practical skills. I’m currently learning the fundamentals, building projects, and developing the habits needed to think critically about systems and security.",

  focus: ["Network fundamentals", "Ethical hacking", "Linux & scripting", "Building projects"],
  marquee: ["NETWORKS", "LINUX", "ETHICAL HACKING", "CODING", "DIGITAL FORENSICS", "BUILDING"],

  stats: [
    ["2026", "STARTING YEAR"],
    ["100%", "CURIOUS"],
    ["∞", "LABS TO EXPLORE"]
  ],

  journey: [
    ["NOW", "01", "Learning the fundamentals", "Building a strong foundation in networking, Linux, scripting, and how systems communicate."],
    ["NEXT", "02", "Practicing in labs", "Using controlled environments to develop hands-on skills and document what I learn."],
    ["GOAL", "03", "Competing & contributing", "Joining CTF competitions, creating useful tools, and growing as a security practitioner."]
  ],

  interests: [
    ["01", "CYBERSECURITY", "Learning how systems fail and how to make them stronger."],
    ["02", "CODING", "Turning ideas into scripts, tools, and useful projects."],
    ["03", "LINUX", "Exploring command lines, open-source tools, and powerful workflows."],
    ["04", "HACKING", "Solving puzzles in safe and ethical lab environments."],
    ["05", "TECH", "Keeping up with emerging tools and the future of computing."],
    ["06", "LEARNING", "Taking every challenge as a reason to improve."]
  ]
};

const $ = (selector) => document.querySelector(selector);

$("#brand-name").textContent = `${profile.name}.EXE`;
$("#brand-mark").textContent = profile.name.charAt(0);
$("#hero-name").textContent = `${profile.name}.`;
$("#terminal-name").textContent = profile.name;
$("#profile-sigil").textContent = profile.name.charAt(0);
$("#role-line").innerHTML = profile.role.replace("&", "<span>&amp;</span>");
$("#hero-intro").textContent = profile.intro;
$("#about-lead").textContent = profile.aboutLead;
$("#about-body").textContent = profile.aboutBody;
$("#footer-name").textContent = profile.name;
$("#contact-link").href = `mailto:${profile.email}`;
$("#year").textContent = new Date().getFullYear();

$("#focus-list").innerHTML = profile.focus.map((item) => `<li>${item}</li>`).join("");

const marqueeItems = [...profile.marquee, ...profile.marquee]
  .map((item) => `<span>${item}</span>`).join("");
$("#marquee-track").innerHTML = marqueeItems;

$("#stat-grid").innerHTML = profile.stats
  .map(([value, label]) => `<div class="stat"><strong>${value}</strong><span>${label}</span></div>`).join("");

$("#timeline").innerHTML = profile.journey
  .map(([date, index, title, desc]) => `
    <article class="timeline-item reveal">
      <span class="timeline-date">${date}</span>
      <span class="timeline-index">[ ${index} ]</span>
      <div><div class="timeline-title">${title}</div><div class="timeline-desc">${desc}</div></div>
    </article>`).join("");

$("#interest-grid").innerHTML = profile.interests
  .map(([number, title, desc]) => `
    <article class="interest-card reveal">
      <span class="interest-number">[ ${number} ]</span>
      <h3>${title}</h3>
      <p>${desc}</p>
    </article>`).join("");

const menuButton = $("#menu-button");
menuButton.addEventListener("click", () => {
  const open = document.querySelector(".topbar").classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("nav a").forEach((link) => link.addEventListener("click", () => {
  document.querySelector(".topbar").classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const canvas = $("#matrix-canvas");
const context = canvas.getContext("2d");
let width, height, columns, drops;
function resizeMatrix() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  columns = Math.floor(width / 24);
  drops = Array.from({ length: columns }, () => Math.random() * -50);
}
function drawMatrix() {
  context.fillStyle = "rgba(7, 17, 15, 0.08)";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#79f2a3";
  context.font = "11px DM Mono";
  drops.forEach((drop, index) => {
    const char = String.fromCharCode(0x30A0 + Math.random() * 96);
    context.fillText(char, index * 24, drop * 24);
    if (drop * 24 > height && Math.random() > 0.985) drops[index] = 0;
    drops[index]++;
  });
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  resizeMatrix();
  window.addEventListener("resize", resizeMatrix);
  setInterval(drawMatrix, 55);
}
