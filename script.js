// ===== Email delivery configuration (fill these to enable direct email) =====
// 1) Create a free account at https://www.emailjs.com/
// 2) Create a service (SERVICE_ID) and an email template (TEMPLATE_ID)
// 3) Get your public key (PUBLIC_KEY)
// 4) Paste them below. Leave as empty strings to fallback to mailto:
const EMAILJS_PUBLIC_KEY = '';   // e.g. 'ZxY...'
const EMAILJS_SERVICE_ID = '';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = '';  // e.g. 'template_def456'

// Optional: Formspree endpoint as a no-key alternative
// Create one at https://formspree.io/, then paste your endpoint like:
// 'https://formspree.io/f/abcdwxyz'
const FORMSPREE_ENDPOINT = '';

// Initialize EmailJS if configured
try {
    if (EMAILJS_PUBLIC_KEY && window.emailjs && typeof window.emailjs.init === 'function') {
        window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
        console.log('EmailJS initialized.');
    }
} catch (err) {
    console.warn('EmailJS init skipped:', err);
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Portfolio Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe portfolio items, video items, and animation items
document.querySelectorAll('.portfolio-item, .video-item, .animation-item, .stat-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

// Modal functionality
const modal = document.getElementById('projectModal');
const closeModal = document.querySelector('.close-modal');
const viewButtons = document.querySelectorAll('.view-btn');

// Close modal when clicking the X
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Handle view project button clicks
viewButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const portfolioItem = button.closest('.portfolio-item');
        const title = portfolioItem.querySelector('.portfolio-overlay h3').textContent;
        const description = portfolioItem.querySelector('.portfolio-overlay p').textContent;
        const image = portfolioItem.querySelector('.portfolio-image img').src;
        
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <h2>${title}</h2>
            <img src="${image}" alt="${title}" style="width: 100%; border-radius: 8px; margin: 1rem 0;">
            <p style="color: #6b7280; line-height: 1.8;">${description}</p>
            <p style="margin-top: 1rem; color: #1a1a1a;">This is a professional AI-generated image project showcasing advanced techniques in digital art creation. The project demonstrates expertise in prompt engineering, style transfer, and post-processing techniques to create stunning visual content.</p>
        `;
        modal.style.display = 'block';
    });
});

// Video play button functionality
const playButtons = document.querySelectorAll('.play-button');

// Function to create video player based on type
function createVideoPlayer(videoType, videoUrl, title, thumbnail = '') {
    let videoHTML = '';
    
    if (videoType === 'youtube') {
        // YouTube embed
        let videoId = videoUrl;
        // Handle both full YouTube URLs and just video IDs
        if (videoUrl.includes('youtube.com/watch?v=')) {
            videoId = videoUrl.split('v=')[1]?.split('&')[0];
        } else if (videoUrl.includes('youtu.be/')) {
            videoId = videoUrl.split('youtu.be/')[1]?.split('?')[0];
        } else if (videoUrl.includes('youtube.com/embed/')) {
            videoId = videoUrl.split('embed/')[1]?.split('?')[0];
        }
        // Use youtube-nocookie domain and proper embed parameters
        videoHTML = `
            <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 1rem 0; border-radius: 8px; background: #000;">
                <iframe 
                    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;"
                    src="https://www.youtube-nocookie.com/embed/${videoId}?modestbranding=1&rel=0&showinfo=0" 
                    title="${title}"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
        `;
    } else if (videoType === 'vimeo') {
        // Vimeo embed
        let videoId = videoUrl;
        if (videoUrl.includes('vimeo.com/')) {
            videoId = videoUrl.split('vimeo.com/')[1]?.split('?')[0];
        }
        videoHTML = `
            <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 1rem 0; border-radius: 8px; background: #000;">
                <iframe 
                    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;"
                    src="https://player.vimeo.com/video/${videoId}?autoplay=1&title=0&byline=0&portrait=0" 
                    title="${title}"
                    allow="autoplay; fullscreen; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            </div>
        `;
    } else if (videoType === 'direct') {
        // Direct video file (HTML5 video player)
        const posterAttr = thumbnail ? `poster="${thumbnail}"` : '';
        const videoId = 'video-player-' + Math.random().toString(36).substr(2, 9);
        videoHTML = `
            <div style="position: relative; margin: 1rem 0; border-radius: 8px; overflow: hidden; background: #000;">
                <video 
                    id="${videoId}"
                    class="portfolio-video-player"
                    controls 
                    preload="auto"
                    playsinline
                    style="width: 100%; display: block; max-height: 70vh; background: #000;"
                    ${posterAttr}
                    data-video-url="${videoUrl}"
                    >
                    <source src="${videoUrl}" type="video/mp4" />
                    <source src="${videoUrl}" type="video/webm" />
                    <source src="${videoUrl}" type="video/ogg" />
                    <p style="padding: 2rem; text-align: center; color: white;">
                        Your browser does not support the video tag.
                        <br>
                        <a href="${videoUrl}" target="_blank" style="color: #60a5fa; text-decoration: underline; margin-top: 0.5rem; display: inline-block;">Click here to download the video</a>
                    </p>
                </video>
            </div>
        `;
    } else {
        // Unknown video type
        videoHTML = `
            <div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 1rem 0; border-radius: 8px; background: #000; display: flex; align-items: center; justify-content: center;">
                <div style="padding: 2rem; text-align: center; color: white;">
                    <p>Unknown video type: ${videoType}</p>
                    <p style="font-size: 0.875rem; opacity: 0.8; margin-top: 0.5rem;">Please use 'youtube', 'vimeo', or 'direct'</p>
                </div>
            </div>
        `;
    }
    
    return videoHTML;
}

playButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const videoItem = button.closest('.video-item');
        const title = videoItem.querySelector('.video-info h3').textContent;
        const description = videoItem.querySelector('.video-info p').textContent;
        const videoType = videoItem.getAttribute('data-video-type') || 'direct';
        const videoUrl = videoItem.getAttribute('data-video-url') || '';
        const thumbnail = videoItem.querySelector('.video-thumbnail img')?.src || '';
        
        if (!videoUrl) {
            alert('Video URL not specified. Please add a data-video-url attribute to the video item.');
            console.error('Video URL missing for:', title);
            return;
        }
        
        console.log('Loading video:', { title, videoType, videoUrl });
        
        const modalBody = document.getElementById('modalBody');
        const videoPlayer = createVideoPlayer(videoType, videoUrl, title, thumbnail);
        
        modalBody.innerHTML = `
            <h2>${title}</h2>
            ${videoPlayer}
            <p style="color: #6b7280; line-height: 1.8; margin-top: 1.5rem;">${description}</p>
            <p style="margin-top: 1rem; color: #1a1a1a;">This AI-generated video project showcases dynamic motion graphics and visual storytelling. Created using advanced AI video generation techniques, this project demonstrates expertise in prompt-based video creation, temporal consistency, and post-production refinement.</p>
        `;
        modal.style.display = 'block';
        
        // Add error handling for direct video files
        if (videoType === 'direct') {
            setTimeout(() => {
                const video = modalBody.querySelector('.portfolio-video-player');
                if (video) {
                    // Add multiple event listeners for better error detection
                    video.addEventListener('error', function(e) {
                        console.error('Video load error:', e, video.error);
                        const errorCode = video.error ? video.error.code : 'unknown';
                        const errorMessage = video.error ? video.error.message : 'Unknown error';
                        console.error('Error code:', errorCode, 'Message:', errorMessage);
                        
                        const errorDiv = document.createElement('div');
                        errorDiv.style.cssText = 'padding: 2rem; text-align: center; color: white; background: rgba(220, 38, 38, 0.9); border-radius: 8px; margin-top: 1rem;';
                        errorDiv.innerHTML = `
                            <p style="font-weight: bold; margin-bottom: 0.5rem;">Video could not be loaded</p>
                            <p style="font-size: 0.875rem; opacity: 0.9; margin-bottom: 0.5rem;">Error: ${errorMessage}</p>
                            <p style="font-size: 0.875rem; opacity: 0.8; margin-top: 0.5rem;">
                                <a href="${videoUrl}" target="_blank" style="color: #93c5fd; text-decoration: underline; font-weight: 600;">Try opening video in a new tab</a>
                            </p>
                        `;
                        video.style.display = 'none';
                        video.parentElement.appendChild(errorDiv);
                    });
                    
                    video.addEventListener('loadstart', function() {
                        console.log('Video load started:', videoUrl);
                    });
                    
                    video.addEventListener('loadeddata', function() {
                        console.log('Video loaded successfully:', videoUrl);
                    });
                    
                    video.addEventListener('canplay', function() {
                        console.log('Video can play:', videoUrl);
                    });
                    
                    video.addEventListener('stalled', function() {
                        console.warn('Video stalled:', videoUrl);
                    });
                    
                    video.addEventListener('waiting', function() {
                        console.warn('Video waiting for data:', videoUrl);
                    });
                    
                    // Try to load the video and play it
                    video.load();
                    
                    // Try to play the video (may fail due to browser autoplay policies)
                    video.play().catch(function(error) {
                        console.log('Autoplay prevented:', error);
                        // This is normal - user interaction is required
                        // Add a play button overlay if needed
                        const playOverlay = document.createElement('div');
                        playOverlay.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); cursor: pointer; z-index: 10; background: rgba(0,0,0,0.7); border-radius: 50%; width: 80px; height: 80px; display: flex; align-items: center; justify-content: center;';
                        playOverlay.innerHTML = '<svg width="40" height="40" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>';
                        playOverlay.addEventListener('click', function() {
                            video.play();
                            playOverlay.remove();
                        });
                        video.parentElement.style.position = 'relative';
                        video.parentElement.appendChild(playOverlay);
                    });
                } else {
                    console.error('Video element not found in modal');
                }
            }, 100);
        }
        
        // Log if video fails to load (for iframes, we can't directly detect, but we can check after a delay)
        if (videoType === 'youtube' || videoType === 'vimeo') {
            setTimeout(() => {
                const iframe = modalBody.querySelector('iframe');
                if (iframe) {
                    iframe.onerror = () => {
                        console.error('Video iframe failed to load:', videoUrl);
                    };
                }
            }, 1000);
        }
    });
});

// Animation item click functionality
const animationItems = document.querySelectorAll('.animation-item');

animationItems.forEach(item => {
    item.addEventListener('click', () => {
        const title = item.querySelector('.animation-overlay h3').textContent;
        const description = item.querySelector('.animation-overlay p').textContent;
        
        const modalBody = document.getElementById('modalBody');
        modalBody.innerHTML = `
            <h2>${title}</h2>
            <div style="width: 100%; height: 400px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; margin: 1rem 0; display: flex; align-items: center; justify-content: center; color: white;">
                <p>Animation preview would be displayed here</p>
            </div>
            <p style="color: #6b7280; line-height: 1.8;">${description}</p>
            <p style="margin-top: 1rem; color: #1a1a1a;">This animation project showcases creative motion design and visual effects. Created using advanced animation techniques and AI-assisted tools, this project demonstrates expertise in timing, easing, and visual storytelling through motion.</p>
        `;
        modal.style.display = 'block';
    });
});

// Contact form submission
function setupContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (!contactForm) {
        console.error('Contact form not found');
        return;
    }
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values using IDs
        const nameInput = document.getElementById('contactName');
        const emailInput = document.getElementById('contactEmail');
        const subjectInput = document.getElementById('contactSubject');
        const messageInput = document.getElementById('contactMessage');
        const formMessage = document.getElementById('formMessage');
        const submitBtn = document.getElementById('submitBtn');
        
        // Helper function to show form messages
        function showFormMessage(text, type = 'success') {
            if (formMessage) {
                formMessage.style.display = 'block';
                formMessage.textContent = text;
                formMessage.style.background = type === 'error' ? 'rgba(220, 38, 38, 0.1)' : 'rgba(34, 197, 94, 0.1)';
                formMessage.style.color = type === 'error' ? '#dc2626' : '#22c55e';
                formMessage.style.border = `1px solid ${type === 'error' ? '#dc2626' : '#22c55e'}`;
            }
        }
        
        if (!nameInput || !emailInput || !subjectInput || !messageInput) {
            showFormMessage('Error: Form fields not found. Please refresh the page.', 'error');
            return;
        }
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        // Validate form
        if (!name || !email || !subject || !message) {
            showFormMessage('Please fill in all fields.', 'error');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            return;
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            emailInput.focus();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
            return;
        }
        
        // Attempt direct email via EmailJS if configured
        const emailJsConfigured = Boolean(EMAILJS_PUBLIC_KEY && EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && window.emailjs);

        if (emailJsConfigured) {
            const templateParams = {
                from_name: name,
                from_email: email,
                subject: subject,
                message: message
            };

            window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
                .then(() => {
                    showFormMessage(`Thanks, ${name}! Your message was sent successfully.`, 'success');
                    contactForm.reset();
                })
                .catch((error) => {
                    console.error('EmailJS send failed:', error);
                    // Try Formspree next if configured
                    if (FORMSPREE_ENDPOINT) {
                        fetch(FORMSPREE_ENDPOINT, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Accept': 'application/json'
                            },
                            body: JSON.stringify({ name, email, subject, message })
                        })
                        .then((res) => {
                            if (!res.ok) throw new Error(`Formspree error: ${res.status}`);
                            showFormMessage(`Thanks, ${name}! Your message was sent.`, 'success');
                            contactForm.reset();
                        })
                        .catch((err) => {
                            console.error('Formspree send failed:', err);
                            const mailtoLink = `mailto:wahibak97@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
                            showFormMessage(`We couldn't send automatically. Opening your email app...`, 'error');
                            setTimeout(() => { window.location.href = mailtoLink; }, 400);
                        })
                        .finally(() => {
                            submitBtn.disabled = false;
                            submitBtn.textContent = 'Send Message';
                            setTimeout(() => { formMessage.style.display = 'none'; }, 4000);
                        });
                        return;
                    } else {
                        const mailtoLink = `mailto:wahibak97@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
                        showFormMessage(`We couldn't send automatically. Opening your email app...`, 'error');
                        setTimeout(() => { window.location.href = mailtoLink; }, 400);
                    }
                })
                .finally(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Send Message';
                    setTimeout(() => { formMessage.style.display = 'none'; }, 4000);
                });
            return;
        }

        // If not configured, try Formspree if set; otherwise fallback to mailto
        if (FORMSPREE_ENDPOINT) {
            fetch(FORMSPREE_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ name, email, subject, message })
            })
            .then((res) => {
                if (!res.ok) throw new Error(`Formspree error: ${res.status}`);
                showFormMessage(`Thanks, ${name}! Your message was sent.`, 'success');
                contactForm.reset();
            })
            .catch((err) => {
                console.error('Formspree send failed:', err);
                const mailtoLink = `mailto:wahibak97@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
                showFormMessage(`We couldn't send automatically. Opening your email app...`, 'error');
                setTimeout(() => { window.location.href = mailtoLink; }, 400);
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
                setTimeout(() => { formMessage.style.display = 'none'; }, 4000);
            });
            return;
        }

        // Fallback: mailto
        const mailtoLink = `mailto:wahibak97@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        console.log('EmailJS not configured. Falling back to mailto.');
        showFormMessage(`Opening your email app to send the message...`, 'success');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
        setTimeout(() => {
            window.location.href = mailtoLink;
            setTimeout(() => {
                contactForm.reset();
                formMessage.style.display = 'none';
            }, 1000);
        }, 400);
    });
}

// Initialize contact form when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupContactForm);
} else {
    setupContactForm();
}

// Add active state to navigation links based on scroll position
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.style.color = '';
            });
            if (navLink) {
                navLink.style.color = 'var(--primary-color)';
            }
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - scrolled / window.innerHeight;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Keyboard accessibility for modal
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});

// Add hover effect to portfolio items on mobile
if (window.innerWidth <= 768) {
    portfolioItems.forEach(item => {
        item.addEventListener('touchstart', () => {
            item.style.transform = 'scale(0.98)';
        });
        item.addEventListener('touchend', () => {
            setTimeout(() => {
                item.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// Animate skill tags on scroll and make them clickable
const skillTags = document.querySelectorAll('.skill-tag');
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

// Map skill tags to their corresponding sections
const skillSectionMap = {
    'AI Image Generation': '#ai-pictures',
    'AI Video Creation': '#ai-videos',
    'Motion Graphics': '#animations',
    '3D Animation': '#animations',
    'Visual Effects': '#ai-videos',
    'Creative Direction': '#ai-pictures'
};

skillTags.forEach(tag => {
    tag.style.opacity = '0';
    tag.style.transform = 'translateY(20px)';
    tag.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    tag.style.cursor = 'pointer';
    skillObserver.observe(tag);
    
    // Add click functionality to scroll to relevant section
    tag.addEventListener('click', () => {
        const skillText = tag.textContent.trim();
        const targetSection = skillSectionMap[skillText];
        
        if (targetSection) {
            const section = document.querySelector(targetSection);
            if (section) {
                const offsetTop = section.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Add a visual feedback
                tag.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    tag.style.transform = 'translateY(0)';
                }, 150);
            }
        }
    });
    
    // Add hover effect
    tag.addEventListener('mouseenter', () => {
        tag.style.transform = 'translateY(-2px) scale(1.05)';
    });
    
    tag.addEventListener('mouseleave', () => {
        tag.style.transform = 'translateY(0) scale(1)';
    });
});

// Add counter animation to stats
const statNumbers = document.querySelectorAll('.stat-item h3');

const animateCounter = (element) => {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current) + '+';
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + '+';
        }
    };
    
    updateCounter();
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('h3');
            if (statNumber && !statNumber.classList.contains('animated')) {
                statNumber.classList.add('animated');
                animateCounter(statNumber);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(stat => {
    statsObserver.observe(stat);
});

