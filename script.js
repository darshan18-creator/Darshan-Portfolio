/* =========================================================
   DARSHAN OKATE PORTFOLIO JS
========================================================= */


/* =========================================================
   PRELOADER
========================================================= */

window.addEventListener("load", () => {

    const preloader =
        document.getElementById("preloader");

    setTimeout(() => {

        preloader.classList.add("hide");

    }, 800);

});


/* =========================================================
   MOBILE MENU
========================================================= */

const menuBtn =
    document.getElementById("menuBtn");

const navMenu =
    document.getElementById("navMenu");

const navLinks =
    document.querySelectorAll(".nav-link");


menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("show");

    const icon =
        menuBtn.querySelector("i");


    if (navMenu.classList.contains("show")) {

        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    }

});


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

        const icon =
            menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    });

});


/* =========================================================
   TYPING EFFECT
========================================================= */

const typing =
    document.getElementById("typing");


const words = [

    "Web Developer",

    "Frontend Developer",

    "Computer Science Graduate",

    "Creative Problem Solver"

];


let wordIndex = 0;

let charIndex = 0;

let deleting = false;


function typeWriter() {

    const word =
        words[wordIndex];


    if (!deleting) {

        typing.textContent =
            word.substring(
                0,
                charIndex + 1
            );

        charIndex++;


        if (charIndex === word.length) {

            deleting = true;

            setTimeout(
                typeWriter,
                1700
            );

            return;
        }


    } else {

        typing.textContent =
            word.substring(
                0,
                charIndex - 1
            );

        charIndex--;


        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (
                wordIndex >= words.length
            ) {

                wordIndex = 0;

            }

        }

    }


    setTimeout(
        typeWriter,
        deleting ? 45 : 90
    );

}


typeWriter();


/* =========================================================
   SCROLL REVEAL
========================================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "show"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   SKILL BAR ANIMATION
========================================================= */

const skillCards =
    document.querySelectorAll(
        ".skill-card"
    );


const skillObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "show"
                    );

                    skillObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.3
        }

    );


skillCards.forEach(card => {

    skillObserver.observe(card);

});


/* =========================================================
   ACTIVE NAVBAR
========================================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


function updateActiveNav() {

    let current = "";


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 180;


        if (
            window.scrollY >= sectionTop
        ) {

            current =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove(
            "active"
        );


        if (
            link.getAttribute("href")
            === "#" + current
        ) {

            link.classList.add(
                "active"
            );

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);


/* =========================================================
   BACK TO TOP
========================================================= */

const backTop =
    document.getElementById(
        "backTop"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 500
        ) {

            backTop.classList.add(
                "show"
            );

        } else {

            backTop.classList.remove(
                "show"
            );

        }

    }
);


backTop.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


/* =========================================================
   CURSOR GLOW
========================================================= */

const cursorGlow =
    document.querySelector(
        ".cursor-glow"
    );


document.addEventListener(
    "mousemove",
    event => {

        cursorGlow.style.left =
            event.clientX + "px";

        cursorGlow.style.top =
            event.clientY + "px";

    }
);


/* =========================================================
   CONTACT FORM VALIDATION
========================================================= */

const form =
    document.getElementById(
        "contactForm"
    );


const status =
    document.getElementById(
        "formStatus"
    );


function showError(
    input,
    message
) {

    const group =
        input.parentElement;

    const small =
        group.querySelector(
            "small"
        );

    small.textContent =
        message;

    input.style.borderColor =
        "#ff4d6d";

}


function clearError(input) {

    const group =
        input.parentElement;

    const small =
        group.querySelector(
            "small"
        );

    small.textContent = "";

    input.style.borderColor =
        "";

}


function validEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


form.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            );

        const email =
            document.getElementById(
                "email"
            );

        const subject =
            document.getElementById(
                "subject"
            );

        const message =
            document.getElementById(
                "message"
            );


        let valid = true;


        /* NAME */

        if (
            name.value.trim() === ""
        ) {

            showError(
                name,
                "Please enter your name."
            );

            valid = false;

        } else {

            clearError(name);

        }


        /* EMAIL */

        if (
            email.value.trim() === ""
        ) {

            showError(
                email,
                "Please enter your email."
            );

            valid = false;

        } else if (
            !validEmail(
                email.value.trim()
            )
        ) {

            showError(
                email,
                "Please enter a valid email."
            );

            valid = false;

        } else {

            clearError(email);

        }


        /* SUBJECT */

        if (
            subject.value.trim() === ""
        ) {

            showError(
                subject,
                "Please enter subject."
            );

            valid = false;

        } else {

            clearError(subject);

        }


        /* MESSAGE */

        if (
            message.value.trim() === ""
        ) {

            showError(
                message,
                "Please enter your message."
            );

            valid = false;

        } else if (
            message.value.trim().length < 10
        ) {

            showError(
                message,
                "Message must contain at least 10 characters."
            );

            valid = false;

        } else {

            clearError(message);

        }


        /* SUCCESS */

        if (valid) {

            status.textContent =
                "✓ Message validated successfully.";

            status.style.color =
                "#00e676";

            form.reset();

        } else {

            status.textContent =
                "Please correct the errors.";

            status.style.color =
                "#ff4d6d";

        }

    }
);


/* =========================================================
   HEADER EFFECT
========================================================= */

const header =
    document.querySelector(
        ".header"
    );


window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 30
        ) {

            header.style.background =
                "rgba(3,7,18,0.94)";

        } else {

            header.style.background =
                "rgba(3,7,18,0.72)";

        }

    }
);


/* =========================================================
   PROJECT HOVER TILT
========================================================= */

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


projectCards.forEach(card => {

    card.addEventListener(
        "mousemove",
        event => {

            if (
                window.innerWidth < 800
            ) return;


            const rect =
                card.getBoundingClientRect();


            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;


            const centerX =
                rect.width / 2;

            const centerY =
                rect.height / 2;


            const rotateX =
                (y - centerY) / 30;

            const rotateY =
                (centerX - x) / 30;


            card.style.transform =
                `perspective(1000px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-8px)`;

        }
    );


    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "";

        }
    );

});


/* =========================================================
   BUTTON RIPPLE EFFECT
========================================================= */

const buttons =
    document.querySelectorAll(
        ".btn"
    );


buttons.forEach(button => {

    button.addEventListener(
        "click",
        function(event) {

            const ripple =
                document.createElement(
                    "span"
                );


            ripple.classList.add(
                "ripple"
            );


            const rect =
                button.getBoundingClientRect();


            ripple.style.left =
                event.clientX -
                rect.left + "px";


            ripple.style.top =
                event.clientY -
                rect.top + "px";


            this.appendChild(ripple);


            setTimeout(
                () => ripple.remove(),
                600
            );

        }
    );

});


/* =========================================================
   CONSOLE MESSAGE
========================================================= */

console.log(
`
%c Darshan Okate
%c Web Developer Portfolio

Thanks for checking out the code!
`,
"color:#00aaff;font-size:22px;font-weight:bold;",
"color:#64748b;font-size:12px;"
);