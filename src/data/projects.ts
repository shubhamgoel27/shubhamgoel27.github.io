import type { ImageMetadata } from "astro";

import artifoldImg from "../assets/projects/artifold.png";
import rlArcadeImg from "../assets/projects/rl-arcade.png";
import auraFcImg from "../assets/projects/aura-fc.png";
import chandniImg from "../assets/projects/chandni-chowk-bros.png";
import tavernImg from "../assets/projects/tavern-nights.png";
import graphQuestImg from "../assets/projects/graph-quest.png";
import mleInterviewImg from "../assets/projects/mle-interview.png";
import curbcheckImg from "../assets/projects/curbcheck.png";
import sayYesToSoupImg from "../assets/projects/say-yes-to-soup.png";

export type ProjectStatus = "shipped" | "building" | "research";

export interface ProjectLink {
  label: string;
  href: string;
  raw?: boolean; // a static page outside Astro routing (e.g. a hosted game); opens in a new tab
}

export interface Project {
  name: string;
  tagline: string;       // one line: what it is
  result: string;        // the concrete outcome / metric
  resultHref?: string;   // makes the result line a link
  tags: string[];        // tech
  links: ProjectLink[];  // empty => "repo coming soon"
  status: ProjectStatus;
  featured?: boolean;    // surfaced on the home page
  image?: ImageMetadata; // screenshot for the card
}

export const projects: Project[] = [
  // ---------- Shipped ----------
  {
    name: "Say Yes to Soup",
    tagline: "A cozy, Pokémon-style browser RPG about walking the world's villages and letting culture arrive sideways: through soup, slang, and the small corrections people give you. No combat, no timers, nothing to lose.",
    result: "Ten illustrated chapters across five continents, with generative art and nine regional music styles",
    tags: ["TypeScript", "Vite", "generative art", "browser game"],
    links: [{ label: "Play", href: "/say-yes-to-soup/", raw: true }],
    status: "shipped",
    image: sayYesToSoupImg,
  },
  {
    name: "curbcheck",
    tagline: "Can a small VLM tell you if you can park in San Francisco? A parking-sign benchmark plus QLoRA-tuned 3B and 7B students that read the pole; a deterministic resolver does the logic.",
    result: "7B student reads real SF sign poles at 0.83 F1 (base: 0.22); verdicts right ~0.9 via the resolver",
    tags: ["VLM", "QLoRA", "Qwen2.5-VL", "evals", "Modal"],
    links: [
      { label: "Write-up", href: "/blog/curbcheck" },
      { label: "GitHub", href: "https://github.com/shubhamgoel27/curbcheck" },
      { label: "Demo", href: "https://huggingface.co/spaces/build-small-hackathon/curbcheck" },
    ],
    status: "shipped",
    featured: true,
    image: curbcheckImg,
  },
  {
    name: "artifold",
    tagline: "A local-first library for the stuff you make with AI. Index, search, preview, and share your work, then use your past output as the style guide for the next thing you build.",
    result: "Published on PyPI, pip-installable",
    tags: ["Python", "CLI", "embeddings", "semantic search"],
    links: [
      { label: "GitHub", href: "https://github.com/shubhamgoel27/artifold" },
      { label: "PyPI", href: "https://pypi.org/project/artifold/" },
    ],
    status: "shipped",
    featured: true,
    image: artifoldImg,
  },
  {
    name: "rl-arcade",
    tagline: "A gamified app that teaches reinforcement learning across six levels of PufferLib games, with interactive in-browser training, concept visualizations, and an XP system.",
    result: "6 playable levels, train models live in the browser",
    tags: ["Streamlit", "RL", "PufferLib"],
    links: [{ label: "GitHub", href: "https://github.com/shubhamgoel27/rl-arcade" }],
    status: "shipped",
    featured: true,
    image: rlArcadeImg,
  },
  {
    name: "Chandni Chowk Bros",
    tagline: "A monkey has stolen the moon, so Chandni Chowk is just a chowk. Run Old Delhi from sunrise to midnight with one hand and get it back, or just take a walk. Then send someone a postcard from a street they used to know.",
    result: "39 postcards of a real street, from the spice sacks of Khari Baoli to the Red Fort",
    resultHref: "/chandni-chowk-bros/",
    tags: ["Three.js", "WebGL", "Web Audio", "browser game"],
    links: [
      { label: "Play", href: "/chandni-chowk-bros/", raw: true },
      { label: "GitHub", href: "https://github.com/shubhamgoel27/chandni-chowk-bros" },
    ],
    status: "shipped",
    image: chandniImg,
  },
  {
    name: "Tavern Tactics",
    tagline: "Poker meets Gwent in a medieval tavern: build poker hands across two rows, manage a 10-card budget, and outlast the house across a best-of-3 match.",
    result: "Single-player strategy card game, playable in the browser",
    tags: ["TypeScript", "game", "strategy"],
    links: [{ label: "GitHub", href: "https://github.com/shubhamgoel27/tavern-nights" }],
    status: "shipped",
    image: tavernImg,
  },
  // ---------- Building ----------
  {
    name: "MLE Interview 2.0",
    tagline: "An interactive prep portal covering all nine rounds of the modern ML engineer interview: in-browser Python coding exercises via Pyodide, quizzes, and SM-2 spaced-repetition flashcards.",
    result: "9 rounds, 46 topics, 16 coding exercises, 35 flashcards",
    tags: ["Next.js", "Pyodide", "spaced repetition"],
    links: [],
    status: "building",
    image: mleInterviewImg,
  },
  {
    name: "AURA FC",
    tagline: "A real-time pipeline that turns soccer footage into live AI commentary. YOLOv8 detection and tracking feed an event layer, which drives generated play-by-play overlays.",
    result: "SAHI slicing 2x'd ball recall; camera-motion compensation halved false sprints",
    tags: ["YOLOv8", "SAHI", "computer vision", "LLM", "TTS"],
    links: [{ label: "GitHub", href: "https://github.com/shubhamgoel27/soccer-co-commentator" }],
    status: "building",
    image: auraFcImg,
  },
  {
    name: "visionbench",
    tagline: "A growing set of from-scratch ML coding challenges for vision models, VLMs, and VLAs. The kind of problems worth keeping sharp on.",
    result: "Spans convolution, IoU, patch embeddings, VAE reparameterization, and more",
    tags: ["PyTorch", "VLMs", "VLAs", "evals"],
    links: [{ label: "GitHub", href: "https://github.com/shubhamgoel27/visionbench" }],
    status: "building",
  },
  {
    name: "graph quest",
    tagline: "Learn graph theory and combinatorics through interactive, gamified lessons: modules from fundamentals to BFS/DFS, with XP, levels, and a graph playground on the way.",
    result: "Interactive lessons with a node-and-edge visualizer",
    tags: ["Next.js", "Cytoscape", "education"],
    links: [{ label: "GitHub", href: "https://github.com/shubhamgoel27/graph-quest" }],
    status: "building",
    image: graphQuestImg,
  },

  // ---------- Research ----------
  {
    name: "The Text on the Creative",
    tagline: "First-author paper on an under-exploited ranking modality for short-form video ads: the text rendered on the creative itself.",
    result: "Accepted at RecSys '26, Industry Track",
    tags: ["multimodal", "ranking", "OCR"],
    links: [],
    status: "research",
  },
  {
    name: "Hurricane Damage Estimation",
    tagline: "Property-damage prediction from pre- and post-disaster satellite imagery paired with insurance data, using a Siamese change-detection network.",
    result: "0.804 IoU, invited talk at GeoPython 2020",
    tags: ["satellite imagery", "Siamese networks", "change detection"],
    links: [],
    status: "research",
  },
  {
    name: "Building Detection in Dense Regions",
    tagline: "Co-authored work at Reliance Jio on extracting building footprints at scale to automate population estimation for the JioFiber rollout.",
    result: "Reverse Mask R-CNN lifted mIoU from 75% to 84.3%",
    tags: ["Mask R-CNN", "remote sensing", "segmentation"],
    links: [],
    status: "research",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
