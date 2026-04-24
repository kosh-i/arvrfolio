// ── Custom Cursor ──
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let mouseX = 0, mouseY = 0, curX = 0, curY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

function animateCursor() {
  curX += (mouseX - curX) * 0.12;
  curY += (mouseY - curY) * 0.12;
  cursor.style.left = curX + 'px';
  cursor.style.top = curY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor hover effect on interactive elements
document.querySelectorAll('a, button, .magnetic').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// ── Navbar ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.borderBottomColor = window.scrollY > 40 ? 'rgba(255,255,255,0.06)' : 'var(--border)';
});

// ── Mobile menu ──
const toggle = document.getElementById('menu-toggle');
const menu = document.getElementById('mobile-menu');
toggle.addEventListener('click', () => {
  toggle.classList.toggle('active');
  menu.classList.toggle('open');
  document.body.classList.toggle('no-scroll');
});
document.querySelectorAll('.mobile-link').forEach(l => {
  l.addEventListener('click', () => {
    toggle.classList.remove('active');
    menu.classList.remove('open');
    document.body.classList.remove('no-scroll');
  });
});

// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ── Scroll Reveal ──
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('visible');
      revealObs.unobserve(en.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObs.observe(el));

// ── Magnetic hover effect ──
document.querySelectorAll('.magnetic').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });
  el.addEventListener('mouseleave', () => {
    el.style.transform = '';
  });
});

// ── AI Chatbot ──
const chatWidget = document.getElementById('chat-widget');
const chatToggle = document.getElementById('chat-toggle');
const chatPanel = document.getElementById('chat-panel');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

chatToggle.addEventListener('click', () => {
  chatWidget.classList.toggle('open');
  if (chatWidget.classList.contains('open')) chatInput.focus();
});

// Knowledge base for the AI chatbot
const knowledge = {
  greetings: {
    patterns: ['hi', 'hello', 'hey', 'sup', 'yo', 'hola', 'greetings'],
    responses: [
      "Hey there! 👋 I'm Korou's AI assistant. I can tell you about his projects, skills, or how to get in touch!",
      "Hi! 😊 Welcome to Korounganba's portfolio. What would you like to know?",
      "Hello! Ask me anything about Korou's work, skills, or availability!"
    ]
  },
  skills: {
    patterns: ['skill', 'tech', 'tool', 'stack', 'know', 'use', 'software', 'program', 'language', 'what can'],
    responses: [
      "Korou is skilled in:\n\n🎮 **Game Engines:** Unity 3D, Unreal Engine\n🎨 **3D:** Blender, 3D Modeling, Shader Design\n📱 **AR:** ARCore, Vuforia\n🌐 **Web:** WebXR, HTML/CSS/JS\n💻 **Code:** C#, JavaScript\n🖌️ **Design:** Figma"
    ]
  },
  projects: {
    patterns: ['project', 'work', 'portfolio', 'made', 'built', 'create', 'show'],
    responses: [
      "Here are Korou's featured projects:\n\n✨ **Neon Synthesis** — AR spatial soundscape shown at XR Festival 2025\n🌿 **Ethos Garden** — VR meditative journey built with Unity & OpenXR\n⚡ **Kinetic Void** — Physics game prototype with hand tracking\n\nScroll down to the Work section to see them!",
    ]
  },
  about: {
    patterns: ['who', 'about', 'tell me', 'background', 'bio', 'yourself', 'korou', 'konsham'],
    responses: [
      "Konsham Korounganba is an **AR/VR artist & game designer** currently pursuing his **BCA** in India. He specializes in crafting immersive spatial experiences using Unity, Unreal Engine, Blender, and AR frameworks like ARCore & Vuforia. 🚀",
    ]
  },
  contact: {
    patterns: ['contact', 'email', 'reach', 'hire', 'freelance', 'work with', 'available', 'collaborate'],
    responses: [
      "You can reach Korou at:\n\n📧 **Email:** konshamHelio@gmail.com\n🐙 **GitHub:** konsamkorou4-bot\n🐦 **X/Twitter:** @KorouKonsa49606\n\nHe's currently available for freelance immersive projects and consultations!",
    ]
  },
  education: {
    patterns: ['study', 'education', 'college', 'bca', 'degree', 'school', 'learn'],
    responses: [
      "Korou is currently pursuing his **Bachelor of Computer Applications (BCA)**. He combines his academic knowledge with hands-on AR/VR development, bridging theory and practice in spatial computing. 📚",
    ]
  },
  experience: {
    patterns: ['experience', 'xr festival', 'showcase', 'exhibit'],
    responses: [
      "Korou showcased **Neon Synthesis** at the **XR Festival 2025** — a spatial AR installation that reacts to physical movement. He's actively building his portfolio with cutting-edge immersive projects. 🎪",
    ]
  },
  thanks: {
    patterns: ['thank', 'thanks', 'thx', 'appreciate', 'helpful', 'great'],
    responses: [
      "You're welcome! 😊 Feel free to ask anything else or reach out to Korou directly!",
      "Happy to help! Don't hesitate to get in touch with Korou for collaborations! 🙌",
    ]
  },
  fallback: {
    responses: [
      "Interesting question! I'm best at answering about Korou's **projects**, **skills**, **background**, and **contact info**. Try asking about one of those! 💡",
      "I'm not sure about that, but I can help with info about Korou's work, skills, education, or how to contact him! 🤔",
    ]
  }
};

function getAIResponse(msg) {
  const lower = msg.toLowerCase().trim();

  for (const [category, data] of Object.entries(knowledge)) {
    if (category === 'fallback') continue;
    if (data.patterns.some(p => lower.includes(p))) {
      return data.responses[Math.floor(Math.random() * data.responses.length)];
    }
  }
  return knowledge.fallback.responses[Math.floor(Math.random() * knowledge.fallback.responses.length)];
}

function addMessage(text, type) {
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  // Simple markdown bold
  div.innerHTML = `<p>${text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}</p>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
  const div = document.createElement('div');
  div.className = 'chat-msg bot typing';
  div.id = 'typing-indicator';
  div.innerHTML = '<div class="dots"><span></span><span></span><span></span></div>';
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById('typing-indicator');
  if (el) el.remove();
}

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = chatInput.value.trim();
  if (!msg) return;

  addMessage(msg, 'user');
  chatInput.value = '';

  showTyping();

  const delay = 600 + Math.random() * 800;
  setTimeout(() => {
    removeTyping();
    addMessage(getAIResponse(msg), 'bot');
  }, delay);
});
