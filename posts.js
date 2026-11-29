// ============================================================
//  YOUR NOTES (blog posts) — edit this list to update the website.
//  Copy one { ... } block to add a new post. Newest first.
//
//  slug     : short id used in the link, e.g. "my-first-post" (no spaces)
//  title    : post title
//  date     : e.g. "15 Nov 2026"
//  tag      : one short label, e.g. "Building", "Travel", "Life"
//  summary  : one or two sentences shown in the list
//  body     : the post, one string per paragraph
// ============================================================

const POSTS = [
  {
    slug: "product-builder-at-heart",
    title: "A product builder at heart",
    date: "15 Nov 2026",
    tag: "Life",
    summary:
      "Why someone who loves building products chose to work in testing and quality, and why this site exists.",
    body: [
      "What I love most is building products: taking an idea from zero, shaping it, and working on it until real people can use it.",
      "As a product owner and product manager, I saw how products are born: the first idea, the requirements, the trade-offs, and the moment something new reaches its users. But I had only seen half of the journey.",
      "So I chose to learn the other half. Today I'm a software test manager in the automotive industry, at the end of the line, where products are tested, proven and made safe before they reach people. It shows me where good ideas break, and what quality really costs when it isn't planned in from the start.",
      "The product builder in me never switched off, though. I'm still burning for product creation in tech, so I build in my free time. Whenever an idea keeps coming back, I bring it to life, now with both halves of the journey in mind.",
      "This site is where I collect those projects, write down what I learn along the way, and share a bit of the rest of my life: investing, travel, photography, the gym and the pool.",
    ],
  },
  {
    slug: "building-fridge-to-fork",
    title: "What's in my fridge? Building Fridge to Fork",
    date: "15 Nov 2026",
    tag: "Building",
    summary:
      "A small app born from a very common problem: a few leftover ingredients and no idea what to make with them.",
    body: [
      "It started with eggs and a tomato. I knew there had to be more options than the one dish I always make, so I built a tool for it: you pick the ingredients you have and it suggests what you could cook.",
      "Two decisions shaped it. First, the ideas had to come from all over the world, not just one cuisine, so recipes from nine regions are mixed together and you can filter by region if you want. Second, main ingredients matter more than seasonings, because most kitchens already have salt and pepper.",
      "Later I wanted to bake with flour, butter, eggs and chocolate chips, so baking and sweets became part of the app too. That's my favourite part of building your own product: when you need something, you can just add it.",
    ],
  },
  {
    slug: "two-radars",
    title: "Teaching myself to read financial reports",
    date: "14 Nov 2026",
    tag: "Building",
    summary:
      "Why I built Dividend Radar and Report Radar, and what it's like to make complex information readable for beginners.",
    body: [
      "I wanted to understand the companies I read about, but financial reports are written for experts. So I built two tools that read them for me and explain the result in plain language.",
      "Dividend Radar checks dividend-paying companies: is the dividend generous, is it paid from real cash, how much debt is there, and are profits steady? Report Radar does something similar for about 17,000 companies worldwide, and turns each report into a health score with green and red flags.",
      "Both update themselves automatically several times a day. The hardest part wasn't the data; it was the wording. Every explanation had to make sense to someone who has never read a balance sheet, which is exactly the kind of product problem I enjoy.",
    ],
  },
];
