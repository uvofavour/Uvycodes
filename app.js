// Preloader //

function hidePreloader() {
    document.querySelector(".preloader")?.classList.add("hide-preloader");
}

window.addEventListener("load", function() {
    setTimeout(hidePreloader, 3000);
});



const Video1 = document.getElementById('projectVideo1');
const Video2 = document.getElementById('projectVideo2');
const Video3 = document.getElementById('projectVideo3');
const hoverSign = document.querySelector(".hover-sign");

// sidebar elements //
const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const close = document.querySelector('.close-icon')

const videolist = [Video1, Video2, Video3];

videolist.forEach(function(video){
    video.addEventListener('mouseover', function(){
        video.play();
        hoverSign.classList.add("active")
    })
    video.addEventListener('mouseout', function(){
        video.pause();
        hoverSign.classList.remove("active")
    })
})


//sidebar elements //
menu.addEventListener("click", function(){
    sideBar.classList.remove("close-sidebar")
    sideBar.classList.add("open-sidebar") 
})

close.addEventListener("click", function(){
    sideBar.classList.remove("open-sidebar")
    sideBar.classList.add("close-sidebar")
})


document.addEventListener("click", function(event){
    if(
        sideBar.classList.contains("open-sidebar") &&
        !sideBar.contains(event.target) &&
        !menu.contains(event.target)
    ){
        sideBar.classList.remove("open-sidebar");
        sideBar.classList.add("close-sidebar");
    }
})


// Contact Form

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    submitButton.disabled = true;
    formStatus.textContent = "Sending your message...";

    const details = Object.fromEntries(new FormData(contactForm));

    try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(details)
        });

        if (!response.ok) {
            throw new Error("The message could not be sent.");
        }

        formStatus.textContent = "Your message was sent!";
        contactForm.reset();

    } catch (error) {
        formStatus.textContent = "Couldn't send your message. Please try again.";
        console.error(error);

    } finally {
        submitButton.disabled = false;
    }
});



