const typingText = [
    "AI Engineer",
    "Machine Learning Engineer",
    "Data Scientist",
    "NLP Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

    if (count === typingText.length) {
        count = 0;
    }

    currentText = typingText[count];

    letter = currentText.slice(0, ++index);

    document.querySelector('.typing').textContent = letter;

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 1500);
    } else {
        setTimeout(type, 100);
    }
})();

window.addEventListener('scroll', reveal);

function reveal() {
    const reveals = document.querySelectorAll('.reveal');

    for(let i = 0; i < reveals.length; i++) {

        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
}

reveal();

particlesJS("particles-js", {
    particles: {
        number: {
            value: 80
        },

        color: {
            value: "#00f7ff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 3
        },

        move: {
            enable: true,
            speed: 2
        },

        line_linked: {
            enable: true,
            color: "#00f7ff",
            opacity: 0.2
        }
    }
}
)

const projectCards = document.querySelectorAll('.project-card');

const nextBtn = document.querySelector('.next');

const prevBtn = document.querySelector('.prev');

let currentProject = 0;

function showProject(index) {

    projectCards.forEach(card => {
        card.classList.remove('active');
    });

    projectCards[index].classList.add('active');
}

nextBtn.addEventListener('click', () => {

    currentProject++;

    if(currentProject >= projectCards.length) {
        currentProject = 0;
    }

    showProject(currentProject);
});

prevBtn.addEventListener('click', () => {

    currentProject--;

    if(currentProject < 0) {
        currentProject = projectCards.length - 1;
    }

    showProject(currentProject);
});

setInterval(() => {

    currentProject++;

    if(currentProject >= projectCards.length) {
        currentProject = 0;
    }

    showProject(currentProject);

}, 5000);
;

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", revealSections);

function revealSections() {

    reveals.forEach(section => {

        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            section.classList.add("active");
        }

    });

}

revealSections();

const animatedCards = document.querySelectorAll(
    ".project-card, .skill-card, .mini-card, .stat-box"
);


const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");
            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

const hiddenElements = document.querySelectorAll(
    ".reveal, .project-card, .skill-card, .mini-card, .stat-box, .contact-card"
);

hiddenElements.forEach((el) => observer.observe(el));


// hamburger 

document.addEventListener("DOMContentLoaded", function () {

    const menuIcon = document.querySelector(".menu-icon");
    const navLinks = document.querySelector(".nav-links");

    menuIcon.addEventListener("click", function () {
        navLinks.classList.toggle("active");
    });

});


