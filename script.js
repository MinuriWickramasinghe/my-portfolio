document.addEventListener("DOMContentLoaded", () => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
            });
        });
    }

    // Navbar Scrolled Effect & Active Section Highlight Logic
    const navbarWrapper = document.querySelector(".navbar-wrapper");
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links .nav-item");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbarWrapper.classList.add("scrolled");
        } else {
            navbarWrapper.classList.remove("scrolled");
        }

        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach(item => {
            item.classList.remove("active");
            if (item.getAttribute("href") === `#${current}`) {
                item.classList.add("active");
            }
        });
    });

    // Neural Wave Canvas Background Animation
    const canvas = document.getElementById("neuralCanvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        window.addEventListener("resize", () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        const particles = Array.from({ length: 55 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 1.2
        }));

        let waveAngle = 0;

        function animateNeuralBackground() {
            ctx.clearRect(0, 0, width, height);
            waveAngle += 0.015;

            ctx.strokeStyle = "rgba(46, 229, 157, 0.12)";
            ctx.lineWidth = 1;
            for (let i = 0; i < 6; i++) {
                ctx.beginPath();
                ctx.moveTo(0, height * 0.3 + i * 40);
                for (let x = 0; x < width; x += 50) {
                    let y = height * 0.3 + i * 40 + Math.sin(x * 0.003 + waveAngle + i) * 60;
                    ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            ctx.fillStyle = "rgba(46, 229, 157, 0.6)";
            particles.forEach((p, index) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.shadowBlur = 12;
                ctx.shadowColor = "#2ee59d";
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;

                for (let j = index + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 130) {
                        ctx.strokeStyle = `rgba(46, 229, 157, ${0.18 * (1 - dist / 130)})`;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(animateNeuralBackground);
        }
        animateNeuralBackground();
    }

    // About Section Neural Brain Canvas Animation
    const aboutCanvas = document.getElementById("aboutBrainCanvas");
    if (aboutCanvas) {
        const actx = aboutCanvas.getContext("2d");
        let awidth = (aboutCanvas.width = aboutCanvas.offsetWidth || 300);
        let aheight = (aboutCanvas.height = aboutCanvas.offsetHeight || 180);

        window.addEventListener("resize", () => {
            if (aboutCanvas.offsetWidth) {
                awidth = aboutCanvas.width = aboutCanvas.offsetWidth;
                aheight = aboutCanvas.height = aboutCanvas.offsetHeight;
            }
        });

        const nodes = Array.from({ length: 22 }, () => ({
            x: Math.random() * awidth,
            y: Math.random() * aheight,
            vx: (Math.random() - 0.5) * 0.7,
            vy: (Math.random() - 0.5) * 0.7
        }));

        function animateBrain() {
            actx.clearRect(0, 0, awidth, aheight);
            actx.fillStyle = "#2ee59d";
            actx.strokeStyle = "rgba(46, 229, 157, 0.3)";

            nodes.forEach((node, i) => {
                node.x += node.vx;
                node.y += node.vy;

                if (node.x < 0 || node.x > awidth) node.vx *= -1;
                if (node.y < 0 || node.y > aheight) node.vy *= -1;

                actx.shadowBlur = 8;
                actx.shadowColor = "#2ee59d";
                actx.beginPath();
                actx.arc(node.x, node.y, 2.2, 0, Math.PI * 2);
                actx.fill();
                actx.shadowBlur = 0;

                for (let k = i + 1; k < nodes.length; k++) {
                    const nextNode = nodes[k];
                    const d = Math.hypot(node.x - nextNode.x, node.y - nextNode.y);
                    if (d < 75) {
                        actx.beginPath();
                        actx.moveTo(node.x, node.y);
                        actx.lineTo(nextNode.x, nextNode.y);
                        actx.stroke();
                    }
                }
            });
            requestAnimationFrame(animateBrain);
        }
        animateBrain();
    }

    // Contact Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    formStatus.style.color = '#2ee59d';
                    formStatus.innerHTML = '✓ Message sent successfully!';
                    contactForm.reset();
                } else {
                    formStatus.style.color = '#ff4d4d';
                    formStatus.innerHTML = '❌ Oops! Something went wrong.';
                }
            } catch (error) {
                formStatus.style.color = '#ff4d4d';
                formStatus.innerHTML = '❌ Network error. Please try again.';
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
            }
        });
    }
});