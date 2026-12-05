import { ptmManuscript } from "./manuscripts";

/**
 * CV content. Each section sorted newest-first.
 *
 * `details` items are bullet lines. Keep them tight — a CV is a curation,
 * not a log. Aim for 2–4 bullets per role; condense or drop the rest.
 */

export type CVEntry = {
  id?: string;
  title: string;
  place: string;
  date: string;
  details?: string[];
  links?: { label: string; href: string }[];
};

export type CVSection = readonly CVEntry[];

export const cv = {
  lastUpdated: "December 2026",

  education: [
    {
      title: "M.S. track, integrated M.S./Ph.D. program (M.S. expected Aug 2027)",
      place: "Seoul National University, Interdisciplinary Program in Artificial Intelligence",
      date: "Sep 2025 – present",
      details: ["GPA: 4.20 / 4.30 (in progress)"],
    },
    {
      id: "kaist-education",
      title: "B.S. (Double Major), School of Computing × Mathematical Sciences",
      place: "Korea Advanced Institute of Science and Technology",
      date: "Feb 2017 – Aug 2025",
      details: [
        "Semiminor in Artificial Intelligence.",
        "On leave 2020 – 2024 — industry R&D at Humelo, Inc., including two years of alternative military service.",
      ],
    },
  ] satisfies CVSection,

  // Publications are sourced from src/data/papers.ts to keep the
  // CV, /papers tab, and home page in lockstep. See cv.astro.

  experience: [
    {
      id: "snu-research",
      title: "Graduate Researcher",
      place: "Seoul National University",
      date: "Sep 2025 – present",
      details: [
        "Advisor: Prof. Youngjoon Hong.",
        "Astra: Kantorovich Attention (two-sided transport attention) for efficient quarter-degree probabilistic weather forecasting — submitted (arXiv:2610.35545).",
        `${ptmManuscript.title}: training-free posterior sampling with a noisy-to-clean map and an endpoint-only kernel matched at the input law.`,
      ],
    },
    {
      id: "kaist-intern-2026",
      title: "Research Intern",
      place: "KAIST",
      date: "Jul 2026",
      details: [
        "Optimal-transport theory for one-step generative models, continuing a project co-advised by Prof. Hyunwoo J. Kim (Mar–May 2026); now ongoing as Model Implicit Optimal Transport.",
      ],
    },
    {
      id: "kaist-visual-ai",
      title: "Undergraduate Researcher",
      place: "Visual AI Group, KAIST",
      date: "Jan – Mar 2025",
      details: [
        "Investigated population-simulated resampling to expand the design space of sequential Monte Carlo samplers.",
      ],
    },
    {
      id: "kaist-mlilab",
      title: "Undergraduate Researcher",
      place: "MLILAB, KAIST",
      date: "Mar – Aug 2024",
      details: [
        "Fine-tuned conversational LLMs on medical instruction Q&A using parameter-efficient adaptation.",
        "Developed an evaluation protocol to address GPT-4 evaluator bias and scoring variability.",
      ],
    },
    {
      id: "humelo-research",
      title: "AI Researcher (Speech & Multimodal)",
      place: "Humelo, Inc. — incl. two years of alternative military service (industrial technical personnel)",
      date: "Sep 2020 – Jan 2024",
      details: [
        "Production text-to-speech and voice-conversion systems across multiple product lines; cut training memory by rewriting tensor operations one at a time, spending the savings on larger batches and models.",
        "Proposed Style Contrastive Adversarial Neutralization (SCAN) for vocal-style disentanglement, combining bi-adversarial training with contrastive feature compaction.",
        "Implemented an LTU-2-family audio–text understanding system (Llama × Whisper-AT) with partial LoRA / QLoRA training.",
        "Stabilised auto-regressive TTS via Lipschitz-preserving discriminators and 3-step causal training.",
      ],
    },
    {
      title: "Research Intern",
      place: "Humelo, Inc.",
      date: "Jul – Sep 2020",
      details: [
        "GMM-based emotional control of speaker embeddings; multi-band mel-GAN vocoder.",
      ],
    },
  ] satisfies CVSection,

  projects: [
    {
      id: "lighttransporter",
      title: "LightTransporter — diffusion-based image relighting",
      place: "KAIST · CS492D: Diffusion Models and Their Applications",
      date: "Fall 2024",
      details: [
        "Led a three-person project using a Light-Image Encoder to condition diffusion on source/target environment maps and camera pose; evaluated on OpenIllumination.",
      ],
      links: [
        { label: "Code (team repository)", href: "https://github.com/j-mayo/LightTransporter" },
        { label: "Hugging Face", href: "https://huggingface.co/LightTransporter/DiffRelight-OpenIllumination" },
        { label: "Report", href: "https://drive.google.com/file/d/1009QskpqLxJRltqiCnim5seDmX1nxwEL/view" },
      ],
    },
    {
      id: "kaist-decoding",
      title: "Feature-level speculative decoding",
      place: "KAIST · Team project",
      date: "Mar – Jun 2024",
      details: [
        "Led a team project combining intermediate-feature speculation, knowledge distillation, and sparse rejection for speculative decoding.",
      ],
    },
  ] satisfies CVSection,

  awards: [
    {
      title: "Merit-based Scholarship (academic excellence)",
      place: "Seoul National University",
      date: "Fall 2026",
    },
    {
      title: "AI Fellowship (AI Graduate School Support Program)",
      place: "Seoul National University, Interdisciplinary Program in Artificial Intelligence",
      date: "2025 – present",
      details: [
        "Government-sponsored graduate fellowship providing full tuition waiver and monthly stipend.",
      ],
    },
    {
      title: "Qualcomm Innovation Award 2019 — Track Winner",
      place: "Qualcomm × KAIST software hackathon (emotion recognition from video)",
      date: "Dec 2019",
      details: [
        "One of five undergraduate track winners; two-person team.",
      ],
    },
  ] satisfies CVSection,

  skills: {
    Languages: ["Python", "CUDA"],
    "ML frameworks": ["PyTorch", "TensorFlow", "JAX"],
    "Scientific": ["NumPy", "SciPy", "matplotlib"],
    Tools: ["Linux/macOS", "tmux", "vim", "git"],
  } as Record<string, string[]>,
};
