AOS.init({ duration: 800 });

const text = [ "Sathish A", "a Web Developer", "a Software Engineer"];
let typing = document.getElementById("typing");

function runTypingEffect() {
    let i = 0, j = 0;
    function type() {
        if (i >= text.length) return;
        const word = text[i];
        typing.textContent = word.substring(0, j++);
        if (j <= word.length) {
            setTimeout(type, 150);
        } else {
            i++;
            j = 0;
            setTimeout(type, 1000);
        }
    }
    type();
}

window.addEventListener("load", runTypingEffect);

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let currentSection = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) currentSection = section.getAttribute("id");
    });
    
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(currentSection)) link.classList.add("active");
    });
});

const projectData = {
    project1: {
        title: "Railway Reservation System",
        duration: "July 2024 - September 2024",
        description: "A comprehensive Railway Reservation System that enables users to seamlessly search for trains, book tickets, and manage their reservations through an intuitive interface.",
        points: [
            "Developed using HTML, CSS, JavaScript, Python, and MongoDB",
            "Implemented real-time seat availability checking system",
            "Designed responsive UI for seamless navigation across devices",
            "Integrated MongoDB database for secure reservation storage",
            "Created admin panel for train and route management"
        ],
        technologies: ["HTML5", "CSS3", "JavaScript", "Python", "MongoDB"]
    },
    project2: {
        title: "Blog Commenting System",
        duration: "May 2024 - June 2024",
        description: "An interactive Blog Commenting System that enhances user engagement through a dynamic commenting platform built with modern web technologies.",
        points: [
            "Built using HTML, CSS, and JavaScript for frontend",
            "Implemented dynamic comment addition and deletion features",
            "Designed clean and responsive interface for better UX",
            "Added real-time DOM manipulation for instant updates",
            "Integrated form validation for comment quality control"
        ],
        technologies: ["HTML5", "CSS3", "JavaScript", "DOM API"]
    },
    project3: {
        title: "To-Do List Application",
        duration: "January 2024 - February 2024",
        description: "A modern and responsive To-Do List application designed to help users efficiently manage their daily tasks with an intuitive interface.",
        points: [
            "Developed using HTML and CSS with modern design principles",
            "Enabled users to add, view, and remove tasks easily",
            "Designed intuitive layout with contemporary styling",
            "Implemented responsive design for all device sizes",
            "Added smooth animations and hover effects"
        ],
        technologies: ["HTML5", "CSS3", "Flexbox", "Grid"]
    },
     project4: {
        title: "Car Price Predictor (Machine Learning)",
        duration: "Machine Learning Project - Old Version",
        description: "A comprehensive machine learning project that predicts used car prices based on multiple features like brand, manufacturing year, mileage, fuel type, transmission, and more. Built using Python and various ML algorithms including Linear Regression, Random Forest, and Gradient Boosting to achieve accurate price predictions.",
        points: [
            "Developed ML model using Python, Scikit-learn, and Pandas for data preprocessing",
            "Implemented multiple regression algorithms (Linear, Random Forest, Gradient Boosting)",
            "Achieved high accuracy using feature engineering and hyperparameter tuning",
            "Created Flask web application for real-time car price predictions",
            "Processed and cleaned large dataset with 10,000+ car records from various sources"
        ],
        technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Flask", "Machine Learning", "Random Forest", "Linear Regression"],
        
        features: [
            "Predicts car prices based on brand, year, mileage, fuel type, and other parameters",
            "User-friendly web interface built with Flask framework",
            "Data visualization for feature importance and model performance",
            "Model accuracy metrics including R² score, MSE, and MAE",
            "Handles categorical and numerical features efficiently"
        ]
    }
};


function openProjectModal(projectId) {
    const project = projectData[projectId];
    const modalContent = document.getElementById('modalContent');
    
    modalContent.innerHTML = `
        <h3>${project.title}</h3>
        <p style="color: #999; margin-bottom: 5px;"><i class="fas fa-calendar"></i> ${project.duration}</p>
        <hr style="border-color: rgba(102, 126, 234, 0.2); margin: 20px 0;">
        
        <h5>Description</h5>
        <p>${project.description}</p>
        
        <h5>Key Highlights</h5>
        <ul>
            ${project.points.map(point => `<li>${point}</li>`).join('')}
        </ul>
        
        <h5>Technologies Used</h5>
        <div style="margin-top: 15px;">
            ${project.technologies.map(tech => `<span style="background: rgba(102, 126, 234, 0.2); padding: 6px 14px; border-radius: 4px; margin: 5px; display: inline-block; font-size: 0.9rem; color: #667eea;">${tech}</span>`).join('')}
        </div>
    `;
    
    document.getElementById('projectModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    document.getElementById('projectModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeProjectModal();
});

// Formspree Contact Form Handling
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const submitButton = contactForm.querySelector('.btn-submit');
        
        // Disable button and show loading
        submitButton.disabled = true;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                // Show success message
                if (successMessage) {
                    successMessage.style.display = 'block';
                    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
                
                // Reset form
                contactForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    if (successMessage) {
                        successMessage.style.display = 'none';
                    }
                }, 5000);
                
                // Reset button
                submitButton.disabled = false;
                submitButton.innerHTML = 'Send Message';
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Sorry! There was a problem sending your message. Please email directly to dineshsathish2005@gmail.com');
            submitButton.disabled = false;
            submitButton.innerHTML = 'Send Message';
        }
    });
}
