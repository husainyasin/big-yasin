// --- PASSWORD VISIBILITY SWITCH MECHANICS ---
function togglePasswordVisibility() {
    const colorInput = document.getElementById("colorInput");
    const toggleIcon = document.getElementById("togglePassword");
    
    if (colorInput.type === "password") {
        colorInput.type = "text";
        toggleIcon.textContent = "🙈";
    } else {
        colorInput.type = "password";
        toggleIcon.textContent = "👁️";
    }
}

// --- MULTI-STAGE AUTHENTICATION LOGIC ---
function handleStage1() {
    const val = document.getElementById("colorInput").value.trim().toLowerCase();
    const err = document.getElementById("errorStage1");
    if (val === "purple") {
        err.textContent = "";
        document.getElementById("stage1").classList.add("hidden");
        document.getElementById("stage2").classList.remove("hidden");
    } else {
        err.textContent = val === "" ? "Please enter an answer." : "Access Denied. Wrong parameter.";
    }
}

function handleStage2() {
    const val = document.getElementById("accusationInput").value.trim().toLowerCase();
    const err = document.getElementById("errorStage2");
    if (val === "stalking") {
        err.textContent = "";
        document.getElementById("stage2").classList.add("hidden");
        
        // Reveal Main Presentation Elements
        document.getElementById("mainContent").classList.remove("hidden");
        document.getElementById("balloonContainer").classList.remove("hidden");
        
        const canvas = document.getElementById("fireworksCanvas");
        canvas.classList.remove("hidden");
        
        // Initialize Animations Engines
        initFireworks();
        startBalloons();
    } else {
        err.textContent = val === "" ? "Answer required to lift lock." : "Wrong! Nice try, imposter.";
    }
}

// --- INTERACTIVE BLOW-OUT MECHANICS ---
function celebrateBlowOut() {
    const cake = document.getElementById("birthdayCake");
    if (!cake.classList.contains("blown-out")) {
        cake.classList.add("blown-out");
        document.getElementById("cakeHint").classList.add("hidden");
        
        // Dynamic location calculation right on the candle wicks
        const cakeRect = cake.getBoundingClientRect();
        const spawnX = cakeRect.left + (cakeRect.width / 2);
        const spawnY = cakeRect.top + 15; 

        // Generate 150 High-Velocity Magical Embers
        for (let j = 0; j < 150; j++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 8 + 4;
            particles.push({
                x: spawnX,
                y: spawnY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 3, 
                alpha: 1,
                decay: Math.random() * 0.012 + 0.008,
                color: ['#fff', '#ffb74d', '#ea80fc', '#9d66ff', '#ffe0b2'][Math.floor(Math.random() * 5)],
                size: Math.random() * 2.5 + 1.5
            });
        }

        setTimeout(() => {
            document.getElementById("surpriseMessage").classList.remove("hidden");
        }, 500);
    }
}

// --- KEYPRESS EVENT BINDINGS ---
document.getElementById("colorInput").addEventListener("keypress", function(e) { if(e.key === "Enter") handleStage1(); });
document.getElementById("accusationInput").addEventListener("keypress", function(e) { if(e.key === "Enter") handleStage2(); });

/* --- HIGH-POLISH PARTICLE PHYSICS & FIREWORKS CONTROLLER --- */
let fwCanvas, ctx, fireworks = [], particles = [];

function initFireworks() {
    fwCanvas = document.getElementById('fireworksCanvas');
    ctx = fwCanvas.getContext('2d');
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();
}

function resizeCanvas() {
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
}

function animate() {
    ctx.fillStyle = 'rgba(6, 4, 10, 0.12)';
    ctx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);

    if (Math.random() < 0.07) {
        fireworks.push({
            x: Math.random() * fwCanvas.width,
            y: fwCanvas.height,
            ty: Math.random() * (fwCanvas.height * 0.5) + 50,
            color: ['#9d66ff', '#ffb74d', '#ea80fc', '#42a5f5', '#ff7043'][Math.floor(Math.random() * 5)],
            speed: Math.random() * 4 + 7
        });
    }

    // Render Rockets
    fireworks.forEach((fw, i) => {
        fw.y -= fw.speed;
        
        ctx.fillStyle = fw.color;
        ctx.fillRect(fw.x, fw.y, 3, 3);
        
        if (Math.random() < 0.5) {
            particles.push({
                x: fw.x, y: fw.y,
                vx: Math.random() * 1 - 0.5, vy: 1.5,
                alpha: 0.5, decay: 0.03, color: fw.color, size: 1.5
            });
        }
        
        if (fw.y <= fw.ty) {
            for (let j = 0; j < 65; j++) {
                const pAngle = Math.random() * Math.PI * 2;
                const pSpeed = Math.random() * 6 + 1.5;
                particles.push({
                    x: fw.x, y: fw.y,
                    vx: Math.cos(pAngle) * pSpeed, 
                    vy: Math.sin(pAngle) * pSpeed,
                    alpha: 1, 
                    decay: Math.random() * 0.016 + 0.012, 
                    color: fw.color,
                    size: Math.random() * 2 + 1
                });
            }
            fireworks.splice(i, 1);
        }
    });

    // Process Active Particles Array
    particles.forEach((p, i) => {
        p.x += p.vx; 
        p.y += p.vy; 
        p.vy += 0.065; 
        p.alpha -= p.decay;
        
        if (p.alpha <= 0) { 
            particles.splice(i, 1); 
            return; 
        }
        
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.fillRect(p.x, p.y, p.size, p.size);
        ctx.restore();
    });

    requestAnimationFrame(animate);
}

/* --- BALLOONS ENGINE --- */
function startBalloons() {
    const container = document.getElementById("balloonContainer");
    const colors = ['#9d66ff', '#854ee3', '#ffb74d', '#ff9800'];
    setInterval(() => {
        const b = document.createElement('div');
        b.classList.add('balloon');
        b.style.left = Math.random() * 90 + 'vw';
        b.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        container.appendChild(b);
        
        let pos = 0;
        let speed = Math.random() * 2 + 2;
        function float() {
            pos += speed;
            b.style.transform = `translateY(-${pos}px)`;
            if (pos < window.innerHeight + 200) {
                requestAnimationFrame(float);
            } else {
                b.remove();
            }
        }
        float();
    }, 1200);
}