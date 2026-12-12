// Shots played inside the hero frame. Times are in reel-seconds (0–60).
// Add `video: "/media/your-clip.mp4"` to any shot to play footage instead of the still.
export type Shot = { from: number; to: number; tone: string; img: string; video?: string; words: string[] };

export const heroScript: Shot[] = [
  { from: 0, to: 15, tone: "#3a4658", img: "/media/phone.jpg", words: "Most reels lose people in three seconds.".split(" ") },
  { from: 15, to: 30, tone: "#5b4636", img: "/media/write.jpg", words: "So we write the first line before anything else.".split(" ") },
  { from: 30, to: 45, tone: "#2f4a3f", img: "/media/edit.jpg", words: "Then we cut whatever doesn't earn its place.".split(" ") },
  { from: 45, to: 60, tone: "#4a3550", img: "/media/clock.jpg", words: "Sixty seconds. Nothing wasted.".split(" ") },
];

export const beats = [
  {
    label: "Hook", from: 0, to: 3, example: "This costs less than your coffee.",
    text: "The first three seconds decide whether anyone sees the rest. We open on movement, a face or a line that raises a question.",
    moves: ["Open mid-action, never on a logo", "Text on screen from the first frame", "Ask a question the viewer needs answered"],
    avoid: "Opening with “Hi guys, welcome back.”",
  },
  {
    label: "Setup", from: 3, to: 15, example: "Most people get this wrong for one reason.",
    text: "Just enough context for the payoff to land: one problem, one person, one place.",
    moves: ["State the problem in one sentence", "Show exactly who it's for", "Cut every one to two seconds"],
    avoid: "Explaining your whole company history.",
  },
  {
    label: "Payoff", from: 15, to: 45, example: "Here's what changed after one week.",
    text: "We deliver what the hook promised: the result, the reveal or the how-to. This is where people decide to save or share.",
    moves: ["Before and after, side by side", "Cuts timed to the music", "Captions for every spoken word"],
    avoid: "Saving the result for the last second.",
  },
  {
    label: "Ask", from: 45, to: 60, example: "Follow for part two.",
    text: "One clear next step, then a last frame that matches the first so the reel loops and plays again.",
    moves: ["One ask only: follow, save or shop", "Repeat the ask in the post caption", "End on a frame that loops to the start"],
    avoid: "Three different calls to action at once.",
  },
];

// Thumbnails scrolling either side of the hero reel.
export const wall = {
  left: [
    { img: "/media/coffee.jpg", hook: "I tested 5 cold brews" },
    { img: "/media/loft.jpg", hook: "No interior walls" },
    { img: "/media/concert.jpg", hook: "400 people, one night" },
    { img: "/media/camera.jpg", hook: "Shot on one lens" },
  ],
  right: [
    { img: "/media/fitness.jpg", hook: "Four cues, better sit-ups" },
    { img: "/media/laptop.jpg", hook: "The bug that cost a weekend" },
    { img: "/media/latte.jpg", hook: "Latte art in 9 seconds" },
    { img: "/media/event.jpg", hook: "A keynote in 58 seconds" },
  ],
};

export const instagram = { handle: "letshoot4", url: "https://www.instagram.com/letshoot4/" };

// Paste links to reels from the Instagram profile, newest first, e.g.
//   "https://www.instagram.com/reel/ABC123xyz/"
// When this list has links, the Work section plays them with Instagram's embed player.
// While it's empty, the placeholder cards below are shown instead.
export const instagramReels: string[] = [];

export const reels = [
  { img: "/media/coffee.jpg", hook: "I tested 5 cold brews so you don't have to", client: "Café", dur: "0:42" },
  { img: "/media/loft.jpg", hook: "This flat has no interior walls", client: "Real estate", dur: "0:55" },
  { img: "/media/fitness.jpg", hook: "Fix your sit-ups with four cues", client: "Fitness", dur: "1:00" },
  { img: "/media/concert.jpg", hook: "What 400 people did at our launch", client: "Events", dur: "0:49" },
  { img: "/media/laptop.jpg", hook: "The bug that cost us a weekend", client: "Software", dur: "0:37" },
  { img: "/media/event.jpg", hook: "A 40-minute keynote in 58 seconds", client: "Conference", dur: "0:58" },
];

export const steps = [
  { title: "Call", text: "Fifteen minutes on what you sell, who buys it and what they should remember.", time: "Day 1" },
  { title: "Script", text: "A second-by-second script with three opening lines for you to choose from.", time: "Day 2" },
  { title: "Film", text: "We shoot on location, or work from footage and phone clips you already have.", time: "Days 3–4" },
  { title: "Edit", text: "Cuts timed to the music, licensed audio and captions in your brand's style.", time: "Day 5" },
  { title: "Deliver", text: "Files sized for Instagram, TikTok and Shorts, with a cover image and post caption.", time: "Days 6–7" },
];

export const plans = [
  {
    name: "Single", price: "$249", unit: "one reel",
    items: ["One 60-second reel", "Three opening lines to choose from", "Edited from your footage", "First cut in 72 hours"],
    featured: false,
  },
  {
    name: "Series", price: "$799", unit: "four reels",
    items: ["Four 60-second reels", "Half-day shoot on location", "Captions styled to your brand", "Cover images and post captions"],
    featured: true,
  },
  {
    name: "Monthly", price: "$1,990", unit: "twelve reels a month",
    items: ["Twelve 60-second reels", "A monthly posting plan", "Two shoot days", "A monthly call on what worked"],
    featured: false,
  },
];

export const faqs = [
  { q: "Why sixty seconds?", a: "It's long enough to tell a whole story and short enough that people watch it twice. Instagram, TikTok and YouTube all push short vertical video hardest." },
  { q: "Do I have to be on camera?", a: "No. We can use voiceover, product shots, screen recordings or a creator we find for you." },
  { q: "Can you use footage I already have?", a: "Yes. Send phone clips, old shoots or raw footage. Most Single reels are edited entirely from what clients already have." },
  { q: "What do I get at the end?", a: "A 1080×1920 video file, a version without captions, a cover image and a suggested post caption." },
];
