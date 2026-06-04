// The romantic message you want to write to her
const birthdayMessage = "To the most amazing woman in the world, \n\nHappy Birthday, Bebii! \n\nI Wrote this message for you because you deserve to know how much you mean to me.I want to say how thankful I am na dumating ka sa buhay ko. Looking back at these past nine months we've shared, honestly, every single day with you feels like a blessing. Thank you for always being my peace, sa walang sawang pag-intindi at pagmamahal mo sa akin, and for simply being the amazing person that you are. napasaya moko ng sobra kung alam mo lang. \n\nI also want to take this time to say sorry sa lahat ng maling nagawa ko sayo at sa mga pagkukulang ko sayo bilang boyfriend mo. I know I’m far from being a perfect boyfriend for you, at may mga panahon na nagkukulang ako or I don't express my love for you the way you wanted to be loved. I'm really sorry for the moments I make things hard for you. But please know that my love for you will never change, and I am always trying my best to be the partner you truly deserve. I promise to keep working on myself for us, because you are worth every single effort. \n\nsa tuwing iniisip kita, wala akong ibang maramdaman kundi saya at kung gano kita kamahal,at minsan may kasama din na takot na baka isang araw mapagod ka nalng bigla sakin dahil sa dami ng pagkukulang di ko kayang mabigay sayo. pero Kahit na ganon, iniisip ko nalang na kaya ko to,kakayanin ko para sayo,para satin. mahal na mahal kita, sobrang mahal. I admire your kindness, your patience, and the way you care for me. wish ko lang is for you to be genuinely happy and successful in everything you do. Whatever dreams or goals you want to chase, nandito lang ako palagi right behind you, cheering you on and supporting you all the way. We still have so many memories to create and so many pages of our story to write together. \n\nEnjoy your special day today, my love. Let's celebrate your birthday with full of happiness and memories. You deserve all the happiness and love the world has to offer. I love you so much, Michelle. Happy Happy Birthday to you!!!! \n\nEnjoy Your Special Day Bebi!! \n\nILOVEYOUSOMUCH😘😘😘";


const typewriterElement = document.getElementById('typewriter-text');
let i = 0;
let typingSpeed = 50; // Speed of the typing effect in milliseconds

// --- NEW MUSIC CODE ---
// Replace 'song.mp3' with the exact name of your audio file
const bgMusic = new Audio('jpegmini_optimized/HAPPY BIRTHDAY TO YOU  PIANO INSTRUMENTAL  BEST HAPPY BITHDAY MUSIC 2021.mp3');
bgMusic.loop = true; // This makes the song loop continuously
bgMusic.volume = 0.5; // Sets volume to 50% so it isn't too loud while she reads
// ----------------------

function openGift() {
    // --- NEW MUSIC CODE ---
    // Play the music the moment she clicks the gift!
    bgMusic.play();
    // ----------------------

    // Hide the gift screen
    const giftScreen = document.getElementById('gift-screen');
    giftScreen.style.opacity = '0';
    
    setTimeout(() => {
        giftScreen.style.display = 'none';
        
        // Show the main content
        const mainContent = document.getElementById('main-content');
        mainContent.classList.remove('hidden');
        
        // Start the typewriter effect
        setTimeout(typeWriter, 500); 
    }, 1000); 
}

function typeWriter() {
    if (i < birthdayMessage.length) {
        // Handle line breaks correctly in HTML
        if (birthdayMessage.charAt(i) === '\n') {
            typewriterElement.innerHTML += '<br>';
        } else {
            typewriterElement.innerHTML += birthdayMessage.charAt(i);
        }
        i++;
        setTimeout(typeWriter, typingSpeed);
    }
}