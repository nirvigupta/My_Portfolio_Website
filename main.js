const API_BASE_URL = "https://my-portfolio-website-4e95.onrender.com";

const technicalSkills = [
  { name: "Java", level: 90 },
  { name: "Spring Boot", level: 84 },
  { name: "HTML, CSS, JavaScript", level: 88 },
  { name: "SQL / DBMS", level: 82 },
  { name: "OOPs & Data Structures", level: 86 },
  { name: "GitHub / Postman / VS Code", level: 80 },
];

const softSkills = [
  { name: "Problem Solving", level: 92 },
  { name: "Adaptability", level: 88 },
  { name: "Communication", level: 82 },
  { name: "Team Collaboration", level: 84 },
  { name: "Learning Agility", level: 90 },
  { name: "Professional Ownership", level: 80 },
];

const fallbackProjects = [
  {
    title: "Student Management System",
    category: "Full Stack Project",
    summary:
      "A full-stack student management system built with Spring Boot and MySQL, enhanced with face recognition for student identification and REST API based application flow.",
    highlights: [
      "Built CRUD workflows for student records",
      "Integrated face recognition for student identification",
      "Used Spring Boot, REST APIs, and Thymeleaf",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "MySQL",
      "HTML",
      "CSS",
      "Thymeleaf",
      "Face Recognition",
    ],
    githubUrl: "https://github.com/nirvigupta",
  },
  {
    title: "Portfolio Website",
    category: "Frontend Project",
    summary:
      "A responsive personal portfolio website developed using HTML, CSS, and JavaScript to showcase projects, skills, and professional profile in a modern way.",
    highlights: [
      "Responsive dark UI design",
      "Smooth scrolling and animations",
      "Professional project showcase layout",
    ],
    techStack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/nirvigupta",
  },
];

const typingRoles = [
  "Java full-stack experiences.",
  "Spring Boot REST APIs.",
  "responsive frontend interfaces.",
  "placement-ready portfolio projects.",
];

const preloader = document.getElementById("preloader");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const typingText = document.getElementById("typingText");
const projectGrid = document.getElementById("projectGrid");
const projectNote = document.getElementById("projectNote");
const technicalSkillsContainer = document.getElementById("technicalSkills");
const softSkillsContainer = document.getElementById("softSkills");
const contactForm = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

window.addEventListener("load", () => {
  preloader.classList.add("hidden");
});

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

function renderSkills(container, items) {
  const getSkillLabel = (level) => {
    if (level >= 90) {
      return "Advanced";
    }

    if (level >= 84) {
      return "Strong";
    }

    return "Capable";
  };

  container.innerHTML = items
    .map(
      (skill) => `
        <div class="skill-tile">
          <div class="skill-tile__top">
            <span class="skill-dot"></span>
            <span>${skill.name}</span>
          </div>
          <span class="skill-tag">${getSkillLabel(skill.level)}</span>
        </div>
      `
    )
    .join("");
}

function renderProjects(projects) {
  projectGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="card project-card reveal">
          <div class="project-top">
            <div>
              <span class="project-category">${project.category}</span>
              <h3>${project.title}</h3>
            </div>
            <i class="fa-solid fa-arrow-up-right-dots card-label"></i>
          </div>
          <p>${project.summary}</p>
          <ul class="clean-list">
            ${project.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
          </ul>
          <div class="tech-stack">
            ${project.techStack.map((tech) => `<span>${tech}</span>`).join("")}
          </div>
          <div class="project-links">
            <a href="${project.githubUrl}" target="_blank" rel="noreferrer">
              <i class="fa-brands fa-github"></i> View on GitHub
            </a>
          </div>
        </article>
      `
    )
    .join("");

  observeRevealElements();
}

function startTypingAnimation(words) {
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const currentWord = words[wordIndex];

    if (deleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    typingText.textContent = currentWord.slice(0, charIndex);

    let delay = deleting ? 40 : 80;

    if (!deleting && charIndex === currentWord.length) {
      delay = 1400;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 220;
    }

    window.setTimeout(tick, delay);
  };

  tick();
}

function observeRevealElements() {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.18 }
  );

  elements.forEach((element) => observer.observe(element));
}

async function loadProjects() {
  try {
    const response = await fetch(`${API_BASE_URL}/projects`);

    if (!response.ok) {
      throw new Error("Unable to fetch projects from API.");
    }

    const projects = await response.json();
    renderProjects(projects);
    projectNote.textContent = "Projects are currently being loaded from the Spring Boot backend.";
  } catch (error) {
    renderProjects(fallbackProjects);
    projectNote.textContent =
      "Backend is currently unavailable, so the website is showing local fallback project data.";
  }
}

function validateContactForm({ name, email, message }) {
  if (!name.trim() || !email.trim() || !message.trim()) {
    return "Please fill in all fields before submitting.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return "Please enter a valid email address.";
  }

  if (message.trim().length < 10) {
    return "Please write a slightly longer message so I can understand your request.";
  }

  return null;
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const nameInput = contactForm.elements["name"];
  const emailInput = contactForm.elements["email"];
  const messageInput = contactForm.elements["message"];

  const payload = {
    name: nameInput.value,
    email: emailInput.value,
    message: messageInput.value,
  };

  const errorMessage = validateContactForm(payload);

  if (errorMessage) {
    formStatus.textContent = errorMessage;
    formStatus.className = "form-status error";
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  formStatus.textContent = "Sending your message...";
  formStatus.className = "form-status";

  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("The backend rejected the request.");
    }

    await response.json();
    contactForm.reset();
    formStatus.textContent = "Message sent successfully. Thank you for reaching out.";
    formStatus.className = "form-status success";
  } catch (error) {
    formStatus.textContent =
      "The backend is not reachable right now. Start the Spring Boot server and MySQL, then try again.";
    formStatus.className = "form-status error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send Message";
  }
});

function setupScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        navAnchors.forEach((anchor) => {
          anchor.classList.toggle(
            "active",
            anchor.getAttribute("href") === `#${entry.target.id}`
          );
        });
      });
    },
    {
      threshold: 0.45,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

renderSkills(technicalSkillsContainer, technicalSkills);
renderSkills(softSkillsContainer, softSkills);
startTypingAnimation(typingRoles);
observeRevealElements();
setupScrollSpy();
loadProjects();
