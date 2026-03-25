// Funny meme text overlays for the camera
export const memeTexts = [
    "Task failed successfully 💀",
    "Expectation: 😎 Reality: 🤡",
    "My last brain cell working overtime",
    "POV: you opened front camera by mistake",
    "This was NOT in the syllabus",
    "Me: I'll sleep early today\nAlso me at 3AM: 👁️👄👁️",
    "Who approved this bro???",
    "I was normal 2 mins ago… then this happened",
    "BRUH 💀",
    "It's giving... CHAOS",
    "Main character energy FAILED",
    "Plot twist",
    "NO THOUGHTS. HEAD EMPTY.",
    "CAUGHT IN 4K 📷",
    "Skill issue",
    "This is fine 🔥",
    "Certified cooked",
    "Unhinged moment",
    "SEND HELP IMMEDIATELY",
    "Dude what is this",
    "Im so confused rn",
    "This is a vibe check FAILED",
    "Ok but why tho",
    "Broke: respect\nWoke: this",
    "I'm not okay",
    "Help this is NOT it",
    "Crimes against humanity",
];

export const getRandomMemeText = () => {
    return memeTexts[Math.floor(Math.random() * memeTexts.length)];
};