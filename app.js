const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sections = [...document.querySelectorAll(".scroll-section")];
const hero = document.querySelector(".hero");
const portrait = document.querySelector("[data-depth-portrait]");
const badge = document.querySelector("[data-swing-badge]");
const badgeStage = document.querySelector(".badge-stage");
const canvas = document.getElementById("bg-canvas");

const projectData = [
  {
    title: "Secure File Storage System",
    problem: "File uploads need a secure web workflow that protects files before storing them in cloud storage.",
    approach: "A Flask app uses Boto3 to upload and download files from AWS S3. Fernet encryption protects file content, and Cloudflare Tunnel provides HTTPS access.",
    verification: "Verification focus: upload/download handling, Fernet encryption and decryption, S3 file operations, and HTTPS access through the tunnel.",
    repo: ""
  },
  {
    title: "Password Generator Tool",
    problem: "Users need a straightforward way to generate passwords with configurable length and character options.",
    approach: "A Python Tkinter GUI lets users set password options, generate a password, and copy the result.",
    verification: "Verification focus: password length and character options, GUI interactions, generation, and copy behavior.",
    repo: ""
  },
  {
    title: "Automated CI/CD Pipeline",
    problem: "Code pushes and pull requests need consistent automated testing and container builds.",
    approach: "GitHub Actions sets up Python, installs dependencies, runs Pytest, and builds a Docker image on pushes and pull requests.",
    verification: "Verification focus: workflow triggers, Python test execution, and Docker image build results.",
    repo: "https://github.com/narendraverma90x/ci_cd_devops"
  },
  {
    title: "QA Internship Work",
    problem: "Web and mobile applications need structured testing to identify defects and usability issues.",
    approach: "At Alit Technology, created and executed test cases and scenarios for web and mobile applications, then reported defects to support resolution.",
    verification: "Verification focus: clear test scenarios, reproducible bug reports, expected versus actual behavior, and retesting fixes.",
    repo: ""
  }
];

const modal = document.getElementById("case-modal");
const modalTitle = document.getElementById("case-title");
const modalNumber = document.getElementById("case-number");
const modalProblem = document.getElementById("case-problem");
const modalApproach = document.getElementById("case-approach");
const modalVerification = document.getElementById("case-verification");
const modalRepo = document.getElementById("case-repo");
let focusBeforeModal = null;

function openProject(index, trigger) {
  const project = projectData[index];
  if (!project) return;
  focusBeforeModal = trigger;
  modalNumber.textContent = `PROJECT / ${String(index + 1).padStart(2, "0")}`;
  modalTitle.textContent = project.title;
  modalProblem.textContent = project.problem;
  modalApproach.textContent = project.approach;
  modalVerification.textContent = project.verification;
  const hasRepo = /^https?:\/\//i.test(project.repo);
  modalRepo.hidden = !hasRepo;
  if (hasRepo) modalRepo.href = project.repo;
  else modalRepo.removeAttribute("href");
  modal.showModal();
  document.body.classList.add("modal-open");
  modal.querySelector(".case-close").focus();
}

function closeProject() {
  if (modal.open) modal.close();
}

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => openProject(Number(button.dataset.project), button));
});
document.querySelectorAll("[data-dismiss-modal]").forEach((button) => {
  button.addEventListener("click", closeProject);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.open) {
    event.preventDefault();
    closeProject();
  }
});
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeProject();
});
modal.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeProject();
});
modal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (focusBeforeModal instanceof HTMLElement) focusBeforeModal.focus();
});

const copyButton = document.getElementById("copy-email");
const copyFeedback = document.getElementById("copy-feedback");
const emailAddress = document.getElementById("contact-email").textContent.trim();
copyButton.addEventListener("click", async () => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(emailAddress);
    } else {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = emailAddress;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand("copy");
      temporaryInput.remove();
      if (!copied) throw new Error("Clipboard copy was declined by the browser.");
    }
    copyFeedback.textContent = "Copied!";
  } catch (error) {
    copyFeedback.textContent = "Copy unavailable — select the email to copy.";
    console.error("Could not copy the contact email.", error);
  }
  window.setTimeout(() => { copyFeedback.textContent = ""; }, 2600);
});

const contactForm = document.getElementById("contact-form");
const contactFeedback = document.getElementById("contact-feedback");
const linkedInHelper = "If LinkedIn blocks direct DMs, message from profile (draft copied when filled).";
function openWhatsAppDraft() {
  if (!contactForm.reportValidity()) return;

  const rawWhatsapp = (contactForm.dataset.whatsapp || "").trim();
  const whatsappDigits = rawWhatsapp.replace(/\D/g, "");
  if (/[x<>]/i.test(rawWhatsapp) || whatsappDigits.length < 11) {
    contactFeedback.textContent = "WhatsApp number is not configured. Update data-whatsapp to continue.";
    return;
  }

  const formData = new FormData(contactForm);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const note = String(formData.get("message") || "").trim();
  const message = [
    "Hello Narendra,",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Message for Narendra: ${note}`
  ].join("\n");
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
  contactFeedback.textContent = linkedInHelper;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  openWhatsAppDraft();
});
contactForm.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && event.target instanceof HTMLInputElement) {
    event.preventDefault();
    openWhatsAppDraft();
  }
});

const linkedInButton = document.getElementById("linkedin-contact-button");
linkedInButton.addEventListener("click", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const messageParts = [
    ["Name", String(formData.get("name") || "").trim()],
    ["Email", String(formData.get("email") || "").trim()],
    ["Message for Narendra", String(formData.get("message") || "").trim()]
  ].filter(([, value]) => value);
  const draft = messageParts.map(([label, value]) => `${label}: ${value}`).join("\n");

  if (draft) {
    try {
      navigator.clipboard.writeText(draft).catch(() => {});
    } catch {}
  }

  const recipient = (linkedInButton.dataset.linkedinCompose || "").trim();
  const isPlaceholder = !recipient || /placeholder|<|>|LINKEDIN_MEMBER_URN_OR_SLUG/i.test(recipient);
  const destination = isPlaceholder
    ? linkedInButton.href
    : `https://www.linkedin.com/messaging/compose/?recipient=${encodeURIComponent(recipient)}`;
  window.open(destination, "_blank", "noopener,noreferrer");
});

let pointerX = 0;
let pointerY = 0;
let scrollY = window.scrollY;
let previousScrollY = scrollY;
let scrollVelocity = 0;
let springAngle = 0;
let springVelocity = 0;
let lastFrame = 0;
let frameRequested = false;
let threeScene = null;
let threeRenderer = null;
let wireGeometry = null;
let initialVertices = null;
let wirePositions = null;
let clockSeconds = 0;
let lastTime = 0;
let frameId = 0;

canvas.addEventListener("webglcontextlost", (event) => {
  event.preventDefault();
  canvas.classList.add("webgl-unavailable");
  if (threeRenderer) threeRenderer.dispose();
  if (wireGeometry) wireGeometry.dispose();
  threeRenderer = null;
  threeScene = null;
  wireGeometry = null;
  initialVertices = null;
  wirePositions = null;
});

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function updateSectionProgress() {
  const viewport = window.innerHeight || 1;
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const progress = section === hero
      ? clamp(scrollY / Math.max(section.offsetHeight * 0.8, 1), 0, 1)
      : clamp((viewport - rect.top) / (viewport + rect.height), 0, 1);
    section.style.setProperty("--p", progress.toFixed(4));
  });
}

function updateBadgeTarget() {
  if (!badgeStage || reducedMotion) return 0;
  const rect = badgeStage.getBoundingClientRect();
  const pointerIsOverStage = pointerX >= rect.left && pointerX <= rect.right &&
    pointerY >= rect.top && pointerY <= rect.bottom;
  const pointerAngle = pointerIsOverStage
    ? ((pointerX - rect.left) / Math.max(rect.width, 1) - 0.5) * 7
    : 0;
  return clamp(pointerAngle - scrollVelocity * 0.22, -7, 7);
}

function setCanvasSize() {
  if (!threeRenderer || !threeScene) return;
  const width = Math.max(window.innerWidth, 1);
  const height = Math.max(window.innerHeight, 1);
  threeRenderer.setSize(width, height, false);
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  const camera = threeScene.userData.camera;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

function animateFrame(now) {
  frameRequested = false;
  const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
  lastFrame = now;
  const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
  lastTime = now;

  scrollY = window.scrollY;
  scrollVelocity = dt > 0 ? (scrollY - previousScrollY) / dt : 0;
  previousScrollY = scrollY;
  updateSectionProgress();

  if (!reducedMotion && badge) {
    const targetAngle = updateBadgeTarget();
    const acceleration = (targetAngle - springAngle) * 42 - springVelocity * 11;
    springVelocity += acceleration * delta;
    springAngle += springVelocity * delta;
    badge.style.setProperty("--swing", `${clamp(springAngle, -7, 7).toFixed(2)}deg`);
    const aboutSection = badge.closest(".about-section");
    const progress = aboutSection ? Number(getComputedStyle(aboutSection).getPropertyValue("--p")) || 0 : 0;
    badge.style.setProperty("--badge-p", String(progress));
  }

  if (threeRenderer && wireGeometry && initialVertices && wirePositions && threeScene) {
    clockSeconds += delta * 0.35;
    const attribute = wireGeometry.attributes.position;
    const pointerShiftX = pointerX / Math.max(window.innerWidth, 1) - 0.5;
    const pointerShiftY = pointerY / Math.max(window.innerHeight, 1) - 0.5;
    const scrollShift = clamp(scrollY / Math.max(document.documentElement.scrollHeight, 1), 0, 1);
    for (let i = 0; i < wirePositions.length; i += 3) {
      const x = initialVertices[i];
      const y = initialVertices[i + 1];
      const waveA = Math.sin(x * 0.52 + clockSeconds + pointerShiftX * 1.2);
      const waveB = Math.cos(y * 0.68 - clockSeconds * 0.7 + pointerShiftY);
      wirePositions[i] = x + pointerShiftX * 0.18 * Math.sin(y * 0.2);
      wirePositions[i + 1] = y + pointerShiftY * 0.16 * Math.cos(x * 0.22);
      wirePositions[i + 2] = (waveA * waveB * 0.19) + (scrollShift * waveA * 0.12);
    }
    attribute.needsUpdate = true;
    wireGeometry.computeVertexNormals();
    threeRenderer.render(threeScene, threeScene.userData.camera);
  }

  if (!reducedMotion) scheduleFrame();
}

function scheduleFrame() {
  if (reducedMotion || frameRequested) return;
  frameRequested = true;
  frameId = requestAnimationFrame(animateFrame);
}

function requestFrame() {
  scheduleFrame();
}

window.addEventListener("scroll", () => {
  scrollY = window.scrollY;
  requestFrame();
}, { passive: true });
window.addEventListener("resize", requestFrame, { passive: true });
window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX;
  pointerY = event.clientY;
  requestFrame();
}, { passive: true });
window.addEventListener("pointerleave", () => {
  pointerX = window.innerWidth / 2;
  pointerY = window.innerHeight / 2;
  requestFrame();
});

async function initializeBackdrop() {
  if (reducedMotion || !canvas) return;
  try {
    const THREE = await import("https://esm.sh/three@0.170.0");
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "low-power"
    });
    renderer.setClearColor(0x070709, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x070709, 8, 24);
    const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 40);
    camera.position.set(0, 0, 12.5);

    const geometry = new THREE.PlaneGeometry(25, 16, 68, 46);
    const attribute = geometry.attributes.position;
    const start = new Float32Array(attribute.array);
    const positions = attribute.array;
    const material = new THREE.MeshBasicMaterial({
      color: 0xaaa5a8,
      wireframe: true,
      transparent: true,
      opacity: 0.11,
      depthWrite: false
    });
    const grid = new THREE.Mesh(geometry, material);
    grid.position.set(0, 0, -2);
    scene.add(grid);
    scene.userData.camera = camera;

    threeRenderer = renderer;
    threeScene = scene;
    wireGeometry = geometry;
    initialVertices = start;
    wirePositions = positions;
    setCanvasSize();
    requestFrame();
  } catch (error) {
    canvas.classList.add("webgl-unavailable");
    console.warn("WebGL backdrop unavailable; using the CSS background.", error);
  }
}

if (reducedMotion) {
  updateSectionProgress();
  if (hero) hero.style.setProperty("--p", "0");
} else {
  pointerX = window.innerWidth / 2;
  pointerY = window.innerHeight / 2;
  requestFrame();
  initializeBackdrop();
}

window.addEventListener("pagehide", () => {
  if (frameId) cancelAnimationFrame(frameId);
  if (threeRenderer) threeRenderer.dispose();
});
