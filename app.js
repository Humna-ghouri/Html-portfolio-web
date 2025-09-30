        // Real Projects Data from GitHub
        const projectsData = [
            {
                id: 1,
                title: "Secure Task Manager",
                description: "A full-stack MERN application with JWT authentication, complete CRUD operations, task priorities, and due date management. Features secure user authentication and responsive design.",
                category: "full-stack",
                technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT"],
                icon: "fas fa-tasks",
                image: "https://img.freepik.com/premium-vector/software-development-web-programming-languages-css-html-it-ui-programmer-cartoon-character-developing-website-coding-flat-illustration-banner_128772-1786.jpg",
                liveDemo: "https://frontendui-qw57.onrender.com/",
                github: "https://github.com/Humna-ghouri/Frontendui",
                overlayInfo: {
                    title: "MERN Stack Application",
                    description: "Secure task management with authentication, priorities & due dates"
                }
            },
            {
                id: 3,
                title: "Social Post Sharing App",
                description: "Real-time post sharing application with Firebase Authentication and Firestore database. Users can create, share, and interact with posts in real-time.",
                category: "full-stack",
                technologies: ["React", "Firebase", "Firestore", "Authentication"],
                icon: "fas fa-share-alt",
                image: "https://img.freepik.com/premium-vector/software-development-web-programming-languages-css-html-it-ui-programmer-cartoon-character-developing-website-coding-flat-illustration-banner_128772-1786.jpg",
                liveDemo: "https://humna-ghouri.github.io/hackathon-app/",
                github: "https://github.com/Humna-ghouri/hackathon-app",
                overlayInfo: {
                    title: "Real-time Social App",
                    description: "Post sharing with Firebase Auth & Firestore integration"
                }
            },
            {
                id: 4,
                title: "E-commerce Platform",
                description: "A fully responsive e-commerce website with product showcase, shopping cart functionality, and modern UI/UX design patterns. Built with React and modern CSS.",
                category: "frontend",
                technologies: ["React", "CSS3", "JavaScript", "Responsive"],
                icon: "fas fa-shopping-cart",
                image: "https://img.freepik.com/premium-vector/software-development-web-programming-languages-css-html-it-ui-programmer-cartoon-character-developing-website-coding-flat-illustration-banner_128772-1786.jpg",
                liveDemo: "https://humna-ghouri.github.io/E-commerce/",
                github: "https://github.com/Humna-ghouri/E-commerce",
                overlayInfo: {
                    title: "Modern E-commerce",
                    description: "Full-featured shopping experience with cart management"
                }
            },
            {
                id: 5,
                title: "Brainwave Matrix Intern",
                description: "An innovative project developed during internship featuring advanced algorithms, API integrations, and modern web technologies showcasing technical expertise.",
                category: "mini-apps",
                technologies: ["JavaScript", "HTML5", "CSS3", "API Integration"],
                icon: "fas fa-brain",
                image: "https://img.freepik.com/premium-vector/software-development-web-programming-languages-css-html-it-ui-programmer-cartoon-character-developing-website-coding-flat-illustration-banner_128772-1786.jpg",
                liveDemo: "https://humna-ghouri.github.io/Brainwave_Matrix_Intern/",
                github: "https://github.com/Humna-ghouri/Brainwave_Matrix_Intern",
                overlayInfo: {
                    title: "AI-Powered Interface",
                    description: "Innovative algorithms with seamless API integration"
                }
            },
            {
                id: 6,
                title: "Custom Client Website",
                description: "A bespoke website solution crafted for client requirements featuring custom animations, interactive elements, and optimized performance.",
                category: "frontend",
                technologies: ["HTML5", "CSS3", "JavaScript", "Animation"],
                icon: "fas fa-globe-americas",
                image: "https://img.freepik.com/premium-vector/software-development-web-programming-languages-css-html-it-ui-programmer-cartoon-character-developing-website-coding-flat-illustration-banner_128772-1786.jpg",
                liveDemo: "https://humna-ghouri.github.io/client-web/",
                github: "https://github.com/Humna-ghouri/client-web",
                overlayInfo: {
                    title: "Bespoke Solution",
                    description: "Custom-built with smooth animations and optimized performance"
                }
            },
            {
                id: 7,
                title: "Portfolio Showcase",
                description: "A stunning portfolio website showcasing creative work with modern design principles, smooth animations, and responsive layout.",
                category: "frontend",
                technologies: ["HTML5", "CSS3", "JavaScript", "Responsive"],
                icon: "fas fa-user-tie",
                image: "https://img.freepik.com/premium-vector/software-development-web-programming-languages-css-html-it-ui-programmer-cartoon-character-developing-website-coding-flat-illustration-banner_128772-1786.jpg",
                liveDemo: "https://humna-ghouri.github.io/client-portfolio/",
                github: "https://github.com/Humna-ghouri/client-portfolio",
                overlayInfo: {
                    title: "Creative Portfolio",
                    description: "Modern design showcase with stunning visual presentation"
                }
            },
          
        ];

        const projectsGrid = document.getElementById('projectsGrid');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const searchInput = document.getElementById('projectSearch');
        const loadingScreen = document.getElementById('loadingScreen');
        const header = document.getElementById('header');
        const navLinks = document.getElementById('navLinks');
        const mobileToggle = document.getElementById('mobileToggle');
        const scrollTop = document.getElementById('scrollTop');

        function generateProjectCard(project) {
            return `
                <div class="project-card" data-category="${project.category}">
                    <div class="project-image">
                        ${project.image ? 
                            `<img src="${project.image}" alt="${project.title}" loading="lazy">` :
                            `<i class="${project.icon} project-icon"></i>`
                        }
                        <div class="project-overlay">
                            <div class="overlay-content">
                                <div class="overlay-title">${project.overlayInfo.title}</div>
                                <div class="overlay-description">${project.overlayInfo.description}</div>
                            </div>
                        </div>
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <div class="project-tech">
                            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                        <div class="project-links">
                            <a href="${project.liveDemo}" target="_blank" class="project-link primary">
                                <i class="fas fa-external-link-alt"></i>
                                Live Demo
                            </a>
                            <a href="${project.github}" target="_blank" class="project-link secondary">
                                <i class="fab fa-github"></i>
                                Code
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }

        function renderProjects(projectsToShow = projectsData) {
            projectsGrid.innerHTML = projectsToShow.map(project => generateProjectCard(project)).join('');

            setTimeout(() => {
                const cards = document.querySelectorAll('.project-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, index * 100);
                });
            }, 50);
        }

        function filterProjects(category) {
            const filteredProjects = category === 'all' 
                ? projectsData 
                : projectsData.filter(project => project.category === category);

            const projectCards = document.querySelectorAll('.project-card');
            projectCards.forEach(card => {
                card.classList.add('hidden');
            });

            setTimeout(() => {
                renderProjects(filteredProjects);
            }, 300);
        }

        function searchProjects(searchTerm) {
            const term = searchTerm.toLowerCase().trim();
            if (term === '') {
                renderProjects(projectsData);
                return;
            }

            const filteredProjects = projectsData.filter(project => 
                project.title.toLowerCase().includes(term) ||
                project.description.toLowerCase().includes(term) ||
                project.technologies.some(tech => tech.toLowerCase().includes(term)) ||
                project.category.toLowerCase().includes(term)
            );

            renderProjects(filteredProjects);
        }

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const category = button.getAttribute('data-filter');
                filterProjects(category);

                searchInput.value = '';
            });
        });

        searchInput.addEventListener('input', (e) => {
            searchProjects(e.target.value);

            filterButtons.forEach(btn => btn.classList.remove('active'));
            document.querySelector('.filter-btn[data-filter="all"]').classList.add('active');
        });

        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
            }, 1500);
        });

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            if (window.scrollY > 300) {
                scrollTop.classList.add('visible');
            } else {
                scrollTop.classList.remove('visible');
            }
        });

        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }

                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });

        const sections = document.querySelectorAll('section');
        const navLinksAll = document.querySelectorAll('.nav-links a');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            navLinksAll.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(el => {
            observer.observe(el);
        });

        scrollTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        document.querySelector('.contact-form form').addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData);

            alert('Thank you for your message! I will get back to you soon.');

            e.target.reset();
        });

        document.addEventListener('DOMContentLoaded', () => {
            renderProjects();
        });

        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const shapes = document.querySelectorAll('.shape');

            shapes.forEach((shape, index) => {
                const speed = 0.5 + (index * 0.2);
                const yPos = -(scrolled * speed);
                shape.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.1}deg)`;
            });
        });

        const skillCards = document.querySelectorAll('.skill-card');
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, { threshold: 0.1 });

        skillCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'all 0.5s ease';
            skillObserver.observe(card);
        });

        const subtitle = document.querySelector('.hero .subtitle');
        if (subtitle) {
            const text = subtitle.textContent;
            subtitle.textContent = '';
            let i = 0;

            setTimeout(() => {
                const typeWriter = () => {
                    if (i < text.length) {
                        subtitle.textContent += text.charAt(i);
                        i++;
                        setTimeout(typeWriter, 50);
                    }
                };
                typeWriter();
            }, 1000);
        }

        document.addEventListener('mousemove', (e) => {
            const cards = document.querySelectorAll('.project-card');
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = (y - centerY) / 20;
                    const rotateY = (centerX - x) / 20;

                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
                } else {
                    card.style.transform = '';
                }
            });
        });

        if ('loading' in HTMLImageElement.prototype) {
            const images = document.querySelectorAll('img[loading="lazy"]');
            images.forEach(img => {
                img.src = img.src;
            });
        } else {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
            document.body.appendChild(script);
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
            }
        });

        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, false);

        console.log('%c🚀 Portfolio Loaded Successfully!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
        console.log('%cMade with ❤️ by Humna Ghouri', 'color: #ec4899; font-size: 14px;');
