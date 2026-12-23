
const music = document.getElementById("music");
const messageButton = document.getElementById("messageButton");
const loveLetter = document.getElementById("loveLetter");

music.volume = 0.4;

// Try playing music when the website loads.
// Some browsers block autoplay with sound.

music.play().catch(() => {
    console.log("Music will start after his first interaction.");
});

// Reveal the love letter

messageButton.addEventListener("click", async () => {

    // Start music if browser blocked autoplay
    if (music.paused) {
        try {
            await music.play();
        } catch (error) {
            console.log("Unable to play music.");
        }
    }

    // Show the message
    loveLetter.classList.remove("hidden");

    messageButton.textContent = "A letter from my heart ♡";

    messageButton.disabled = true;

    // Scroll to the letter
    setTimeout(() => {
        loveLetter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }, 150);

});
