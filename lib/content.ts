// Shots played inside the hero frame. Times are in reel-seconds (0–60).
// Add `video: "/media/your-clip.mp4"` to any shot to play footage instead of the still.
export type Shot = { from: number; to: number; tone: string; img: string; video?: string; words: string[] };

export const heroScript: Shot[] = [
  { from: 0, to: 15, tone: "#3a4658", img: "/media/phone.jpg", words: "Most reels lose people in three seconds.".split(" ") },
  { from: 15, to: 30, tone: "#5b4636", img: "/media/write.jpg", words: "So we write the first line before anything else.".split(" ") },
  { from: 30, to: 45, tone: "#2f4a3f", img: "/media/edit.jpg", words: "Then we cut whatever doesn't earn its place.".split(" ") },
  { from: 45, to: 60, tone: "#4a3550", img: "/media/clock.jpg", words: "Sixty seconds. Nothing wasted.".split(" ") },
];

// The two reels fanned out behind the hero frame.
export const backReels = ["/media/latte.jpg", "/media/creator.jpg"];

export const beats = [
  {
    label: "Hook", from: 0, to: 3, img: "/media/phone.jpg", example: "This costs less than your coffee.",
    text: "One line or image that gives a reason to keep watching. No logo, no intro.",
  },
  {
    label: "Setup", from: 3, to: 15, img: "/media/write.jpg", example: "Most people get this wrong for one reason.",
    text: "Just enough context to make the viewer want the answer.",
  },
  {
    label: "Payoff", from: 15, to: 45, img: "/media/edit.jpg", example: "Here's what changed after one week.",
    text: "The result, the reveal or the how-to. Cut to the beat of the music.",
  },
  {
    label: "Ask", from: 45, to: 60, img: "/media/clock.jpg", example: "Follow for part two.",
    text: "One clear next step: follow, save, shop or comment. Then it loops.",
  },
];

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
