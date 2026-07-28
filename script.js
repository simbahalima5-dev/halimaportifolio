/* ==========================================================================
   HALIMA SIMBA - PERSONAL PORTFOLIO JAVASCRIPT
   Pure Vanilla JS (ES6+) - Canvas Physics, Interactive Visualizers, Smooth UI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNeuralCanvas();
    initTypewriter();
    initStatsCounter();
    initNavbarScroll();
    initMobileNav();
    initBioTabs();
    initSkillsFilter();
    initPlayground();
});

/* ==========================================
   1. Interactive Neural Background Canvas
   ========================================== */
function initNeuralCanvas() {
    const canvas = document.getElementById('neural-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const mouse = { x: null, y: null, radius: 160 };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 2 + 1.5;
            this.baseAlpha = Math.random() * 0.5 + 0.3;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            // Mouse proximity interaction
            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    this.x -= (dx / dist) * force * 3;
                    this.y -= (dy / dist) * force * 3;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 242, 254, ${this.baseAlpha})`;
            ctx.shadowColor = '#00f2fe';
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0; // Reset
        }
    }

    const particles = Array.from({ length: 65 }, () => new Particle());

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 140) {
                    const alpha = (1 - dist / 140) * 0.25;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(138, 43, 226, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================
   2. Typewriter Effect
   ========================================== */
function initTypewriter() {
    const target = document.getElementById('typewriter');
    if (!target) return;

    const phrases = [
        "Intelligent AI Solutions",
        "Web & Software Development",
        "Cybersecurity & Programming",
        "BIT Studies at IFM Tanzania"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            target.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            target.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/* ==========================================
   3. Stats Counter Animation
   ========================================== */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasCounted = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                statNumbers.forEach(num => {
                    const target = parseInt(num.getAttribute('data-target'), 10);
                    let current = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            num.textContent = target;
                            clearInterval(timer);
                        } else {
                            num.textContent = Math.ceil(current);
                        }
                    }, 30);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) observer.observe(statsGrid);
}

/* ==========================================
   4. Navbar Scroll & ScrollSpy
   ========================================== */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link highlighting
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================
   5. Mobile Navigation Menu Toggle
   ========================================== */
function initMobileNav() {
    const toggleBtn = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
        const icon = toggleBtn.querySelector('i');
        if (navMenu.classList.contains('mobile-active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('mobile-active');
            toggleBtn.querySelector('i').className = 'fa-solid fa-bars';
        });
    });
}

/* ==========================================
   6. Biography Tabs
   ========================================== */
function initBioTabs() {
    const tabs = document.querySelectorAll('.bio-tab');
    const contents = document.querySelectorAll('.bio-tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-tab');

            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });
}

/* ==========================================
   7. Skills Filter & Real-Time Search
   ========================================== */
function initSkillsFilter() {
    const filterBtns = document.querySelectorAll('.skills-btn');
    const skillCards = document.querySelectorAll('.skill-card');
    const searchInput = document.getElementById('skills-search');

    let currentFilter = 'all';
    let searchQuery = '';

    function updateSkillsVisibility() {
        skillCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const skillName = card.querySelector('h4').textContent.toLowerCase();
            const skillDesc = card.querySelector('.skill-desc').textContent.toLowerCase();

            const matchesCategory = (currentFilter === 'all' || category === currentFilter);
            const matchesSearch = (skillName.includes(searchQuery) || skillDesc.includes(searchQuery));

            if (matchesCategory && matchesSearch) {
                card.style.display = 'block';
                setTimeout(() => card.style.opacity = '1', 50);
            } else {
                card.style.opacity = '0';
                card.style.display = 'none';
            }
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            updateSkillsVisibility();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            updateSkillsVisibility();
        });
    }
}

/* ==========================================
   8. Project Architecture Modal
   ========================================== */
const projectData = {
    neuroagent: {
        title: "Personal Portfolio Website",
        badge: "Web Development & Design",
        desc: "A modern, dynamic personal portfolio website engineered to showcase skills, academic achievements, projects, and career goals with interactive visualizers and responsive glassmorphism design.",
        features: [
            "Responsive layout with dark theme & neon accents",
            "Interactive neural network canvas background physics",
            "In-browser neural activation visualizer micro-app",
            "Optimized semantic HTML structure & clean JavaScript"
        ],
        techStack: ["HTML", "CSS", "JavaScript", "Git & GitHub"]
    },
    visionpulse: {
        title: "Smart Attendance System",
        badge: "AI & Software Application",
        desc: "An intelligent automated attendance management system designed to streamline attendance recording, student identification, and reporting using software engineering and data management tools.",
        features: [
            "Automated student attendance tracking & log generation",
            "Secure administrative panel and user interface",
            "Efficient backend database record management",
            "Designed for scalable academic & institutional deployment"
        ],
        techStack: ["Python", "PHP", "HTML", "CSS", "JavaScript"]
    },
    cognitivequery: {
        title: "Academic Programming Projects",
        badge: "Software & Algorithm Solutions",
        desc: "A comprehensive collection of software applications, algorithms, and practical projects developed during Bachelor of Science in IT studies at the Institute of Finance Management (IFM), Tanzania.",
        features: [
            "Core algorithm implementations and memory management in C",
            "Full-stack web applications developed with PHP, HTML, CSS & JS",
            "Automation scripts and data utilities written in Python",
            "Version control and collaborative repository management on GitHub"
        ],
        techStack: ["C Programming", "Python", "PHP", "JavaScript", "Git & GitHub"]
    }
};

function openProjectModal(key) {
    const data = projectData[key];
    if (!data) return;

    const modalContent = document.getElementById('modal-content');
    modalContent.innerHTML = `
        <span class="project-badge" style="position:static; display:inline-block; margin-bottom:12px;">${data.badge}</span>
        <h3 style="font-size:1.6rem; color:#fff; margin-bottom:12px;">${data.title}</h3>
        <p style="color:var(--text-secondary); margin-bottom:20px; line-height:1.6;">${data.desc}</p>
        
        <h4 style="font-size:1.05rem; color:var(--accent-cyan); margin-bottom:10px;"><i class="fa-solid fa-layer-group"></i> Key System Capabilities</h4>
        <ul style="list-style:none; margin-bottom:24px;">
            ${data.features.map(f => `<li style="margin-bottom:8px; color:var(--text-primary);"><i class="fa-solid fa-check" style="color:var(--accent-cyan); margin-right:8px;"></i> ${f}</li>`).join('')}
        </ul>

        <h4 style="font-size:1.05rem; color:var(--accent-purple); margin-bottom:10px;"><i class="fa-solid fa-code"></i> Technology Stack</h4>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${data.techStack.map(t => `<span class="tag" style="background:rgba(138,43,226,0.15); color:var(--accent-purple); border:1px solid rgba(138,43,226,0.3);">${t}</span>`).join('')}
        </div>
    `;

    document.getElementById('project-modal').classList.add('active');
}

function closeProjectModal() {
    document.getElementById('project-modal').classList.remove('active');
}

/* Close modal on backdrop click */
document.addEventListener('click', (e) => {
    const modal = document.getElementById('project-modal');
    if (e.target === modal) {
        closeProjectModal();
    }
});

/* ==========================================
   9. Interactive AI Playground Engine
   ========================================== */
function initPlayground() {
    const canvas = document.getElementById('activation-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const selectFunc = document.getElementById('act-function');
    const sliderWeight = document.getElementById('weight-slider');
    const sliderBias = document.getElementById('bias-slider');

    const valWeight = document.getElementById('weight-val');
    const valBias = document.getElementById('bias-val');
    const formulaDisplay = document.getElementById('formula-display');
    const sampleOutVal = document.getElementById('sample-output-val');
    const sampleGradVal = document.getElementById('sample-grad-val');
    const btnPulse = document.getElementById('btn-animate-pulse');

    let pulseX = null;

    // Activation mathematical functions
    function gelu(x) {
        return 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * Math.pow(x, 3))));
    }

    function relu(x) {
        return Math.max(0, x);
    }

    function sigmoid(x) {
        return 1 / (1 + Math.exp(-x));
    }

    function tanh(x) {
        return Math.tanh(x);
    }

    function evaluateActivation(fnType, input) {
        switch (fnType) {
            case 'relu': return relu(input);
            case 'sigmoid': return sigmoid(input);
            case 'tanh': return tanh(input);
            case 'gelu':
            default: return gelu(input);
        }
    }

    function evaluateGradient(fnType, input) {
        const h = 0.001;
        const y1 = evaluateActivation(fnType, input + h);
        const y2 = evaluateActivation(fnType, input - h);
        return (y1 - y2) / (2 * h);
    }

    function renderPlot() {
        const W = parseFloat(sliderWeight.value);
        const B = parseFloat(sliderBias.value);
        const fnType = selectFunc.value;

        valWeight.textContent = W.toFixed(2);
        valBias.textContent = B.toFixed(2);
        formulaDisplay.textContent = `f(x) = ${fnType.toUpperCase()}(${W.toFixed(2)} • x + ${B.toFixed(2)})`;

        // Calculate sample at x = 1.0
        const sampleIn = W * 1.0 + B;
        const sampleOut = evaluateActivation(fnType, sampleIn);
        const sampleGrad = evaluateGradient(fnType, sampleIn) * W;

        sampleOutVal.textContent = sampleOut.toFixed(3);
        sampleGradVal.textContent = sampleGrad.toFixed(3);

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Canvas coordinate mapping
        const padding = 35;
        const w = canvas.width - padding * 2;
        const h = canvas.height - padding * 2;

        const xMin = -3, xMax = 3;
        const yMin = -1.5, yMax = 3;

        function toCanvasX(x) { return padding + ((x - xMin) / (xMax - xMin)) * w; }
        function toCanvasY(y) { return padding + h - ((y - yMin) / (yMax - yMin)) * h; }

        // Draw Axes
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1;

        // X Axis
        ctx.beginPath();
        ctx.moveTo(toCanvasX(xMin), toCanvasY(0));
        ctx.lineTo(toCanvasX(xMax), toCanvasY(0));
        ctx.stroke();

        // Y Axis
        ctx.beginPath();
        ctx.moveTo(toCanvasX(0), toCanvasY(yMin));
        ctx.lineTo(toCanvasX(0), toCanvasY(yMax));
        ctx.stroke();

        // Draw Curve
        ctx.beginPath();
        ctx.strokeStyle = '#00f2fe';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#00f2fe';
        ctx.shadowBlur = 10;

        let first = true;
        for (let px = xMin; px <= xMax; px += 0.05) {
            const z = W * px + B;
            const py = evaluateActivation(fnType, z);

            const cx = toCanvasX(px);
            const cy = toCanvasY(py);

            if (first) {
                ctx.moveTo(cx, cy);
                first = false;
            } else {
                ctx.lineTo(cx, cy);
            }
        }
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset glow

        // Draw Pulse marker if active
        if (pulseX !== null) {
            const z = W * pulseX + B;
            const py = evaluateActivation(fnType, z);
            const cx = toCanvasX(pulseX);
            const cy = toCanvasY(py);

            ctx.beginPath();
            ctx.arc(cx, cy, 7, 0, Math.PI * 2);
            ctx.fillStyle = '#ff9e00';
            ctx.shadowColor = '#ff9e00';
            ctx.shadowBlur = 12;
            ctx.fill();
            ctx.shadowBlur = 0;
        }
    }

    sliderWeight.addEventListener('input', renderPlot);
    sliderBias.addEventListener('input', renderPlot);
    selectFunc.addEventListener('change', renderPlot);

    if (btnPulse) {
        btnPulse.addEventListener('click', () => {
            let px = -3;
            const interval = setInterval(() => {
                px += 0.15;
                if (px > 3) {
                    pulseX = null;
                    clearInterval(interval);
                } else {
                    pulseX = px;
                }
                renderPlot();
            }, 30);
        });
    }

    renderPlot(); // Initial render
}

/* ==========================================
   10. Form Submission & Toast
   ========================================== */
function handleFormSubmit(e) {
    e.preventDefault();

    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-msg');

    toastMsg.textContent = "Thank you! Your message has been transmitted successfully.";
    toast.classList.add('show');

    document.getElementById('contact-form').reset();

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

/* Download Resume Button Simulation */
document.getElementById('btn-download-resume')?.addEventListener('click', () => {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-msg');

    toastMsg.textContent = "Resume / CV (PDF) download initiated!";
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3500);
});
