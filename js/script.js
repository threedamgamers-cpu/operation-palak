// =============================================
// OPERATION PALAK
// J.A.R.V.I.S. BIRTHDAY EXPERIENCE
// =============================================


// =============================================
// HTML ELEMENTS
// =============================================

const startButton = document.getElementById("startButton");
const birthdayMusic = document.getElementById("birthdayMusic");

const welcomeScreen = document.getElementById("welcomeScreen");
const memoryGallery = document.getElementById("memoryGallery");

const memorySlideshow = document.getElementById("memorySlideshow");
const featuredPhoto = document.getElementById("featuredPhoto");
const slideCaption = document.getElementById("slideCaption");
const slideCounter = document.getElementById("slideCounter");

const prevSlideButton = document.getElementById("prevSlideButton");
const nextSlideButton = document.getElementById("nextSlideButton");
const skipSlideshowButton = document.getElementById("skipSlideshowButton");

const fullPhotoGallery = document.getElementById("fullPhotoGallery");


// =============================================
// AUDIO SETTINGS
// =============================================

const MUSIC_VOLUME = 0.50;
const DUCKED_MUSIC_VOLUME = 0.15;
const JARVIS_VOLUME = 0.80;

let experienceStarted = false;
let currentSlide = 0;
let slideshowTimer = null;
let slideshowFinished = false;


// =============================================
// PHOTO DATABASE
// =============================================

const memories = [
    "memory1.jpeg",
    "memory2.jpeg",
    "memory3.jpeg",
    "memory4.jpeg",
    ...Array.from({ length: 21 }, (_, i) => `memory${i + 6}.jpeg`)
];

const photoCaptions = [
    "Every picture holds a little piece of happiness. â¤ï¸",
    "You make everything special. ðŸ’—",
    "My favourite kind of happiness. ðŸŒ¸",
    "Another moment to treasure. ðŸ’•",
    "Every picture tells our story. âœ¨",
    "And many more memories to come. â¤ï¸",
    "A little moment, a big smile. ðŸ’—",
    "Happiness looks good on you. ðŸŒ·",
    "One for the memory books. â¤ï¸",
    "Moments worth keeping. âœ¨",
    "A smile to remember. ðŸ’•",
    "Our memories, our story. ðŸŒ¸",
    "Little things, lovely memories. â¤ï¸",
    "A moment frozen in time. ðŸ’—",
    "Forever a favourite. âœ¨",
    "Some memories never fade. ðŸŒ·",
    "A little happiness captured. â¤ï¸",
    "Beautiful memories, always. ðŸ’•",
    "Another reason to smile. ðŸ’—",
    "Saved in my favourite memories. âœ¨",
    "Moments that mean so much. ðŸŒ¸",
    "A memory to revisit. â¤ï¸",
    "More than just a photograph. ðŸ’—",
    "One more beautiful memory. ðŸ’•",
    "To many more memories together. â¤ï¸"
];

const SLIDE_DURATION = 5000;


// =============================================
// MUSIC VOLUME CONTROL
// =============================================

function changeMusicVolume(targetVolume, duration = 500) {

    if (!birthdayMusic) return;

    const startingVolume = birthdayMusic.volume;
    const difference = targetVolume - startingVolume;

    const steps = 20;
    const intervalTime = duration / steps;

    let currentStep = 0;

    const fadeInterval = setInterval(() => {

        currentStep++;

        birthdayMusic.volume =
            startingVolume + (difference * currentStep / steps);

        if (currentStep >= steps) {

            clearInterval(fadeInterval);
            birthdayMusic.volume = targetVolume;

        }

    }, intervalTime);
}


// =============================================
// J.A.R.V.I.S. VOICE SYSTEM
// =============================================

function jarvisSpeak(message, callback) {

    if (!("speechSynthesis" in window)) {

        console.log("Speech synthesis is not supported.");

        if (callback) callback();

        return;

    }

    window.speechSynthesis.cancel();

    changeMusicVolume(DUCKED_MUSIC_VOLUME, 400);

    const speech = new SpeechSynthesisUtterance(message);

    speech.lang = "en-IN";
    speech.rate = 0.88;
    speech.pitch = 0.85;
    speech.volume = JARVIS_VOLUME;

    const voices = window.speechSynthesis.getVoices();

    const indianVoice = voices.find(voice =>
        voice.lang.toLowerCase().includes("en-in")
    );

    if (indianVoice) {
        speech.voice = indianVoice;
    }

    let callbackExecuted = false;

    function finishSpeech() {

        if (callbackExecuted) return;

        callbackExecuted = true;

        changeMusicVolume(MUSIC_VOLUME, 700);

        if (callback) callback();

    }

    speech.onend = finishSpeech;

    speech.onerror = () => {

        console.log("JARVIS voice playback encountered an issue.");

        finishSpeech();

    };

    window.speechSynthesis.speak(speech);

}


// =============================================
// SHOW MEMORY GALLERY
// =============================================

function showMemoryGallery() {

    welcomeScreen.style.display = "none";

    memoryGallery.hidden = false;

    memoryGallery.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    console.log("J.A.R.V.I.S. Memory Gallery Activated.");

    jarvisSpeak(
        "Welcome to our little world, Palak. " +
        "Boss Ritesh has saved some beautiful memories here. " +
        "Every picture has a story, and every moment is special. " +
        "Let's take a little journey through these memories. " +
        "Enjoy!"
    , () => {

        startSlideshow();

    });

}


// =============================================
// DISPLAY CURRENT SLIDE
// =============================================

function displaySlide() {

    if (!featuredPhoto) return;

    const photo = memories[currentSlide];

    featuredPhoto.style.opacity = "0";

    setTimeout(() => {

        featuredPhoto.src = `assets/photos/${photo}`;

        featuredPhoto.alt = `Memory ${currentSlide + 1}`;

        slideCaption.textContent = photoCaptions[currentSlide];

        slideCounter.textContent =
            `${currentSlide + 1} / ${memories.length}`;

        featuredPhoto.style.opacity = "1";

    }, 250);

    console.log(`Memory ${currentSlide + 1}: ${photo}`);

}


// =============================================
// SLIDESHOW TIMER
// =============================================

function resetSlideshowTimer() {

    clearInterval(slideshowTimer);

    if (slideshowFinished) return;

    slideshowTimer = setInterval(() => {

        nextSlide();

    }, SLIDE_DURATION);

}


// =============================================
// START SLIDESHOW
// =============================================

function startSlideshow() {

    currentSlide = 0;

    slideshowFinished = false;

    memorySlideshow.hidden = false;

    fullPhotoGallery.hidden = true;

    displaySlide();

    resetSlideshowTimer();

    console.log("CINEMATIC MEMORY SLIDESHOW: ONLINE");

}


// =============================================
// NEXT PHOTO
// =============================================

function nextSlide() {

    if (slideshowFinished) return;

    if (currentSlide < memories.length - 1) {

        currentSlide++;

        displaySlide();

        resetSlideshowTimer();

    } else {

        finishSlideshow();

    }

}


// =============================================
// PREVIOUS PHOTO
// =============================================

function previousSlide() {

    if (slideshowFinished) return;

    if (currentSlide > 0) {

        currentSlide--;

        displaySlide();

        resetSlideshowTimer();

    } else {

        resetSlideshowTimer();

    }

}


// =============================================
// FINISH SLIDESHOW
// =============================================

function finishSlideshow() {

    if (slideshowFinished) return;

    slideshowFinished = true;

    clearInterval(slideshowTimer);

    memorySlideshow.hidden = true;

    fullPhotoGallery.hidden = false;

    fullPhotoGallery.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

    console.log("ALL 25 MEMORIES DISPLAYED.");

    jarvisSpeak(

        "Memory playback complete, Palak. " +

        "But why stop at just a few memories? " +

        "Boss Ritesh has prepared the complete collection for you. " +

        "Go ahead and explore all twenty-five photographs. " +

        "And remember, the best memories are still waiting to be made!"

    );

}


// =============================================
// SLIDESHOW BUTTONS
// =============================================

if (nextSlideButton) {

    nextSlideButton.addEventListener("click", nextSlide);

}

if (prevSlideButton) {

    prevSlideButton.addEventListener("click", previousSlide);

}

if (skipSlideshowButton) {

    skipSlideshowButton.addEventListener("click", finishSlideshow);

}


// =============================================
// START BIRTHDAY EXPERIENCE
// =============================================

startButton.addEventListener("click", async () => {

    if (experienceStarted) return;

    experienceStarted = true;

    startButton.disabled = true;

    startButton.textContent = "INITIALIZING...";


    // START BACKGROUND MUSIC

    birthdayMusic.volume = MUSIC_VOLUME;

    try {

        await birthdayMusic.play();

        console.log("Dhun background music: ONLINE");

    } catch (error) {

        console.log("Music could not start:", error);

    }


    startButton.textContent = "SYSTEM ACTIVATED";


    // BIRTHDAY GREETING

    const greeting = [

        "Good evening, Palak.",

        "J.A.R.V.I.S. at your service.",

        "Scanning today's events.",

        "Special occasion detected.",

        "Today is the birthday of someone very special to my Boss, Ritesh.",

        "On behalf of Ritesh Boss and the entire J.A.R.V.I.S. system...",

        "Happy Birthday, Bhabhi!",

        "Palak, aap hamesha khush rahiye.",

        "Aapki life mein dher saari happiness aaye, aur aapke saare dreams poore hon.",

        "May your life always be filled with love, laughter and beautiful memories.",

        "And one last thing, Bhabhi.",

        "Ritesh Boss ne aapke liye kuch special arrange kiya hai.",

        "I suggest you explore the surprises.",

        "Birthday Celebration Mode: Activated!"

    ];


    const fullGreeting = greeting.join(" ");


    jarvisSpeak(fullGreeting, () => {

        startButton.textContent = "BIRTHDAY MODE ACTIVATED";

        showMemoryGallery();

    });

});


// =============================================
// LOAD AVAILABLE BROWSER VOICES
// =============================================

if ("speechSynthesis" in window) {

    window.speechSynthesis.onvoiceschanged = () => {

        window.speechSynthesis.getVoices();

    };

}


// =============================================
// SYSTEM INITIALIZATION
// =============================================

console.log("--------------------------------");

console.log("J.A.R.V.I.S. BIRTHDAY SYSTEM");

console.log("SYSTEM STATUS: ONLINE");

console.log("WEBSITE MUSIC: DHUN - SAIYAARA");

console.log("MUSIC VOLUME: 50%");

console.log("JARVIS VOICE VOLUME: 80%");

console.log("AUDIO DUCKING: ACTIVE");

console.log("MEMORY DATABASE: 25 PHOTOS");

console.log("CINEMATIC SLIDESHOW: READY");

console.log("--------------------------------");
// =============================================
// OPERATION_PALAK_ACT4_INSTALLED
// ACT 4 â€” THE SECRET SURPRISE + ACT 5 VIDEO
// =============================================
const secretSurprise = document.getElementById('secretSurprise');
const videoFinale = document.getElementById('videoFinale');
const secretContinueButton = document.getElementById('secretContinueButton');

const unlockSecretButton = document.createElement('button');
unlockSecretButton.id = 'unlockSecretButton';
unlockSecretButton.className = 'secret-continue';
unlockSecretButton.type = 'button';
unlockSecretButton.textContent = 'â¤  UNLOCK SECRET SURPRISE  â¤';
unlockSecretButton.style.display = 'block';
unlockSecretButton.style.margin = '35px auto';

if (fullPhotoGallery) {
    fullPhotoGallery.appendChild(unlockSecretButton);
}

unlockSecretButton.addEventListener('click', () => {
    secretSurprise.hidden = false;
    secretSurprise.scrollIntoView({ behavior: 'smooth', block: 'start' });

    jarvisSpeak(
        'Attention, Palak. A classified message has been discovered. ' +
        'This transmission has been personally authorized by Boss Ritesh. ' +
        'Warning: excessive sweetness detected. Proceed with a smile.'
    );
});

if (secretContinueButton) {
    secretContinueButton.addEventListener('click', () => {
        videoFinale.hidden = false;
        videoFinale.scrollIntoView({ behavior: 'smooth', block: 'start' });

        jarvisSpeak(
            'Secret message delivered successfully. ' +
            'Palak, your next surprise is ready. ' +
            'Enjoy this special moment, from Ritesh with love.'
        );
    });
}




// OPERATION_PALAK_AUDIO_TRANSITION
(() => {
    const websiteMusic = document.getElementById('birthdayMusic');
    const finaleMusic = document.getElementById('finaleMusic');
    const finaleVideo = document.getElementById('finaleVideo');

    if (finaleMusic === null || finaleVideo === null) return;

    finaleVideo.muted = true;

    finaleVideo.addEventListener('play', () => {
        finaleVideo.muted = true;
        if (websiteMusic !== null) websiteMusic.pause();
        finaleMusic.volume = 0.50;
        finaleMusic.play().catch(error => {
            console.warn('Finale music could not start:', error);
        });
    });

    finaleVideo.addEventListener('volumechange', () => {
        if (finaleVideo.muted === false) finaleVideo.muted = true;
    });

    finaleVideo.addEventListener('pause', () => {
        finaleMusic.pause();
    });

    finaleVideo.addEventListener('ended', () => {
        finaleMusic.pause();
        finaleMusic.currentTime = 0;
    });
})();

// ACT 6 - REVEAL FINAL TRANSMISSION WHEN VIDEO ENDS
(() => {
    const video = document.getElementById('finaleVideo');
    const finalScreen = document.getElementById('lastTransmission');

    if (!video || !finalScreen) return;

    video.addEventListener('ended', () => {
        finalScreen.hidden = false;
        finalScreen.scrollIntoView({ behavior: 'smooth', block: 'start' });

        if (typeof jarvisSpeak === 'function') {
            jarvisSpeak(
                'Mission accomplished, Bhabhi. I hope this little surprise brought a beautiful smile to your face. Boss Ritesh has one final message for you. Happy birthday once again, Palak. Keep smiling, keep shining, and never stop being the wonderful person you are. Lots of love.'
            );
        }
    });
})();