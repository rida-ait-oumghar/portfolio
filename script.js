// ============================================
// ULTRA MODERN PORTFOLIO - ENHANCED SCRIPTS
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // --- THEME MANAGEMENT ---
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('portfolio-theme', next);
        });
    }

    // --- NAV ACTIVE STATE ---
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.getAttribute('href') === currentPage) link.classList.add('active');
    });

    // --- NAVBAR SCROLL ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // --- SCROLL PROGRESS ---
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        window.addEventListener('scroll', () => {
            const total = document.documentElement.scrollHeight - window.innerHeight;
            scrollProgress.style.width = total > 0 ? (window.scrollY / total) * 100 + '%' : '0%';
        });
    }

    // --- BACK TO TOP ---
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.scrollY > 500);
        });
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- CUSTOM CURSOR ---
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    if (cursorDot && cursorRing && window.innerWidth > 768) {
        let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
        document.addEventListener('mousemove', e => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX - 4 + 'px';
            cursorDot.style.top = mouseY - 4 + 'px';
        });
        function animateRing() {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            cursorRing.style.left = ringX - 20 + 'px';
            cursorRing.style.top = ringY - 20 + 'px';
            requestAnimationFrame(animateRing);
        }
        animateRing();

        document.querySelectorAll('a, button, .card, .station, .badge, .tab-btn, .gallery-item, .theme-toggle').forEach(el => {
            el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
        });
    }

    // --- PARTICLE SYSTEM ---
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const PARTICLE_COUNT = 50;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.radius = Math.random() * 2 + 0.5;
                this.opacity = Math.random() * 0.4 + 0.1;
                this.hue = Math.random() > 0.5 ? 248 : 190;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }
            draw() {
                const style = getComputedStyle(document.documentElement);
                const isLight = style.getPropertyValue('--bg-base').trim().startsWith('#f') ||
                                style.getPropertyValue('--bg-base').trim().startsWith('#e');
                const lineColor = isLight ? '80,70,229' : '124,108,255';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${this.hue}, 75%, 65%, ${this.opacity * (isLight ? 0.6 : 1)})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

        function drawLines() {
            const style = getComputedStyle(document.documentElement);
            const isLight = style.getPropertyValue('--bg-base').trim().startsWith('#f') ||
                            style.getPropertyValue('--bg-base').trim().startsWith('#e');
            const lineAlpha = isLight ? 0.04 : 0.06;

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    if (dist < 140) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        const a = lineAlpha * (1 - dist/140);
                        ctx.strokeStyle = `rgba(${isLight ? '80,70,229' : '124,108,255'}, ${a})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            drawLines();
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // --- SCROLL REVEAL ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.06 });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children').forEach(el => {
        revealObserver.observe(el);
    });

    // --- COUNTER ANIMATION ---
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                if (isNaN(target) || el.dataset.counted) return;
                el.dataset.counted = 'true';
                let current = 0;
                const step = Math.max(1, Math.floor(target / 40));
                const interval = setInterval(() => {
                    current += step;
                    if (current >= target) { current = target; clearInterval(interval); }
                    el.textContent = current;
                }, 40);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

    // --- TYPING ANIMATION ---
    const typingEl = document.querySelector('.typing-text');
    if (typingEl) {
        const text = typingEl.dataset.text || '';
        let idx = 0;
        typingEl.innerHTML = '<span class="typing-cursor"></span>';
        function typeChar() {
            if (idx < text.length) {
                typingEl.innerHTML = text.substring(0, idx + 1) + '<span class="typing-cursor"></span>';
                idx++;
                setTimeout(typeChar, 70 + Math.random() * 50);
            }
        }
        setTimeout(typeChar, 500);
    }

    // --- TABS ---
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            const parent = this.closest('.tabs-container') || this.closest('.main-content') || document.body;
            parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            const target = document.getElementById(tabId);
            if (target) target.classList.add('active');
        });
    });

    // --- PROGRESS BARS ---
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.dataset.width;
                if (width) setTimeout(() => { entry.target.style.width = width; }, 200);
            }
        });
    }, { threshold: 0.3 });
    document.querySelectorAll('.progress-bar').forEach(bar => progressObserver.observe(bar));

    // --- COPY LINK ---
    document.querySelectorAll('.copy-link').forEach(btn => {
        btn.addEventListener('click', function() {
            navigator.clipboard.writeText(window.location.href).then(() => showToast('تم نسخ الرابط!'));
        });
    });

    // --- MOBILE MENU ---
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            document.querySelector('.nav-links').classList.remove('open');
        });
    });

    // --- LIVE CLOCK ---
    initClock();

    // --- CALENDAR ---
    initCalendar();

    // --- QUOTE TICKER ---
    initTicker();
});

// ============================================
// CLOCK
// ============================================
function initClock() {
    const markersEl = document.getElementById('clockMarkers');
    if (!markersEl) return;

    for (let i = 0; i < 12; i++) {
        const marker = document.createElement('div');
        marker.className = 'clock-marker major';
        marker.style.transform = `rotate(${i * 30}deg)`;
        markersEl.appendChild(marker);
    }

    const arabicDays = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const arabicMonths = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'];

    function updateClock() {
        const now = new Date();
        const h = now.getHours(), m = now.getMinutes(), s = now.getSeconds(), ms = now.getMilliseconds();

        const hourDeg = ((h % 12) + m / 60) * 30;
        const minDeg = (m + s / 60) * 6;
        const secDeg = (s + ms / 1000) * 6;

        const hh = document.getElementById('handHour');
        const hm = document.getElementById('handMinute');
        const hs = document.getElementById('handSecond');
        if (hh) hh.style.transform = `rotate(${hourDeg}deg)`;
        if (hm) hm.style.transform = `rotate(${minDeg}deg)`;
        if (hs) hs.style.transform = `rotate(${secDeg}deg)`;

        const timeEl = document.getElementById('clockTime');
        const secEl = document.getElementById('clockSeconds');
        if (timeEl) timeEl.textContent = String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0');
        if (secEl) secEl.textContent = ':' + String(s).padStart(2,'0');

        const dateEl = document.getElementById('clockDate');
        if (dateEl) dateEl.textContent = now.getDate() + ' ' + arabicMonths[now.getMonth()] + ' ' + now.getFullYear();

        const dayEl = document.getElementById('clockDay');
        if (dayEl) dayEl.textContent = arabicDays[now.getDay()];

        const greetEl = document.getElementById('clockGreeting');
        if (greetEl) {
            let greet = '';
            if (h >= 5 && h < 12) greet = 'صباح الخير';
            else if (h >= 12 && h < 17) greet = 'مساء النور';
            else if (h >= 17 && h < 21) greet = 'مساء الخير';
            else greet = 'مساء الهدوء';
            greetEl.textContent = greet;
        }

        requestAnimationFrame(updateClock);
    }
    updateClock();
}

// ============================================
// CALENDAR
// ============================================
function initCalendar() {
    const calDays = document.getElementById('calDays');
    const calTitle = document.getElementById('calTitle');
    const calPrev = document.getElementById('calPrev');
    const calNext = document.getElementById('calNext');
    if (!calDays || !calTitle) return;

    const arabicMonths = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر'];
    let currentMonth = new Date().getMonth();
    let currentYear = new Date().getFullYear();

    function renderCalendar() {
        const today = new Date();
        const firstDay = new Date(currentYear, currentMonth, 1).getDay();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const daysInPrev = new Date(currentYear, currentMonth, 0).getDate();

        calTitle.textContent = arabicMonths[currentMonth] + ' ' + currentYear;
        calDays.innerHTML = '';

        for (let i = firstDay - 1; i >= 0; i--) {
            const div = document.createElement('div');
            div.className = 'calendar-day other-month';
            div.textContent = daysInPrev - i;
            calDays.appendChild(div);
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const div = document.createElement('div');
            div.className = 'calendar-day';
            div.textContent = d;
            if (d === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear())
                div.classList.add('today');
            calDays.appendChild(div);
        }

        const totalCells = calDays.children.length;
        for (let i = 1; i <= 42 - totalCells; i++) {
            const div = document.createElement('div');
            div.className = 'calendar-day other-month';
            div.textContent = i;
            calDays.appendChild(div);
        }
    }

    calPrev.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) { currentMonth = 0; currentYear++; }
        renderCalendar();
    });

    calNext.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) { currentMonth = 11; currentYear--; }
        renderCalendar();
    });

    renderCalendar();
}

// ============================================
// QUOTE TICKER
// ============================================
function initTicker() {
    const tickerEl = document.getElementById('tickerText');
    if (!tickerEl) return;

    const quotes = [
        'التعليم هو السلاح الأقوى لتغيير العالم — نيلسون مانديلا',
        'ليس الهدف أن نكون أفضل من الآخرين، بل أن نكون أفضل من أمْسِنا',
        'المعرفة تفتح كل الأبواب',
        'من طلب العلا سهر الليالي',
        'العقل السليم في الجسم السليم',
        'العلم نور والجهل ظلام',
        'اطلبوا العلم من المهد إلى اللحد',
        'إذا هبّت رياحك فاغتنمها',
        'التربية ليست إعداداً للحياة، التربية هي الحياة ذاتها — ديوي',
        'كل طفل فنان، المشكلة كيف يبقى فناناً عندما يكبر — بيكاسو'
    ];

    let currentQuote = 0;

    function showQuote() {
        tickerEl.style.opacity = '0';
        tickerEl.style.transform = 'translateY(10px)';
        setTimeout(() => {
            tickerEl.textContent = quotes[currentQuote];
            tickerEl.style.opacity = '1';
            tickerEl.style.transform = 'translateY(0)';
            currentQuote = (currentQuote + 1) % quotes.length;
        }, 500);
    }

    showQuote();
    setInterval(showQuote, 6000);
}

// ============================================
// TOAST
// ============================================
function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}
