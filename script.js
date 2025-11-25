document.addEventListener('DOMContentLoaded', () => {

    // Boot Sequence
    const bootScreen = document.getElementById('boot-screen');
    const loadingBar = document.getElementById('loading-bar');
    const mainInterface = document.getElementById('main-interface');

    console.log('DOM Loaded - Boot sequence starting');

    if (!bootScreen || !mainInterface || !loadingBar) {
        console.error('Critical elements not found!');
        return;
    }

    setTimeout(() => {
        loadingBar.style.width = '100%';
        console.log('Loading bar animated');
    }, 100);

    setTimeout(() => {
        console.log('Transitioning to main interface');
        bootScreen.classList.add('hidden');
        mainInterface.classList.remove('hidden');
        startIdentityRotation();
        console.log('Boot screen hidden, main interface shown');
    }, 2000);

    // Identity Rotation Animation
    function startIdentityRotation() {
        const identityElement = document.getElementById('rotating-identity');
        if (!identityElement) return;

        const identities = [
            "Your ERP Landing Page",
            "Your CRM System",
            "Your Open Source Project",
            "Your SaaS Platform",
            "Your Enterprise Solution"
        ];
        let identityIndex = 0;

        setInterval(() => {
            identityElement.style.opacity = '0';

            setTimeout(() => {
                identityIndex = (identityIndex + 1) % identities.length;
                identityElement.textContent = identities[identityIndex];
                identityElement.style.opacity = '1';
            }, 300);
        }, 3000);
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Chat Demo Interaction
    const chatDemoBtn = document.querySelector('.btn-demo-trigger');
    const chatBody = document.querySelector('.chat-interface-body');

    if (chatDemoBtn && chatBody) {
        console.log('Chat demo elements found');

        chatDemoBtn.addEventListener('click', () => {
            console.log('Chat demo started');

            // Disable button during demo
            chatDemoBtn.disabled = true;
            chatDemoBtn.textContent = 'Running Demo...';
            chatDemoBtn.style.opacity = '0.7';
            chatDemoBtn.style.cursor = 'wait';

            // Clear existing chat
            chatBody.innerHTML = '';

            const conversation = [
                {
                    sender: 'ai',
                    text: "👋 Hi! I'm your AI business assistant. I can help you create custom workflows, dashboards, and automations. What would you like to build?",
                    delay: 500,
                    typing: 1500
                },
                {
                    sender: 'user',
                    text: "I need to track leads from WhatsApp, Instagram, and email in one place",
                    delay: 1000,
                    typing: 0
                },
                {
                    sender: 'ai',
                    text: "✨ Perfect! I'll create a unified lead tracking system for you. Let me connect WhatsApp, Instagram, and email APIs...<br><br>📊 Creating dashboard with:<br>• Lead source tracking<br>• Response time monitoring<br>• Conversion analytics<br>• Auto-follow up triggers",
                    delay: 1000,
                    typing: 2500
                },
                {
                    sender: 'user',
                    text: "Can you add automatic follow-ups for leads that don't respond in 2 hours?",
                    delay: 2000,
                    typing: 0
                },
                {
                    sender: 'ai',
                    text: "🚀 Setting up smart automation:<br><br>⚡ Auto-follow up workflow:<br>• Trigger: No response in 2 hours<br>• Action: Send personalized follow-up<br>• Escalation: Notify team lead if no response in 24h<br>• Smart timing: Only during business hours<br><br>✅ Automation is live! Testing now...",
                    delay: 1000,
                    typing: 3000
                },
                {
                    sender: 'user',
                    text: "Amazing! Can you also create a sales dashboard for my team?",
                    delay: 2000,
                    typing: 0
                },
                {
                    sender: 'ai',
                    text: "📈 Creating your sales dashboard now!<br><br>🎯 Dashboard includes:<br>• Daily/weekly/monthly targets<br>• Individual performance metrics<br>• Lead conversion funnel<br>• Revenue tracking<br>• Team leaderboard<br>• Real-time notifications<br><br>✨ Dashboard is ready! Your team can access it now. Want to see it in action?",
                    delay: 1000,
                    typing: 2500
                }
            ];

            let totalDelay = 0;

            conversation.forEach((msg, index) => {
                // Add delay before this step starts
                totalDelay += msg.delay;

                setTimeout(() => {
                    if (msg.sender === 'ai' && msg.typing > 0) {
                        // Show typing indicator for AI
                        const typingId = showTypingIndicator();
                        console.log('Showing typing indicator', typingId);

                        // Wait for typing duration then show message
                        setTimeout(() => {
                            removeTypingIndicator(typingId);
                            addChatMessage(msg.text, msg.sender);

                            // Check if finished
                            if (index === conversation.length - 1) {
                                finishDemo();
                            }
                        }, msg.typing);

                    } else {
                        // User message (instant)
                        addChatMessage(msg.text, msg.sender);

                        // Check if finished
                        if (index === conversation.length - 1) {
                            finishDemo();
                        }
                    }
                }, totalDelay);

                // Add typing duration to total delay for next message
                if (msg.sender === 'ai') {
                    totalDelay += msg.typing;
                }
            });

            function finishDemo() {
                setTimeout(() => {
                    chatDemoBtn.disabled = false;
                    chatDemoBtn.textContent = 'Run Demo Again';
                    chatDemoBtn.style.opacity = '1';
                    chatDemoBtn.style.cursor = 'pointer';
                    console.log('Demo finished');
                }, 1000);
            }
        });
    } else {
        console.error('Chat demo elements NOT found');
    }

    function showTypingIndicator() {
        const id = 'typing-' + Date.now();
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-msg', 'ai');
        msgDiv.id = id;

        const avatarDiv = document.createElement('div');
        avatarDiv.classList.add('avatar-xs');
        avatarDiv.textContent = 'OM';

        const bubbleDiv = document.createElement('div');
        bubbleDiv.classList.add('typing-indicator');

        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.classList.add('typing-dot');
            bubbleDiv.appendChild(dot);
        }

        msgDiv.appendChild(avatarDiv);
        msgDiv.appendChild(bubbleDiv);
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;

        return id;
    }

    function removeTypingIndicator(id) {
        const el = document.getElementById(id);
        if (el) el.remove();
    }

    function addChatMessage(htmlContent, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-msg', sender);

        // Create Avatar
        const avatarDiv = document.createElement('div');
        if (sender === 'ai') {
            avatarDiv.classList.add('avatar-xs');
            avatarDiv.textContent = 'OM';
        } else {
            avatarDiv.classList.add('avatar-xs', 'user-av');
            avatarDiv.textContent = '👤';
        }

        // Create Bubble
        const bubbleDiv = document.createElement('div');
        bubbleDiv.classList.add('msg-bubble');
        bubbleDiv.innerHTML = htmlContent;

        // Assemble
        msgDiv.appendChild(avatarDiv);
        msgDiv.appendChild(bubbleDiv);

        // Add to body
        chatBody.appendChild(msgDiv);

        // Scroll to bottom
        chatBody.scrollTop = chatBody.scrollHeight;

        // Add simple fade-in animation
        msgDiv.style.opacity = '0';
        msgDiv.style.transform = 'translateY(10px)';
        msgDiv.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

        requestAnimationFrame(() => {
            msgDiv.style.opacity = '1';
            msgDiv.style.transform = 'translateY(0)';
        });
    }

    // Intersection Observer for Fade-in Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.feature-card, .system-card, .diagnostic-alert');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Particle Background
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const particles = [];
        const particleCount = 50;

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }

            draw() {
                ctx.fillStyle = 'rgba(0, 255, 0, 0.5)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        }

        animate();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // Text Cycle Animation
    const dynamicText = document.getElementById('dynamic-text');
    if (dynamicText) {
        const words = ["Open Source Project", "ERP", "CRM", "Landing Page", "SaaS Platform"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (isDeleting) {
                dynamicText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50;
            } else {
                dynamicText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typeSpeed = 3000; // Wait 3 seconds before deleting
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500;
            }

            setTimeout(typeEffect, typeSpeed);
        }

        // Start the typing effect
        setTimeout(typeEffect, 1000);
    }

});
