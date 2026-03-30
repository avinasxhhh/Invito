//////////////////////// CountDown \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

// Function to calculate the remaining time and update the countdown
function updateCountdown() {
    // Set the countdown date (replace with your desired date)
    var countdownDate = new Date("december 8, 2023 00:00:00").getTime();

    // Update the countdown every second
    var countdownTimer = setInterval(function () {
        // Get the current date and time
        var now = new Date().getTime();

        // Calculate the remaining time
        var distance = countdownDate - now;

        // If the countdown is over, display a message
        if (distance <= 0) {
            clearInterval(countdownTimer);
            document.getElementById("countdown").innerHTML = "Countdown Expired";
            return;
        }

        // Calculate days, hours, minutes, and seconds
        var days = Math.floor(distance / (1000 * 60 * 60 * 24));
        var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        var seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Add leading zeros if the numbers are less than or equal to 10
        days = formatTime(days);
        hours = formatTime(hours);
        minutes = formatTime(minutes);
        seconds = formatTime(seconds);

        // Update the countdown elements with the new values
        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;
    }, 1000);
}

// Function to add leading zeros to numbers less than 10
function formatTime(time) {
    return (time < 10 ? "0" : "") + time;
}

// Call the updateCountdown function to start the countdown
updateCountdown();

//////////////////////// CountDown End \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\


//////////////////////// scroll effects  \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\

var scrollAnimElements = document.querySelectorAll("[data-animate-on-scroll]");
var observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting || entry.intersectionRatio > 0) {
        const targetElement = entry.target;
        targetElement.classList.add("animate");
        observer.unobserve(targetElement);
      }
    }
  },
  {
    threshold: 0.15,
  }
);

for (let i = 0; i < scrollAnimElements.length; i++) {
  observer.observe(scrollAnimElements[i]);
}

//////////////////////// scroll effects End \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\



//////////////////////// navbar \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navlinks');

menu.onclick = () => {

    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');

}

window.onscroll = () => {

    menu.classList.remove('fa-times');
    navbar.classList.remove('active');

    if (window.scrollY > 60) {
        document.querySelector('#scroll-top').classList.add('active');
    } else {
        document.querySelector('#scroll-top').classList.remove('active');
    }

}


function loader() {
    document.querySelector('.loader-container').classList.add('fade-out');

}

function fadeOut() {
    setInterval(loader, 1000);
}

window.onload = fadeOut();
//////////////////////// navbar End \\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\