import './style.css';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from 'three';
import { createIcons, Smile, Award, Archive, PenTool, CodeXml, Target, FileText, Menu, X, XCircle, CheckCircle2, Check, PlayCircle, Plus, Minus } from 'lucide';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

// Initialize Lucide icons
createIcons({
  icons: {
    Smile, Award, Archive, PenTool, CodeXml, Target, FileText, Menu, X, XCircle, CheckCircle2, Check, PlayCircle, Plus, Minus
  }
});

document.addEventListener("DOMContentLoaded", () => {
    // --- Three.js Hero Background ---
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const geometry = new THREE.TorusKnotGeometry(10, 3, 100, 16);
        const material = new THREE.MeshStandardMaterial({ 
            color: 0xffd43b, 
            roughness: 0.5,
            metalness: 0.7,
            wireframe: true 
        });
        const torusKnot = new THREE.Mesh(geometry, material);
        torusKnot.scale.set(0.3, 0.3, 0.3);
        scene.add(torusKnot);

        const pointLight = new THREE.PointLight(0xffffff, 100);
        pointLight.position.set(5, 5, 5);
        scene.add(pointLight);

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);

        camera.position.z = 20;

        const mouse = new THREE.Vector2();
        window.addEventListener('mousemove', (event) => {
            mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        });

        const clock = new THREE.Clock();

        const animate = () => {
            const elapsedTime = clock.getElapsedTime();
            
            torusKnot.rotation.y = .2 * elapsedTime;
            torusKnot.rotation.x += (mouse.y * 0.5 - torusKnot.rotation.x) * 0.05;
            torusKnot.rotation.y += (mouse.x * 0.5 - torusKnot.rotation.y) * 0.05;

            renderer.render(scene, camera);
            window.requestAnimationFrame(animate);
        };
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        });
    }

    // --- Mobile Menu Logic ---
    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    menuBtn.addEventListener('click', () => {
        gsap.to(mobileMenu, { autoAlpha: 1, duration: 0.3, onStart: () => mobileMenu.classList.add('flex') });
    });

    const closeMenu = () => {
        gsap.to(mobileMenu, { autoAlpha: 0, duration: 0.3, onComplete: () => mobileMenu.classList.remove('flex') });
    }

    closeBtn.addEventListener('click', closeMenu);
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // --- Interactive Checklist Logic ---
    const checklistGrid = document.getElementById('checklist-grid');
    const checklistResult = document.getElementById('checklist-result');

    if (checklistGrid && checklistResult) {
        const checkboxes = checklistGrid.querySelectorAll('input[type="checkbox"]');

        const checkResultVisibility = () => {
            const isAnyChecked = Array.from(checkboxes).some(cb => cb.checked);
            if (isAnyChecked) {
                gsap.to(checklistResult, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" });
            } else {
                gsap.to(checklistResult, { opacity: 0, y: -16, duration: 0.5, ease: "power3.out" });
            }
        };

        checklistGrid.addEventListener('change', checkResultVisibility);
    }
    
    // --- Testimonial Carousel ---
    let testimonialSwiper = null;
    const mediaQuery = window.matchMedia('(max-width: 767px)');

    function setupTestimonials(isMobile) {
        const swiperContainer = document.querySelector('.testimonial-swiper');
        if (isMobile) {
            if (!testimonialSwiper && swiperContainer) {
                testimonialSwiper = new Swiper(swiperContainer, {
                    modules: [Pagination],
                    slidesPerView: 1.1,
                    spaceBetween: 20,
                    centeredSlides: true,
                    loop: true,
                    pagination: {
                        el: '.swiper-pagination',
                        clickable: true,
                    },
                });
            }
        } else {
            if (testimonialSwiper) {
                testimonialSwiper.destroy(true, true);
                testimonialSwiper = null;
            }
        }
    }
    
    // Initial setup and listener
    setupTestimonials(mediaQuery.matches);
    mediaQuery.addEventListener('change', (e) => setupTestimonials(e.matches));

    // --- Modal Logic (Video & Case Study) ---
    const modals = {
        video: {
            el: document.getElementById('video-modal'),
            iframe: document.getElementById('video-iframe')
        },
        caseStudy: {
            el: document.getElementById('case-study-modal'),
            image: document.getElementById('case-study-modal-image'),
            title: document.getElementById('case-study-modal-title'),
            description: document.getElementById('case-study-modal-description')
        }
    };

    function openModal(modal) {
        gsap.to(modal, { autoAlpha: 1, onStart: () => modal.classList.add('flex') });
    }

    function closeModal(modal) {
        gsap.to(modal, { autoAlpha: 0, onComplete: () => {
            modal.classList.remove('flex');
            if (modals.video.el === modal && modals.video.iframe) {
                modals.video.iframe.src = ''; // Stop video
            }
        }});
    }

    // Video Modal Triggers
    document.querySelectorAll('.watch-video-btn').forEach(button => {
        button.addEventListener('click', () => {
            const videoId = button.dataset.videoId;
            if (videoId && modals.video.el && modals.video.iframe) {
                modals.video.iframe.src = `https://player.vimeo.com/video/${videoId}?autoplay=1&color=FFD43B&title=0&byline=0&portrait=0`;
                openModal(modals.video.el);
            }
        });
    });

    // Case Study Modal Triggers
    document.querySelectorAll('.case-study-card').forEach(button => {
        button.addEventListener('click', () => {
            const { title, description, image } = button.dataset;
            if (modals.caseStudy.el) {
                modals.caseStudy.image.src = image;
                modals.caseStudy.title.textContent = title;
                modals.caseStudy.description.textContent = description;
                openModal(modals.caseStudy.el);
            }
        });
    });

    // Close listeners for all modals
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });
    document.querySelectorAll('.modal-close-btn').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.closest('.modal-overlay')));
    });

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('open')) {
                    otherItem.classList.remove('open');
                    gsap.to(otherItem.querySelector('.faq-answer'), {
                        height: 0,
                        paddingTop: 0,
                        duration: 0.4,
                        ease: 'power3.inOut'
                    });
                }
            });

            // Toggle current item
            item.classList.toggle('open');
            gsap.to(answer, {
                height: isOpen ? 0 : 'auto',
                paddingTop: isOpen ? 0 : '0.5rem',
                duration: 0.4,
                ease: 'power3.inOut'
            });
        });
    });

    // --- GSAP Animations ---
    // Hero Section Load-in
    gsap.from(".hero-element", {
        duration: 1,
        y: 30,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5 // Delay to let 3D object load
    });

    // General Section Animations
    const sections = document.querySelectorAll('.animate-section');
    sections.forEach((section) => {
        const elements = Array.from(section.children).filter(child => !child.classList.contains('checklist-item'));
        gsap.from(elements, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none none"
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out"
        });
    });

    // Checklist items animation
    gsap.from(".checklist-item", {
        scrollTrigger: {
            trigger: "#checklist-grid",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out"
    });


    // Service Items Animation
    gsap.from(".service-item", {
        scrollTrigger: {
            trigger: "#services",
            start: "top 60%",
            toggleActions: "play none none none"
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Case Studies & Testimonials Card Animation
    gsap.from(".case-study-card button, .testimonial-card", {
        scrollTrigger: {
            trigger: "#case-studies",
            start: "top 70%",
            toggleActions: "play none none none"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    // --- Sticky Footer Animation ---
    const stickyFooter = document.getElementById('sticky-footer');
    if (stickyFooter) {
        ScrollTrigger.create({
            trigger: "#hero",
            start: "bottom 80%",
            onEnter: () => gsap.to(stickyFooter, { y: 0, duration: 0.5, ease: "power3.out" }),
            onLeaveBack: () => gsap.to(stickyFooter, { y: "100%", duration: 0.5, ease: "power3.in" })
        });
    }
});
