// Selecting all the buttons for navigation
const aboutBtn = document.getElementById('aboutBtn');
const skillsBtn = document.getElementById('skillsBtn');
const educationBtn = document.getElementById('educationBtn');
const projectsBtn = document.getElementById('projectsBtn');
const experienceBtn = document.getElementById('experienceBtn');
const certificationsBtn = document.getElementById('certificationsBtn');
const servicesBtn = document.getElementById('servicesBtn');
const contactBtn = document.getElementById('contactBtn');

// Selecting all sections
const sections = document.querySelectorAll('.content-section');

// Function to hide all sections
function hideSections() {
    sections.forEach(section => {
        section.classList.remove('active');
    });
}

// Adding event listeners to each button
aboutBtn.addEventListener('click', () => {
    hideSections();
    document.getElementById('about').classList.add('active');
});

skillsBtn.addEventListener('click', () => {
    hideSections();
    document.getElementById('skills').classList.add('active');
});

educationBtn.addEventListener('click', () => {
    hideSections();
    document.getElementById('education').classList.add('active');
});

projectsBtn.addEventListener('click', () => {
    hideSections();
    document.getElementById('projects').classList.add('active');
});

experienceBtn.addEventListener('click', () => {
    hideSections();
    document.getElementById('experience').classList.add('active');
});

certificationsBtn.addEventListener('click', () => {
    hideSections();
    document.getElementById('certifications').classList.add('active');
});

servicesBtn.addEventListener('click', () => {
    hideSections();
    document.getElementById('services').classList.add('active');
});

contactBtn.addEventListener('click', () => {
    hideSections();
    document.getElementById('contact').classList.add('active');
});
