document.addEventListener('DOMContentLoaded', () => {

    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });

    const animatedElements = document.querySelectorAll('.animate__animated');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animation = entry.target.dataset.animation;
                if(animation) entry.target.classList.add(...animation.split(' '));
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));

    const options = {
        strings: ['Cybersecurity Professional', 'Penetration Tester', 'Security Analyst'],
        typeSpeed: 40,
        backSpeed: 20,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    };
    new Typed('#typed-text', options);

    const fetchGitHubProjects = async () => {
        const username = 'aanshika295-gif'; 
        
        const projectGrid = document.getElementById('project-grid');

        try {
            const response = await fetch(`https://api.github.com/users/${username}/repos`);
            if (!response.ok) throw new Error('API Error');
            const repos = await response.json();

            repos.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

            repos.slice(0, 6).forEach(repo => {
                const projectCard = document.createElement('div');
                projectCard.classList.add('project-card', 'animate__animated');
                projectCard.dataset.animation = 'animate__fadeInUp';

                const projectInfo = document.createElement('div');
                projectInfo.classList.add('project-info');
                projectInfo.innerHTML = `
                    <h3>${repo.name}</h3>
                    <p>${repo.description || 'Enterprise security tools and analysis.'}</p>
                    <a href="${repo.html_url}" class="btn btn-outline" target="_blank" rel="noopener noreferrer" style="padding: 0.5rem 1rem; font-size: 0.9rem;">View Source</a>
                `;

                const img = document.createElement('img');
                img.alt = `${repo.name} cover`;
                img.src = `projects/${repo.name}/preview.jpg`;
                img.onerror = function() {
                    this.src = 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80'; 
                };

                projectCard.appendChild(img);
                projectCard.appendChild(projectInfo);
                projectGrid.appendChild(projectCard);
                observer.observe(projectCard);
            });
        } catch (error) {
            console.error('Error:', error);
            projectGrid.innerHTML = `<p style="color: #94A3B8; text-align: center; grid-column: 1/-1;">Fetching latest deployment data...</p>`;
        }
    };

    fetchGitHubProjects();

    // --- GLOBAL THREAT SPHERE (3D ROTATING NEXUS) --- //
    const canvas = document.getElementById('threat-canvas'); 
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        
        const numParticles = 600; 
        const sphereRadius = 300; 
        const focalLength = 400; 
        
        let rotationX = 0;
        let rotationY = 0;
        let mouseX = 0;
        let mouseY = 0;

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX - width / 2) * 0.0005;
            mouseY = (e.clientY - height / 2) * 0.0005;
        });

        class Particle {
            constructor() {
                this.theta = Math.random() * 2 * Math.PI;
                this.phi = Math.acos(Math.random() * 2 - 1);
                
                this.x = sphereRadius * Math.sin(this.phi) * Math.cos(this.theta);
                this.y = sphereRadius * Math.sin(this.phi) * Math.sin(this.theta);
                this.z = sphereRadius * Math.cos(this.phi);
                
                this.baseSize = Math.random() * 1.5 + 0.5;
                // Cyber Blue and White nodes
                this.color = Math.random() > 0.15 ? '#0EA5E9' : '#FFFFFF';
            }

            update() {
                let rotX = rotationX + mouseY;
                let rotY = rotationY + mouseX;

                let cosY = Math.cos(rotY);
                let sinY = Math.sin(rotY);
                let x1 = this.x * cosY - this.z * sinY;
                let z1 = this.z * cosY + this.x * sinY;

                let cosX = Math.cos(rotX);
                let sinX = Math.sin(rotX);
                let y1 = this.y * cosX - z1 * sinX;
                let z2 = z1 * cosX + this.y * sinX;

                const scale = focalLength / (focalLength + z2 + sphereRadius); 
                this.projX = (width / 2) + (x1 * scale);
                this.projY = (height / 2) + (y1 * scale);
                this.projSize = this.baseSize * scale * 1.2;
                this.projAlpha = Math.max(0.1, Math.min(1, scale * 1.5)); 
            }

            draw() {
                if (this.projX > 0 && this.projX < width && this.projY > 0 && this.projY < height) {
                    ctx.beginPath();
                    ctx.arc(this.projX, this.projY, Math.max(0.1, this.projSize), 0, Math.PI * 2);
                    ctx.fillStyle = this.color;
                    ctx.globalAlpha = this.projAlpha;
                    ctx.fill();
                }
            }
        }

        function init() {
            particles = [];
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            rotationX += 0.001;
            rotationY += 0.002;
            particles.forEach(p => p.update());
            particles.sort((a, b) => a.projSize - b.projSize);
            particles.forEach(p => p.draw());
            requestAnimationFrame(animate);
        }

        init();
        animate();
    }
});
