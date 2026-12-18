"use client";
/* eslint-disable @next/next/no-img-element */

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";

// These are used for lazy-loading images if no size is specified (e.g., see core challenges)
const DEFAULT_IMAGE_WIDTH = 1200;
const DEFAULT_IMAGE_HEIGHT = 700;

type TeamMember = {
  name: string;
  role: string;
  focus: string;
  image: string;
  links: { label: string; href: string }[];
};

type AlumniMember = {
  name: string;
  role: string;
  period: string;
  leftAt: string;
  current?: string;
  links?: { label: string; href: string }[];
  thesis?: {
    title: string;
    href: string;
    downloadName: string;
  };
};

type ThesisEntry = {
  completedAt: string;
  monthYear: string;
  name: string;
  thesisLevel: "PhD" | "Master" | "Bachelor";
  thesis: NonNullable<AlumniMember["thesis"]>;
};

type GroupPhoto = {
  date: string;
  image: string;
  names: string[];
};

type NewsItem = {
  date: string;
  content: ReactNode;
};

type Paper = {
  // Journal citation year, or first submission year for preprints.
  date: string;
  // First online journal publication or arXiv submission date (YYYY-MM-DD).
  publishedOn: string;
  title: string;
  venue: string;
  href: string;
};

type Project = {
  name: string;
  stars: number;
  description: string;
  href: string;
};

type CoreChallenge = {
  sectionId: string;
  title: string;
  text: string;
  image?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
    figureClassName?: string;
  };
  researchDetails?: {
    beforeImage?: ReactNode;
    afterImage?: ReactNode;
  };
  links?: { label: string; href: string }[];
};

type CookieChoice = "essential" | "all";

type CookieConsentRecord = {
  choice: CookieChoice;
  updatedAt: string;
  version: 1;
};

const teamMembers: TeamMember[] = [
  {
    name: "Mario Krenn",
    role: "Professor",
    focus: "Excited about the future of AI-augmented ideas and concepts in science, and in general about the acceleration of science and technology through artificial intelligence.",
    image: "/team/mario-krenn.webp",
    links: [
      { label: "Website", href: "https://mariokrenn.wordpress.com/" },
      { label: "GitHub", href: "https://github.com/MarioKrenn6240" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mario-krenn-813b9512b" },
      { label: "X", href: "https://x.com/MarioKrenn6240" },
      { label: "CV", href: "/cv/mario-krenn-cv.pdf" },
    ],
  },
  {
    name: "Michael Mergner",
    role: "Group Admin",
    focus: "",
    image: "/team/michael-mergner.webp",
    links: [],
  },
  {
    name: "Marcello Armezzani",
    role: "PhD student",
    focus: "Fascinated by the innovations that AI can bring to the study of physics, both in its experimental applications and especially in its epistemological foundations. Other more or less related interests include: philosophy of science, postmodern novels, playing and (nowadays mostly) watching rugby.",
    image: "/team/marcello-armezzani.webp",
    links: [],
  },
  {
    name: "Soham Basu",
    role: "PhD student",
    focus:
      "I am interested in developing efficient algorithms for exploration and optimization in large, complex search spaces, with a particular focus on Bayesian Optimization and Deep Learning-based approaches.",
    image: "/team/soham-basu.jpeg",
    links: [
      { label: "Website", href: "https://sohambasu.me" },
      { label: "GitHub", href: "https://github.com/Sohambasu07/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/sohambasu07/" },
    ],
  },
  {
    name: "Shubhang Dadhich",
    role: "PhD student",
    focus:
      "I am interested in the use of AI to explore experiments on the intersection of quantum physics and general relativity that potentially lie beyond intuition-led human explorations in a laboratory. Outside of that: super excited about gaming, all sorts of musical instruments and analog synthesisers.",
    image: "/team/shubhang-dadhich.png",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/shubhang-dadhich2" }],
  },
  {
    name: "Tareq Jaouni",
    role: "PhD student",
    focus: "Joint PhD student with Dr. Ebrahim Karimi's Structured Quantum Optics group at the University of Ottawa. Intrigued by what sort of novel ideas in physics can be concocted by an artificial scientist. Primary interests include food, cycling, coding, Pok\u00e9mon, reading out loud, and role-playing.",
    image: "/team/tareq-jaouni.webp",
    links: [{ label: "GitHub", href: "https://github.com/TareqJ1000" }],
  },
  {
    name: "Priya Kanagasabapathi",
    role: "PhD student",
    focus:
      "Interested in how agentic systems and large language models can support scientific discovery by generating, evaluating, and refining research ideas. I am especially curious about their role in accelerating creativity and reasoning in science.",
    image: "/team/priya-kanagasabapathi.jpeg",
    links: [
      { label: "GitHub", href: "https://github.com/priya-ks1703" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/shanmugapriya-ks-634990199" },
    ],
  },
  {
    name: "Pontus Lindgren",
    role: "PhD student",
    focus: "Excited about discovering physics concepts using AI. A key challenge is how to turn simulated solutions into understanding. I am particularly interested in broadening the scope of AI discoveries. In my spare time I like to run outdoors, especially orienteering.",
    image: "/team/pontus-lindgren.webp",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/pontus-lindgren" }],
  },
  {
    name: "Harsh Solanki",
    role: "PhD student",
    focus:
      "I am exploring the mysteries of gravity with machine learning, while trying to make sense of a universe that refuses to be simple. Beyond science, I’m equally fascinated by complex guitar riffs, heavy breakdowns, and all things metal.",
    image: "/team/harsh-solanki.webp",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/harshsolanki8111/" },
      { label: "GitHub", href: "https://github.com/harsh-c0ds" },
      { label: "X", href: "https://x.com/HarshGrav" },
    ],
  },
  {
    name: "Carlo Wenig",
    role: "PhD student",
    focus: "Excited to explore how differentiable simulators and AI optimization methods can help discover new applications for electron beams in science and technology.",
    image: "/team/carlo-wenig.webp",
    links: [],
  },
  {
    name: "Lalit Chaudhary",
    role: "Master student",
    focus: "",
    image: "/team/lalit-chaudhary.webp",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/chaudharyl" },
      { label: "GitHub", href: "https://github.com/lalit3c" },
    ],
  },
  {
    name: "Hanna Knecht",
    role: "Master student",
    focus:
      "I am interested in bringing a computer science perspective to exciting problems in other areas of research. In my free time I enjoy bouldering, growing and taking care of interesting plants, reading and playing video and board games.",
    image: "/team/hanna-knecht.jpg",
    links: [],
  },
  {
    name: "Ziyang Liu",
    role: "Bachelor student",
    focus:
      "I'm interested in how AI can support scientific research. In my free time, I like playing tennis, traveling, meeting new people and listening to music.",
    image: "/team/ziyang-liu.webp",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/ziyang-liu-cn/" }],
  },
  {
    name: "Laurin Sefa",
    role: "Bachelor student",
    focus:
      "Fascinated by and curious about the unintuitiveness and novelty of machine-designed concepts in AI-driven science discovery. Big fan of music, cooking, handball, my friends, philosophical talks, movies (especially Sci-Fi), and board games!",
    image: "/team/laurin-sefa.webp",
    links: [
      { label: "GitHub", href: "https://github.com/lohrynn" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/laurin-sefa-39b639315" },
    ],
  },
  {
    name: "Yuliya Barko",
    role: "Research Intern",
    focus: "",
    image: "/team/yuliya-barko.png",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/yuliya-barko-16bb411b3/" }],
  },
  {
    name: "Felice Huck",
    role: "Research Intern",
    focus:
      "Interested in the intersection of psychology and AI, especially in understanding how humans explore and learn, and how this can help build more autonomous AI systems for scientific discovery. In my free time, I enjoy playing tennis.",
    image: "/team/felice-huck.webp",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/felice-huck-11771b253/" }],
  },
  {
    name: "Andrei Raduc",
    role: "Research Intern",
    focus:
      "Investigating connections between unitary-group geometry and overparameterized loss landscapes. I am also interested in the interpretability of neural networks through a physics-inspired lens, and in mathematical questions in quantum computing, particularly quantum compilation.",
    image: "/team/andrei-raduc.jpeg",
    links: [],
  },
];

const alumniMembers: AlumniMember[] = [
  {
    name: "Sören Arlt",
    role: "PhD student",
    period: "September 2021 - November 2026",
    leftAt: "2026-11",
    current: "Currently: Co-founder and CTO of Feyer",
    links: [
      { label: "Feyer", href: "https://feyer.ai/" },
      { label: "GitHub", href: "https://github.com/soerenarlt" },
      { label: "X", href: "https://twitter.com/soerenarlt" },
    ],
    thesis: {
      title: "Computer-Inspired Physics",
      href: "/theses/soeren-arlt-phd-thesis.pdf",
      downloadName: "soeren-arlt-phd-thesis.pdf",
    },
  },
  {
    name: "Jonathan Klimesch",
    role: "Master and PhD student",
    period: "May 2024 - July 2026",
    leftAt: "2026-07",
    current: "Currently: Co-founder and CEO of Feyer",
    links: [
      { label: "Feyer", href: "https://feyer.ai/" },
      { label: "Website", href: "https://www.phylomatx.com/" },
      { label: "GitHub", href: "https://github.com/PhylomatX" },
    ],
  },
  {
    name: "Raphael Jontofsohn",
    role: "Bachelor student",
    period: "February 2026 - July 2026",
    leftAt: "2026-07",
    thesis: {
      title: "Topological Pattern Recognition in Experimental Configurations for the Detection of Gravitational Waves",
      href: "/theses/raphael-jontofsohn-bachelor-thesis.pdf",
      downloadName: "raphael-jontofsohn-bachelor-thesis.pdf",
    },
  },
  {
    name: "Carlos Ruiz Gonz\u00e1lez",
    role: "PhD student",
    period: "September 2021 - September 2026",
    leftAt: "2026-09",
    current: "Currently: Postdoc at JKU Linz (Brandstetter/Hochreiter)",
    thesis: {
      title: "Automated experimental design with highly parameterized ansätze",
      href: "/theses/carlos-ruiz-gonzalez-phd-thesis.pdf",
      downloadName: "carlos-ruiz-gonzalez-phd-thesis.pdf",
    },
  },
  {
    name: "Carla Rodriguez",
    role: "Postdoctoral researcher",
    period: "July 2022 - April 2025",
    leftAt: "2025-04",
    current: "Currently: AI Scientist at HHMI (Janelia, Washington DC)",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/carla-rodriguez-46398b183/" }],
  },
  {
    name: "Xuemei Gu",
    role: "Alexander-von-Humboldt Postdoctoral Fellow",
    period: "August 2022 - January 2025",
    leftAt: "2025-01",
    current: "Currently: Junior Research Group Leader (University of Jena)",
    links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/xuemei-gu-11a51888/" }],
  },
  {
    name: "Lode Vermeulen",
    role: "External bachelor student",
    period: "March 2024 - July 2024",
    leftAt: "2024-07",
    thesis: {
      title: "Formal Verification of Mathematics Behind Quantum Optics Experiments",
      href: "/theses/lode-vermeulen-bachelor-thesis.pdf",
      downloadName: "lode-vermeulen-bachelor-thesis.pdf",
    },
  },
  {
    name: "Philipp S. Schmidt",
    role: "Master student",
    period: "March 2023 - March 2024",
    leftAt: "2024-03",
    current: "Currently: PhD student at University of Heidelberg",
    thesis: {
      title: "Interpretable Representations of Artificially Discovered Experiments in Quantum Optics via Virtual Reality",
      href: "/theses/philipp-s-schmidt-master-thesis.pdf",
      downloadName: "philipp-s-schmidt-master-thesis.pdf",
    },
  },
  {
    name: "Juilee Kulkarni",
    role: "Master student",
    period: "December 2021 - December 2022",
    leftAt: "2022-12",
    thesis: {
      title: "Prediction of future research trends in Optics using Semantic Analysis and Artificial Neural Networks",
      href: "/theses/juilee-kulkarni-master-thesis.pdf",
      downloadName: "juilee-kulkarni-master-thesis.pdf",
    },
  },
  {
    name: "Jan Petermann",
    role: "Bachelor student",
    period: "July 2022 - November 2022",
    leftAt: "2022-11",
    thesis: {
      title: "Digital Discovery of Experimental Setups for Creating Highly-Entangled Quantum States",
      href: "/theses/jan-petermann-bachelor-thesis.pdf",
      downloadName: "jan-petermann-bachelor-thesis.pdf",
    },
  },
];

const monthLabels = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const thesisEntriesWithCompletion: ThesisEntry[] = [
  ...alumniMembers
    .filter(
      (member): member is AlumniMember & { thesis: NonNullable<AlumniMember["thesis"]> } =>
        Boolean(member.thesis)
    )
    .map((member): ThesisEntry => {
      const [year, month] = member.leftAt.split("-");
      const role = member.role.toLowerCase();
      const thesisLevel: ThesisEntry["thesisLevel"] = role.includes("phd")
        ? "PhD"
        : role.includes("master")
          ? "Master"
          : "Bachelor";

      return {
        completedAt: member.leftAt,
        monthYear: `${monthLabels[Number(month) - 1]} ${year}`,
        name: member.name,
        thesisLevel,
        thesis: member.thesis,
      };
    }),
  {
    completedAt: "2026-04",
    monthYear: "April 2026",
    name: "Priya Kanagasabapathi",
    thesisLevel: "Master",
    thesis: {
      title: "Finetuning Open-Source LLMs for Scientific Idea Generation",
      href: "/theses/priya-kanagasabapathi-master-thesis.pdf",
      downloadName: "priya-kanagasabapathi-master-thesis.pdf",
    },
  },
  {
    completedAt: "2025-02",
    monthYear: "February 2025",
    name: "Jonathan Klimesch",
    thesisLevel: "Master",
    thesis: {
      title:
        "Implementation of a Differentiable Interferometer Simulator for Gravitational Wave Detector Discovery",
      href: "/theses/jonathan-klimesch-master-thesis.pdf",
      downloadName: "jonathan-klimesch-master-thesis.pdf",
    },
  },
  {
    completedAt: "2025-10",
    monthYear: "October 2025",
    name: "Marcello Armezzani",
    thesisLevel: "Master",
    thesis: {
      title: "AI Rediscovery of Complex Quantum Networks",
      href: "/theses/marcello-armezzani-master-thesis.pdf",
      downloadName: "marcello-armezzani-master-thesis.pdf",
    },
  },
];

const thesisEntries: Omit<ThesisEntry, "completedAt">[] = [...thesisEntriesWithCompletion]
  .sort((a, b) => b.completedAt.localeCompare(a.completedAt) || a.name.localeCompare(b.name))
  .map((entry) => ({
    monthYear: entry.monthYear,
    name: entry.name,
    thesisLevel: entry.thesisLevel,
    thesis: entry.thesis,
  }));

const groupPhotos: GroupPhoto[] = [
  {
    date: "May 2025",
    image: "/group-pictures/may-2025.webp",
    names: ["Tareq", "Marcello", "Sören", "Priya", "Jonathan", "Carlos", "Xuemei", "Carla", "Mario"],
  },
  {
    date: "October 2023",
    image: "/group-pictures/october-2023.webp",
    names: ["Xuemei", "Sören", "Olek", "Carla", "Carlos", "Philipp", "Mario"],
  },
  {
    date: "July 2022",
    image: "/group-pictures/july-2022.webp",
    names: ["Mario", "Carla", "Juilee", "Carlos", "Sören", "Jan", "Burak", "Tareq"],
  },
  {
    date: "March 2022",
    image: "/group-pictures/march-2022.webp",
    names: ["Mario", "Carlos", "Juilee", "Sören"],
  },
];

const publications: Paper[] = [
  {
    date: "2026",
    publishedOn: "2026-12-14",
    title: "Automated discovery of quantum-enhanced telescopes",
    venue: "arXiv:2612.22914",
    href: "https://arxiv.org/abs/2612.22914",
  },
  {
    date: "2026",
    publishedOn: "2026-11-19",
    title: "A Tensor-Algebraic No-Go Theorem for High-Dimensional Photonic Greenberger-Horne-Zeilinger States Discovered with AlphaProof Nexus",
    venue: "arXiv:2611.26300",
    href: "https://arxiv.org/abs/2611.26300",
  },
  {
    date: "2026",
    publishedOn: "2026-09-30",
    title: "esQueranto: Differentiable Structured Quantum Light for Automated Scientific Discovery",
    venue: "arXiv:2610.00750",
    href: "https://arxiv.org/abs/2610.00750",
  },
  {
    date: "2026",
    publishedOn: "2026-08-11",
    title: "Photonic realization of a subgraph extraction in a quantum random network",
    venue: "arXiv:2608.10663",
    href: "https://arxiv.org/abs/2608.10663",
  },
  {
    date: "2026",
    publishedOn: "2026-07-28",
    title: "Automated discovery of high-probability heralded schemes for path-entangled states",
    venue: "arXiv:2607.25501",
    href: "https://arxiv.org/abs/2607.25501",
  },
  {
    date: "2026",
    publishedOn: "2026-05-04",
    title: "Automated experimental design for high-probability entanglement generation",
    venue: "arXiv:2605.02721",
    href: "https://arxiv.org/abs/2605.02721",
  },
  {
    date: "2026",
    publishedOn: "2026-09-11",
    title: "Neural surrogates for designing gravitational wave detectors",
    venue: "Machine Learning: Science and Technology 7 (5), 055010",
    href: "https://iopscience.iop.org/article/10.1088/2632-2153/ae9de9/meta",
  },
  {
    date: "2026",
    publishedOn: "2026-09-02",
    title: "Designing physics experiments with artificial intelligence",
    venue: "Nature 657, 47–58",
    href: "https://www.nature.com/articles/s41586-026-10898-6",
  },
  {
    date: "2026",
    publishedOn: "2026-07-28",
    title: "Publishing Physical Sciences in the Era of AI",
    venue: "PRX Intelligence 1, 010001",
    href: "https://journals.aps.org/prxintelligence/abstract/10.1103/PRXINTELL.1.010001",
  },
  {
    date: "2026",
    publishedOn: "2026-06-10",
    title: "Philosophy of Autonomous Science: Ten Questions for the Coming Age of Artificial Scientists",
    venue: "Dædalus 155 (1-2), 335-349",
    href: "https://www.amacad.org/publication/daedalus/philosophy-autonomous-science-ten-questions-coming-age-artificial-scientists",
  },
  {
    date: "2026",
    publishedOn: "2026-05-18",
    title: "Automated Discovery of Non-local Photonic Gates",
    venue: "Phys. Rev. Research 8, L022031",
    href: "https://journals.aps.org/prresearch/abstract/10.1103/f415-kgwr",
  },
  {
    date: "2026",
    publishedOn: "2026-02-19",
    title: "Meta-Designing Quantum Experiments with Language Models",
    venue: "Nature Machine Intelligence 8, 148–157",
    href: "https://www.nature.com/articles/s42256-025-01153-0",
  },
  {
    date: "2025",
    publishedOn: "2025-11-20",
    title: "Analytical Fock Representation of Two-Mode Squeezing for Quantum Interference",
    venue: "arXiv:2511.16529",
    href: "https://arxiv.org/abs/2511.16529",
  },
  {
    date: "2025",
    publishedOn: "2025-11-13",
    title: "Towards autonomous quantum physics research using LLM agents with access to intelligent tools",
    venue: "arXiv:2511.11752",
    href: "https://arxiv.org/abs/2511.11752",
  },
  {
    date: "2025",
    publishedOn: "2025-10-12",
    title: "Automated discovery of high-dimensional multipartite entanglement with photons that never interacted",
    venue: "arXiv:2510.10707",
    href: "https://arxiv.org/abs/2510.10707",
  },
  {
    date: "2025",
    publishedOn: "2025-05-29",
    title: "Quantum computing and artificial intelligence: status and perspectives",
    venue: "arXiv:2505.23860",
    href: "https://arxiv.org/abs/2505.23860",
  },
  {
    date: "2025",
    publishedOn: "2025-08-01",
    title: "Violation of Bell inequality with unentangled photons",
    venue: "Science Advances 11, eadr1794",
    href: "https://www.science.org/doi/10.1126/sciadv.adr1794",
  },
  {
    date: "2025",
    publishedOn: "2025-05-26",
    title: "Tutorial: Hong-Ou-Mandel interference with Structured Photons",
    venue: "Nanophotonics 14 (23), 4163–4175",
    href: "https://www.degruyterbrill.com/document/doi/10.1515/nanoph-2025-0034/html",
  },
  {
    date: "2025",
    publishedOn: "2025-05-23",
    title: "Forecasting high-impact research topics via machine learning on evolving knowledge graphs",
    venue: "Machine Learning: Science and Technology 6 (2), 025041",
    href: "https://iopscience.iop.org/article/10.1088/2632-2153/add6ef",
  },
  {
    date: "2025",
    publishedOn: "2025-04-11",
    title: "Digital Discovery of Interferometric Gravitational Wave Detectors",
    venue: "Phys. Rev. X 15, 021012",
    href: "https://journals.aps.org/prx/abstract/10.1103/PhysRevX.15.021012",
  },
  {
    date: "2025",
    publishedOn: "2025-03-03",
    title: "Predicting atmospheric turbulence for secure quantum communications in free space",
    venue: "Optics Express 33 (5), 10759–10776",
    href: "https://opg.optica.org/oe/fulltext.cfm?uri=oe-33-5-10759&id=568775",
  },
  {
    date: "2025",
    publishedOn: "2025-02-07",
    title: "Discovering emergent connections in quantum physics research via dynamic word embeddings",
    venue: "Machine Learning: Science and Technology 6, 015029",
    href: "https://iopscience.iop.org/article/10.1088/2632-2153/adb00a",
  },
  {
    date: "2025",
    publishedOn: "2024-12-05",
    title: "Emulating Multiparticle Emitters with Pair-Sources: Digital Discovery of a Quantum Optics Building Block",
    venue: "Quantum Science and Technology 10 (1), 015042",
    href: "https://iopscience.iop.org/article/10.1088/2058-9565/ad904f",
  },
  {
    date: "2026",
    publishedOn: "2026-11-09",
    title: "Generating interesting scientific ideas using knowledge graphs and LLMs: Evaluations with 100 research group leaders",
    venue: "PNAS 123 (46), e2611349123",
    href: "https://www.pnas.org/doi/10.1073/pnas.2611349123",
  },
  {
    date: "2024",
    publishedOn: "2024-12-10",
    title: "Automated discovery of experimental designs in super-resolution microscopy with XLuminA",
    venue: "Nature Comm. 15, 10658",
    href: "https://www.nature.com/articles/s41467-024-54696-y",
  },
  {
    date: "2024",
    publishedOn: "2024-12-02",
    title: "Entangling Independent Particles by Path Identity",
    venue: "Phys. Rev. Lett. 133, 233601",
    href: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.133.233601",
  },
  {
    date: "2024",
    publishedOn: "2024-08-13",
    title: "Virtual Reality for Understanding Artificial-Intelligence-driven Scientific Discovery with an Application in Quantum Optics",
    venue: "Machine Learning: Science and Technology 5 (3), 035045",
    href: "https://iopscience.iop.org/article/10.1088/2632-2153/ad5fdb",
  },
  {
    date: "2024",
    publishedOn: "2024-03-18",
    title: "Quantum interference between distant creation processes",
    venue: "Phys. Rev. Research 6, 013294",
    href: "https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.6.013294",
  },
  {
    date: "2024",
    publishedOn: "2024-02-15",
    title: "Deep Quantum Graph Dreaming: Deciphering Neural Network Insights into Quantum Experiments",
    venue: "Machine Learning: Science and Technology 5 (1), 015029",
    href: "https://iopscience.iop.org/article/10.1088/2632-2153/ad2628",
  },
  {
    date: "2023",
    publishedOn: "2023-12-13",
    title: "Experimental Solutions to the High-Dimensional Mean King's Problem",
    venue: "Optica Quantum 1 (2), 49–54",
    href: "https://doi.org/10.1364/OPTICAQ.502451",
  },
  {
    date: "2023",
    publishedOn: "2023-12-12",
    title: "Digital Discovery of 100 diverse Quantum Experiments with PyTheus",
    venue: "Quantum 7, 1204",
    href: "https://quantum-journal.org/papers/q-2023-12-12-1204/",
  },
  {
    date: "2023",
    publishedOn: "2023-10-16",
    title: "Forecasting the future of artificial intelligence with machine learning-based link prediction in an exponentially growing knowledge network",
    venue: "Nature Machine Intelligence 5 (11), 1326–1335",
    href: "https://www.nature.com/articles/s42256-023-00735-0",
  },
  {
    date: "2023",
    publishedOn: "2023-08-30",
    title: "Roadmap on structured waves",
    venue: "Journal of Optics 25, 103001",
    href: "https://iopscience.iop.org/article/10.1088/2040-8986/acea92/meta",
  },
  {
    date: "2023",
    publishedOn: "2023-07-01",
    title: "Recent advances in the self-referencing embedded strings (SELFIES) library",
    venue: "Digital Discovery 2, 897–908",
    href: "https://pubs.rsc.org/en/content/articlelanding/2023/DD/D3DD00044C",
  },
  {
    date: "2023",
    publishedOn: "2023-03-17",
    title: "Multiphoton non-local quantum interference controlled by an undetected photon",
    venue: "Nature Communications 14, 1480",
    href: "https://www.nature.com/articles/s41467-023-37228-y",
  },
  {
    date: "2023",
    publishedOn: "2023-01-13",
    title: "On-chip quantum interference between the origins of a multi-photon state",
    venue: "Optica 10 (1), 105-109",
    href: "https://doi.org/10.1364/OPTICA.474750",
  },
  {
    date: "2023",
    publishedOn: "2023-01-03",
    title: "Artificial Intelligence and Machine Learning for Quantum Technologies",
    venue: "Phys. Rev. A 107, 010101",
    href: "https://journals.aps.org/pra/abstract/10.1103/PhysRevA.107.010101",
  },
  {
    date: "2022",
    publishedOn: "2022-10-14",
    title: "SELFIES and the future of molecular string representations",
    venue: "Patterns 3 (10), 100588",
    href: "https://www.cell.com/patterns/fulltext/S2666-3899(22)00206-9",
  },
  {
    date: "2022",
    publishedOn: "2022-10-13",
    title: "Design of quantum optical experiments with logic artificial intelligence",
    venue: "Quantum 6, 836",
    href: "https://quantum-journal.org/papers/q-2022-10-13-836/",
  },
  {
    date: "2022",
    publishedOn: "2022-10-11",
    title: "On scientific understanding with artificial intelligence",
    venue: "Nature Reviews Physics 4, 761–769",
    href: "https://www.nature.com/articles/s42254-022-00518-3",
  },
  {
    date: "2022",
    publishedOn: "2022-07-25",
    title: "Curiosity in exploring chemical spaces: intrinsic rewards for molecular reinforcement learning",
    venue: "Machine Learning: Science and Technology 3 (3), 035008",
    href: "https://iopscience.iop.org/article/10.1088/2632-2153/ac7ddc",
  },
  {
    date: "2022",
    publishedOn: "2022-06-21",
    title: "Quantum indistinguishability by path identity and with undetected photons",
    venue: "Rev. Mod. Phys. 94, 025007",
    href: "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.94.025007",
  },
  {
    date: "2022",
    publishedOn: "2022-06-16",
    title: "Learning interpretable representations of entanglement in quantum optics experiments using deep generative models",
    venue: "Nature Machine Intelligence 4, 544–554",
    href: "https://www.nature.com/articles/s42256-022-00493-5",
  },
  {
    date: "2022",
    publishedOn: "2022-02-23",
    title: "Experimental high-dimensional Greenberger-Horne-Zeilinger entanglement with superconducting transmon qutrits",
    venue: "Phys. Rev. Applied 17, 024062",
    href: "https://journals.aps.org/prapplied/abstract/10.1103/PhysRevApplied.17.024062",
  },
  {
    date: "2021",
    publishedOn: "2021-11-26",
    title: "Quantum Optical Experiments Modeled by Long Short-Term Memory",
    venue: "Photonics 8 (12), 535",
    href: "https://www.mdpi.com/2304-6732/8/12/535",
  },
  {
    date: "2021",
    publishedOn: "2021-08-26",
    title: "Conceptual understanding through efficient automated design of quantum optical experiments",
    venue: "Phys. Rev. X 11 (3), 031044",
    href: "https://journals.aps.org/prx/abstract/10.1103/PhysRevX.11.031044",
  },
  {
    date: "2021",
    publishedOn: "2021-08-03",
    title: "Quantum Computer-Aided design of Quantum Optics Hardware",
    venue: "Quantum Science and Technology 6 (3), 035010",
    href: "https://iopscience.iop.org/article/10.1088/2058-9565/abfc94",
  },
  {
    date: "2021",
    publishedOn: "2021-07-13",
    title: "Deep Molecular Dreaming: Inverse machine learning for de-novo molecular design and interpretability with surjective representations",
    venue: "Machine Learning: Science and Technology 2 (3), 03LT02",
    href: "https://iopscience.iop.org/article/10.1088/2632-2153/ac09d6",
  },
  {
    date: "2021",
    publishedOn: "2021-04-20",
    title: "Beyond generative models: superfast traversal, optimization, novelty, exploration and discovery (STONED) algorithm for molecules using SELFIES",
    venue: "Chemical Science 12 (20), 7079–7090",
    href: "https://pubs.rsc.org/en/content/articlelanding/2021/SC/D1SC00231G#!divAbstract",
  },
  {
    date: "2021",
    publishedOn: "2021-04-14",
    title: "Scientific intuition inspired by machine learning-generated hypotheses",
    venue: "Machine Learning: Science and Technology 2 (2), 025027",
    href: "https://iopscience.iop.org/article/10.1088/2632-2153/abda08/meta",
  },
  {
    date: "2021",
    publishedOn: "2021-02-02",
    title: "Data-Driven Strategies for Accelerated Materials Design",
    venue: "Accounts of Chemical Research 54 (4), 849-860",
    href: "https://pubs.acs.org/doi/10.1021/acs.accounts.0c00785",
  },
];

const isArxivPreprint = (paper: Paper) => paper.venue.startsWith("arXiv:");

const comparePublications = (firstPaper: Paper, secondPaper: Paper) =>
  Number(secondPaper.date) - Number(firstPaper.date) ||
  Number(isArxivPreprint(secondPaper)) - Number(isArxivPreprint(firstPaper)) ||
  secondPaper.publishedOn.localeCompare(firstPaper.publishedOn);

const publicationsByYear = [...publications]
  .sort(comparePublications)
  .reduce<Array<{ year: string; papers: Paper[] }>>((groups, paper) => {
    const previousGroup = groups[groups.length - 1];

    if (!previousGroup || previousGroup.year !== paper.date) {
      groups.push({ year: paper.date, papers: [paper] });
      return groups;
    }

    previousGroup.papers.push(paper);
    return groups;
  }, []);

const publicationAuthorsByTitle: Record<string, string> = {
  "Automated discovery of quantum-enhanced telescopes": "Arlt, Krenn, Gu",
  "A Tensor-Algebraic No-Go Theorem for High-Dimensional Photonic Greenberger-Horne-Zeilinger States Discovered with AlphaProof Nexus": "Krenn, Firsching, Tsoukalas, Gajjala, Gu, Chaudhuri",
  "esQueranto: Differentiable Structured Quantum Light for Automated Scientific Discovery": "Armezzani, Jaouni, Lindgren, Arlt, Krenn, Gu",
  "Photonic realization of a subgraph extraction in a quantum random network": "Xia, Gu, Wang, Chen, Krenn, Lu, Zhu, Ma",
  "Automated discovery of high-probability heralded schemes for path-entangled states": "Armezzani, Lualdi, Gu, Kwiat, Krenn",
  "Designing physics experiments with artificial intelligence": "Klimesch, Arlt, Ruiz-Gonzalez, Rodríguez, Gu, Haslinger, Vischia, Haack, Drori, Adhikari, Arndt, Kagan, Heinrich, Krenn",
  "Publishing Physical Sciences in the Era of AI": "Ceriotti, Krenn, Lee, Marzari, Nachman, Pettee, von Lilienfeld",
  "Automated experimental design for high-probability entanglement generation": "Ruiz-Gonzalez, Krenn, Gu",
  "Philosophy of Autonomous Science: Ten Questions for the Coming Age of Artificial Scientists": "Krenn, Champion",
  "Meta-Designing Quantum Experiments with Language Models": "Arlt, Duan, Li, Xie, Wu, Krenn",
  "Neural surrogates for designing gravitational wave detectors": "Ruiz-Gonzalez, Arlt, Lehner, Berzins, Drori, Adhikari, Brandstetter, Krenn",
  "Analytical Fock Representation of Two-Mode Squeezing for Quantum Interference": "Gu, Ruiz-Gonzalez, Krenn",
  "Towards autonomous quantum physics research using LLM agents with access to intelligent tools": "Arlt, Gu, Krenn",
  "Automated Discovery of Non-local Photonic Gates": "Arlt, Krenn, Gu",
  "Automated discovery of high-dimensional multipartite entanglement with photons that never interacted": "Arlt, Krenn, Gu",
  "Quantum computing and artificial intelligence: status and perspectives": "Acampora, Ambainis, Ares, Banchi, Bhardwaj, Binosi, Briggs, Calarco, Dunjko, Eisert, Ezratty, Erker, Fedele, Gil-Fuster, Garttner, Granath, Heyl, Kerenidis, Klusch, Frisk Kockum, Kueng, Krenn, Lassig, Macaluso, Maniscalco, Marquardt, Michielsen, Munoz-Gil, Mussig, Poulsen Nautrup, van Nieuwenburg, Orus, Schmiedmayer, Schmitt, Slusallek, Vicentini, Weitenberg, Wilhelm",
  "Tutorial: Hong-Ou-Mandel interference with Structured Photons": "Jaouni, Gu, Krenn, D'Errico, Karimi",
  "Violation of Bell inequality with unentangled photons": "Wang, Hou, Qian, Chen, Krenn, Aspelmeyer, Zeilinger, Zhu, Ma",
  "Forecasting high-impact research topics via machine learning on evolving knowledge graphs": "Gu, Krenn",
  "Digital Discovery of Interferometric Gravitational Wave Detectors": "Krenn, Drori, Adhikari",
  "Discovering emergent connections in quantum physics research via dynamic word embeddings": "Frohnert, Gu, Krenn, van Nieuwenburg",
  "Predicting atmospheric turbulence for secure quantum communications in free space": "Jaouni, Scarfe, Bouchard, Krenn, Heshami, Di Colandrea, Karimi",
  "Generating interesting scientific ideas using knowledge graphs and LLMs: Evaluations with 100 research group leaders": "Gu, Krenn",
  "Automated discovery of experimental designs in super-resolution microscopy with XLuminA": "Rodriguez, Arlt, Moeckl, Krenn",
  "Entangling Independent Particles by Path Identity": "Wang, Hou, Qian, Chen, Krenn, Zhu, Ma",
  "Emulating Multiparticle Emitters with Pair-Sources: Digital Discovery of a Quantum Optics Building Block": "Arlt, Ruiz-Gonzalez, Krenn",
  "Virtual Reality for Understanding Artificial-Intelligence-driven Scientific Discovery with an Application in Quantum Optics": "Schmidt, Arlt, Ruiz-Gonzalez, Gu, Rodriguez, Krenn",
  "Quantum interference between distant creation processes": "Pseiner, Erhard, Krenn",
  "Deep Quantum Graph Dreaming: Deciphering Neural Network Insights into Quantum Experiments": "Jaouni, Arlt, Ruiz-Gonzalez, Karimi, Gu, Krenn",
  "Experimental Solutions to the High-Dimensional Mean King's Problem": "Jaouni, Gao, Arlt, Krenn, Karimi",
  "Digital Discovery of 100 diverse Quantum Experiments with PyTheus": "Ruiz-Gonzalez, Arlt, Petermann, Sayyad, Jaouni, Karimi, Tischler, Gu, Krenn",
  "Forecasting the future of artificial intelligence with machine learning-based link prediction in an exponentially growing knowledge network": "Krenn, Buffoni, Coutinho, Eppel, Foster, Gritsevskiy, Lee, Lu, Moutinho, Sanjabi, Sonthalia, Tran, Valente, Xie, Yu, Kopp",
  "Roadmap on structured waves": "Bliokh, Karimi, Padgett, Alonso, Dennis, Dudley, Forbes, Zahedpour, Hancock, Milchberg, Rotter, Nori, Ozdemir, Bender, Cao, Corkum, Hernandez-Garcia, Ren, Kivshar, Silveirinha, Engheta, Rauschenbeutel, Schneeweiss, Volz, Leykam, Smirnova, Rong, Wang, Hasman, Picardi, Zayats, Rodriguez-Fortuno, Yang, Ren, Khanikaev, Alu, Brasselet, Shats, Verbeeck, Schattschneider, Sarenac, Cory, Pushin, Birk, Gorlach, Kaminer, Cardano, Marrucci, Krenn, Marquardt",
  "Recent advances in the self-referencing embedded strings (SELFIES) library": "Lo, Pollice, Nigam, White, Krenn, Aspuru-Guzik",
  "Multiphoton non-local quantum interference controlled by an undetected photon": "Qian, Wang, Chen, Hou, Krenn, Zhu, Ma",
  "On-chip quantum interference between the origins of a multi-photon state": "Feng, Zhang, Liu, Cheng, Guo, Dai, Guo, Krenn, Ren",
  "Artificial Intelligence and Machine Learning for Quantum Technologies": "Krenn, Landgraf, Foesel, Marquardt",
  "SELFIES and the future of molecular string representations": "Krenn, Ai, Barthel, Carson, Frei, Frey, Friederich, Gaudin, Gayle, Jablonka, Lameiro, Lemm, Lo, Moosavi, Napoles-Duarte, Nigam, Pollice, Rajan, Schatzschneider, Schwaller, Skreta, Smit, Strieth-Kalthoff, Sun, Tom, von Rudorff, Wang, White, Young, Yu, Aspuru-Guzik",
  "On scientific understanding with artificial intelligence": "Krenn, Pollice, Guo, Aldeghi, Cervera-Lierta, Friederich, dos Passos Gomes, Haese, Jinich, Nigam, Yao, Aspuru-Guzik",
  "Design of quantum optical experiments with logic artificial intelligence": "Cervera-Lierta, Krenn, Aspuru-Guzik",
  "Curiosity in exploring chemical spaces: intrinsic rewards for molecular reinforcement learning": "Thiede, Krenn, Nigam, Aspuru-Guzik",
  "Quantum indistinguishability by path identity and with undetected photons": "Hochrainer, Lahiri, Erhard, Krenn, Zeilinger",
  "Learning interpretable representations of entanglement in quantum optics experiments using deep generative models": "Flam-Shepherd, Wu, Gu, Cervera-Lierta, Krenn, Aspuru-Guzik",
  "Experimental high-dimensional Greenberger-Horne-Zeilinger entanglement with superconducting transmon qutrits": "Cervera-Lierta, Krenn, Aspuru-Guzik, Galda",
  "Quantum Optical Experiments Modeled by Long Short-Term Memory": "Adler, Erhard, Krenn, Brandstetter, Kofler, Hochreiter",
  "Conceptual understanding through efficient automated design of quantum optical experiments": "Krenn, Kottmann, Tischler, Aspuru-Guzik",
  "Deep Molecular Dreaming: Inverse machine learning for de-novo molecular design and interpretability with surjective representations": "Shen, Krenn, Eppel, Aspuru-Guzik",
  "Quantum Computer-Aided design of Quantum Optics Hardware": "Kottmann, Krenn, Kyaw, Alperin-Lea, Aspuru-Guzik",
  "Scientific intuition inspired by machine learning-generated hypotheses": "Friederich, Krenn, Tamblyn, Aspuru-Guzik",
  "Beyond generative models: superfast traversal, optimization, novelty, exploration and discovery (STONED) algorithm for molecules using SELFIES": "Nigam, Pollice, Krenn, dos Passos Gomes, Aspuru-Guzik",
  "Data-Driven Strategies for Accelerated Materials Design": "Pollice, dos Passos Gomes, Aldeghi, Hickman, Krenn, Lavigne, Lindner-D'Addario, Nigam, Ser, Yao, Aspuru-Guzik",
};

const renderPublicationVenue = (paper: Paper) => {
  const arxivMatch = paper.venue.match(/^arXiv:(.+)$/);

  if (arxivMatch) {
    return <>arXiv preprint {paper.venue}</>;
  }

  const acceptedMatch = paper.venue.match(/^(.+?)\s+\((accepted)\)$/);

  if (acceptedMatch) {
    return (
      <>
        <cite className="publication-journal">{acceptedMatch[1]}</cite> ({acceptedMatch[2]}) ({paper.date})
      </>
    );
  }

  const journalMatch = paper.venue.match(/^(.+?)\s+(\d+)(?:\s+\(([^)]+)\))?,\s*(.+)$/);

  if (!journalMatch) {
    return (
      <>
        {paper.venue} ({paper.date})
      </>
    );
  }

  const [, journal, issue, volume, pages] = journalMatch;

  return (
    <>
      <cite className="publication-journal">{journal}</cite>{" "}
      <strong className="publication-number">{issue}</strong>
      {volume ? (
        <>
          {" "}
          ({volume})
        </>
      ) : null}
      , {pages} ({paper.date})
    </>
  );
};

const githubProjects: Project[] = [
  {
    name: "PyTheus",
    stars: 194,
    description: "Inverse-design framework for quantum optical experiments.",
    href: "https://github.com/artificial-scientist-lab/PyTheus",
  },
  {
    name: "FutureOfAIviaAI",
    stars: 83,
    description: "Predicting the future of AI research using network prediction.",
    href: "https://github.com/artificial-scientist-lab/FutureOfAIviaAI",
  },
  {
    name: "XLuminA",
    stars: 57,
    description: "Auto-differentiating discovery framework for super-resolution microscopy.",
    href: "https://github.com/artificial-scientist-lab/XLuminA",
  },
  {
    name: "Impact4Cast",
    stars: 48,
    description: "Forecasting high-impact research topics from evolving knowledge graphs.",
    href: "https://github.com/artificial-scientist-lab/Impact4Cast",
  },
  {
    name: "SciMuse",
    stars: 33,
    description: "LLM + knowledge graph pipeline for scientific idea generation.",
    href: "https://github.com/artificial-scientist-lab/SciMuse",
  },
  {
    name: "GWDetectorZoo",
    stars: 25,
    description: "AI-driven exploration of gravitational wave detector designs.",
    href: "https://github.com/artificial-scientist-lab/GWDetectorZoo",
  },
  {
    name: "Differometor",
    stars: 14,
    description: "Differentiable interferometer simulator for detector design.",
    href: "https://github.com/artificial-scientist-lab/Differometor",
  },
  {
    name: "ai-mandel",
    stars: 11,
    description: "Prototype AI physicist with LLM agents and domain tools.",
    href: "https://github.com/artificial-scientist-lab/ai-mandel",
  },
];

const coreChallenges: CoreChallenge[] = [
  {
    sectionId: "research-ai-designed-experiments",
    title: "AI-designed experiments",
    text: "Experiments are our windows to the universe. Yet, the space of all possible experiments is enormously large. Did humans already find all useful experiments, or are there yet undiscovered but exceptional experimental ideas that can lead to new ways to explore the world?",
    image: {
      src: "/research/ai-designed-experiments-workflow.webp",
      alt: "Diagram showing a workflow for AI-designed experiments with search space, physics simulator, objective function, and AI exploration.",
      width: 1180,
      height: 637,
    },
    researchDetails: {
      beforeImage: (
        <>
          <p>
            Experiments are our windows to the universe. Yet, the space of all possible experiments is enormously
            large. Did humans already find all useful experiments, or are there yet undiscovered but exceptional
            experimental ideas that can lead to new ways to explore the world?
          </p>
          <p>
            We can split this question into four pillars: extremely large and complex search spaces, fast and
            reliable simulators, meaningful objective functions, and clever AI-exploration algorithms.
          </p>
          <p>
            We discuss these pillars in our Nature review:{" "}
            <a
              href="https://www.nature.com/articles/s41586-026-10898-6"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Designing physics experiments with artificial intelligence
            </a>
            .
          </p>
        </>
      ),
      afterImage: (
        <>
          <p>
            <strong>AI-designed Quantum Experiments: </strong>
            We started using AI for the design of physics experiments in 2014, published in{" "}
            <a
              href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.116.090405"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              2016
            </a>
            , where our first program Melvin discovered numerous new experiments for high-dimensional multipartite
            quantum entanglement, several of which were later built in laboratories:{" "}
            <a
              href="https://www.nature.com/articles/s41566-018-0257-6"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Nature Photonics 2018
            </a>
            ,{" "}
            <a
              href="https://www.nature.com/articles/nphoton.2016.12"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Nature Photonics 2016
            </a>
            , and{" "}
            <a
              href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.119.180510"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Phys. Rev. Lett. 2017
            </a>
            . These solutions contained surprising results, and we were able to conceptually understand several of
            them, for example an entirely new way to create photonic quantum entanglement, denoted as{" "}
            <a
              href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.118.080401"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Entanglement by Path Identity
            </a>
            , as well as a{" "}
            <a
              href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.119.240403"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              new bridge between quantum optics and graph theory
            </a>{" "}
            that led to the{" "}
            <a
              href="https://www.pnas.org/doi/10.1073/pnas.1815884116"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              discovery of new interference effects
            </a>
            .
          </p>
          <p>
            Since then we have developed many further methods.{" "}
            <a
              href="https://quantum-journal.org/papers/q-2023-12-12-1204/"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              PyTheus
            </a>{" "}
            (spearheaded by Carlos Ruiz González and Sören Arlt) is an algorithm for designing vastly
            diverse quantum experiments, for quantum state generation, the
            design of single- and multi-photon transformations, and new communication protocols. One surprising new
            discovery, a new way to entangle independent photons, has been experimentally implemented by the
            experimental group of Xiaosong Ma in Nanjing, China, a former PhD colleague of Mario from Anton
            Zeilinger&apos;s lab:{" "}
            <a
              href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.133.233601"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Phys. Rev. Lett. 2024
            </a>
            .
          </p>
          <p>
            <strong>AI-designed microscopes: </strong>
            Driven by human ingenuity and creativity, the discovery of super-resolution techniques, which circumvent
            the classical diffraction limit of light, represents a leap in optical microscopy. However, the vast
            space of possible experimental configurations suggests that some powerful concepts and techniques might
            not have been discovered yet, and might never be discovered through a direct human design approach.
            AI-based exploration techniques could therefore provide enormous benefits by exploring this space in a
            fast, unbiased way. We developed{" "}
            <a
              href="https://www.nature.com/articles/s41467-024-54696-y"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              XLuminA
            </a>{" "}
            (spearheaded by Carla Rodriguez), an open-source computational framework built with JAX, a
            high-performance computing library for Python. XLuminA speeds up simulation by four orders of
            magnitude, allowing us to explore the space of possible microscope concepts much faster than before.
          </p>
          <p>
            <strong>AI-designed Gravitational Wave Detectors: </strong>
            Gravitational waves are created by some of the most extreme events in the universe, such as the
            collision of black holes or the explosion of stars. These ripples of space-time then propagate through
            space towards Earth. When they reach us, they are extremely faint signals. It took 100 years since
            their prediction by Einstein to detect them. That became possible in 2016 through the international
            LIGO collaboration. The experiment built by LIGO is an interferometric system based on
            Michelson&apos;s interferometer, designed by ingenious human scientists. The question is: did humans
            find the best way to measure gravitational waves, or are there practical new experiments that are
            significantly more sensitive? Together with Rana Adhikari and Yehonathan Drori from the Caltech LIGO
            Lab, we are exploring this question using AI. We discovered more than 50 blueprints that, at
            least theoretically,{" "}
            <a
              href="https://journals.aps.org/prx/abstract/10.1103/PhysRevX.15.021012"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              outperform the best previous setups
            </a>
            . We spent months exploring the best-performing solutions, and while we were able to extract simple
            conceptual cores from some of them, we were unable to understand the big picture behind most of the
            solutions. This indicates an important challenge for the future of AI-driven scientific discovery.
          </p>
          <p>
            Similar to the microscopy case, we took the original simulator for gravitational-wave optics, Finesse,
            developed by Andreas Freise&apos;s group, and reproduced its crucial core in JAX, which provided an
            enormous speed-up. The simulator,{" "}
            <a
              href="https://github.com/artificial-scientist-lab/Differometor"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Differometor
            </a>
            , was developed by Jonathan Klimesch.
          </p>
        </>
      ),
    },
    links: [
      {
        label: "Digital Discovery of 100 diverse Quantum Experiments with PyTheus (2023)",
        href: "https://quantum-journal.org/papers/q-2023-12-12-1204/",
      },
      {
        label: "Automated discovery of experimental designs in super-resolution microscopy with XLuminA (2024)",
        href: "https://www.nature.com/articles/s41467-024-54696-y",
      },
      {
        label: "Digital Discovery of Interferometric Gravitational Wave Detectors (2025)",
        href: "https://journals.aps.org/prx/abstract/10.1103/PhysRevX.15.021012",
      },
      {
        label: "Designing physics experiments with artificial intelligence (2026)",
        href: "https://www.nature.com/articles/s41586-026-10898-6",
      },
    ],
  },
  {
    sectionId: "research-understanding-ai-solutions",
    title: "Understanding AI-solutions",
    text: "If an AI discovers solutions that outperform all human solutions, it must contain new tricks and ideas that we could learn from. Here are a few examples where this worked and where we made progress in understanding the underlying principles.",
    image: {
      src: "/research/understanding-ai-solutions-metadesign.webp",
      alt: "Diagram showing meta-designing a class of experiments with synthetic data, a language model, and generated general rules for designing experiments of arbitrary size.",
      width: 3060,
      height: 1020,
    },
    researchDetails: {
      beforeImage: (
        <p>
          If an AI discovers solutions that outperform all human solutions, it must contain new tricks and ideas
          that we could learn from. As scientists, we want to understand these new tricks and concepts
          discovered by the machine.
        </p>
      ),
      afterImage: (
        <>
          <p>
            The first time we faced this problem was in a case where our algorithm{" "}
            <a
              href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.116.090405"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Melvin
            </a>{" "}
            discovered new high-dimensional multipartite entangled systems that seemed to be more strongly entangled
            than previously thought possible. After analyzing the solutions for weeks, we found that it had discovered an entirely new
            way to generate quantum entanglement in photonics. We described this technique as{" "}
            <a
              href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.118.080401"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Entanglement by Path Identity
            </a>
            . In another instance, we investigated entanglement generation with{" "}
            <a
              href="https://quantum-journal.org/papers/q-2023-12-12-1204/"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              PyTheus
            </a>
            . We discovered that PyTheus invented a new trick to generate high-dimensional entanglement: it
            discovered a structure resembling a probabilistic multi-photon emitter just by building two-photon
            emitters. When we understood this technique, we were immediately able to generalize it to other
            situations. This new principle, spearheaded by Sören Arlt, was published as{" "}
            <a
              href="https://iopscience.iop.org/article/10.1088/2058-9565/ad904f/meta"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Emulating multiparticle emitters with pair-sources: digital discovery of a quantum optics building block
            </a>
            .
          </p>
          <p>
            A crucial step is the idea of{" "}
            <a
              href="https://www.nature.com/articles/s42256-025-01153-0"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Meta-Design
            </a>{" "}
            (see the figure above, pioneered by Sören Arlt). Here, instead of designing solutions for
            individual questions and trying to understand them afterwards, we trained a language model that
            produces Python code. The resulting Python code solves whole classes of questions at once. Instead of
            having to analyze each solution independently, we can inspect the generated Python code, which contains
            the main principle of a generalizable solution.
          </p>
        </>
      ),
    },
    links: [
      {
        label: "Meta-designing quantum experiments with language models (2026)",
        href: "https://www.nature.com/articles/s42256-025-01153-0",
      },
      {
        label: "Emulating multiparticle emitters with pair-sources: digital discovery of a quantum optics building block (2025)",
        href: "https://iopscience.iop.org/article/10.1088/2058-9565/ad904f/meta",
      },
    ],
  },
  {
    sectionId: "research-scientific-ideas-from-ai",
    title: "Scientific Ideas from AI",
    text: "How can we use millions of scientific papers to create personalized, interesting, and high-impact ideas?",
    image: {
      src: "/research/scientific-ideas-from-ai-scimuse.webp",
      alt: "SciMuse diagram showing contributions from a large-scale knowledge graph, personalized research suggestions, expert evaluation, and scientific-interest prediction.",
      width: 1094,
      height: 714,
      figureClassName: "challenge-figure-compact",
    },
    researchDetails: {
      afterImage: (
        <>
          <p>
            Inspired by the work of computational sociologists and network theorists, for example James Evans,
            Jacob Foster, Albert-Laszlo Barabasi, and many others, who showed how to compress information from
            millions of scientific papers into knowledge graphs and make quantitative statements about the research
            community as a whole, we aimed to do the same for quantum physics. Thus, in 2020, we
            developed{" "}
            <a
              href="https://www.pnas.org/doi/10.1073/pnas.1914370116"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              SemNet
            </a>
            , where we built a knowledge graph for quantum physics based on 650,000 papers written over 100 years.
            This evolving knowledge graph allowed us to predict what researchers will work on in the future, based
            on what they worked on in the past. The predictive performance was surprisingly high. Three years later,
            we ran an AI competition called{" "}
            <a
              href="https://www.nature.com/articles/s42256-023-00735-0"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Science4Cast
            </a>{" "}
            on a closely related topic, the prediction of new topic combinations from a knowledge graph, with
            similarly strong predictive performance.
          </p>
          <p>
            An important question is whether one can also predict which research directions that have never been
            investigated before will be of high impact in the future. For that, spearheaded by Xuemei Gu, we
            developed{" "}
            <a
              href="https://iopscience.iop.org/article/10.1088/2632-2153/add6ef"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Impact4Cast
            </a>
            , a knowledge-graph system augmented with citation information, which uses supervised neural networks
            to predict which future works will have high impact.
          </p>
          <p>
            Ultimately, we are interested in whether these predictions could actually be useful. For that, we
            launched the project{" "}
            <a
              href="https://www.pnas.org/doi/10.1073/pnas.2611349123"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              SciMuse
            </a>
            : we performed a large-scale interdisciplinary evaluation of research ideas generated using connections
            between knowledge graphs and LLMs and evaluated them with more than 100 research group leaders in the
            Max Planck Society. Doing so produced a dataset of more than 4,500 human-expert-evaluated research
            ideas, which we can use to predict the interest level of an idea before it is even fully defined. This
            will be a crucial capability of future artificial scientists.
          </p>
        </>
      ),
    },
    links: [
      {
        label: "Forecasting the future of artificial intelligence with machine learning-based link prediction in an exponentially growing knowledge network (2023)",
        href: "https://www.nature.com/articles/s42256-023-00735-0",
      },
      {
        label: "Forecasting high-impact research topics via machine learning on evolving knowledge graphs (2025)",
        href: "https://iopscience.iop.org/article/10.1088/2632-2153/add6ef",
      },
      {
        label: "Generating interesting scientific ideas using knowledge graphs and LLMs: Evaluations with 100 research group leaders (2026)",
        href: "https://www.pnas.org/doi/10.1073/pnas.2611349123",
      },
    ],
  },
  {
    sectionId: "research-autonomous-science-and-philosophical-implications",
    title: "Autonomous Science and Philosophical Implications",
    text: "How can we develop curious and creative artificial scientists, and what are the epistemic consequences, for example for scientific understanding?",
    image: {
      src: "/research/autonomous-science-aimandel.webp",
      alt: "Illustration related to autonomous science and philosophical implications in the Artificial Scientist Lab.",
      width: 961,
      height: 787,
      figureClassName: "challenge-figure-compact",
    },
    researchDetails: {
      afterImage: (
        <>
          <p>
            We have developed{" "}
            <a
              href="https://arxiv.org/abs/2511.11752"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              AI-Mandel
            </a>
            , an agent system that can autonomously generate scientific ideas and then execute these ideas using
            intelligent tools such as PyTheus. To demonstrate that it works, we used two outputs of AI-Mandel and
            wrote scientific papers about their results:{" "}
            <a
              href="https://arxiv.org/abs/2511.04648"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Automated Discovery of Non-local Photonic Gates
            </a>{" "}
            and{" "}
            <a
              href="https://arxiv.org/abs/2510.10707"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Automated discovery of high-dimensional multipartite entanglement with photons that never interacted
            </a>
            .
          </p>
          <p>
            The quest to create artificial scientists comes with important questions about science itself. For
            example, what should we do if we can no longer understand AI-generated solutions? What does it even
            mean to &quot;understand&quot; in a scientific context? Addressing this question, we wrote a perspective paper
            called{" "}
            <a
              href="https://www.nature.com/articles/s42254-022-00518-3"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              On scientific understanding with artificial intelligence
            </a>
            , based on dozens of comments from domain experts in biology, chemistry, physics, and AI research.
            Specifically, the paper classifies algorithms into three categories, Computational Microscope,
            Artificial Muse, and Agent of Understanding, and shows how AI can extend scientific understanding.
          </p>
          <p>
            Most recently, in{" "}
            <a
              href="https://www.amacad.org/publication/daedalus/philosophy-autonomous-science-ten-questions-coming-age-artificial-scientists"
              target="_blank"
              rel="noreferrer"
              className="challenge-inline-link"
            >
              Philosophy of Autonomous Science: Ten Questions for the Coming Age of Artificial Scientists
            </a>
            , we argue that the move from powerful AI tools to autonomous scientists is not only a technical
            challenge, but also a philosophical and conceptual one. The Philosophy of Autonomous Science (PAS)
            program asks how core epistemic aims such as understanding, curiosity, surprise, interest, creativity,
            and novelty can be translated into computable, nonanthropocentric objectives for artificial scientists.
            Drawing on our research experience, we outline ten questions for PAS and invite philosophers,
            scientists, and AI researchers to shape the principles for safe and successful autonomous scientific
            discovery.
          </p>
        </>
      ),
    },
    links: [
      {
        label: "Towards autonomous quantum physics research using LLM agents with access to intelligent tools (2025)",
        href: "https://arxiv.org/abs/2511.11752",
      },
      {
        label: "On scientific understanding with artificial intelligence (2022)",
        href: "https://www.nature.com/articles/s42254-022-00518-3",
      },
      {
        label: "Philosophy of Autonomous Science: Ten Questions for the Coming Age of Artificial Scientists (2026)",
        href: "https://www.amacad.org/publication/daedalus/philosophy-autonomous-science-ten-questions-coming-age-artificial-scientists",
      },
    ],
  },
];

const positionCallUrl = "/positions/Call_ASL.pdf";
const cookieConsentStorageKey = "asl_cookie_consent_v1";
const cookieConsentMaxAgeMs = 1000 * 60 * 60 * 24 * 180;
const newsDateSortValue = (date: string) => {
  const [day, month, year] = date.split(".");
  return Number(`${year}${month}${day}`);
};

const newsItems: NewsItem[] = [
  {
    date: "15.12.2026",
    content: (
      <>
        <span className="block">
          New preprint:{" "}
          <a
            href="https://arxiv.org/abs/2612.22914"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>Automated discovery of quantum-enhanced telescopes</strong>
          </a>
          .
        </span>
        <span className="mt-3 block">
          The diameter of a telescope’s aperture limits how much detail it can resolve. When we
          combine the light from two telescopes using interferometry, the farther apart they
          are, the finer the details we can resolve. Their separation can be many times the
          diameter of either aperture, but we lose photons when we transmit light over long
          distances. Quantum technology can help. Which quantum resources work best?
        </span>
        <span className="mt-3 block">
          Our AI found new designs, and it took us quite a bit of work to understand what the
          machine was showing us. By placing <strong>local squeezers</strong> just before the
          detectors, we can learn about the relative phase of the starlight even from events
          we would otherwise discard. When the two telescopes share a single auxiliary photon,
          passive measurements can extract at most 50% of the available phase information per
          received stellar photon. Under ideal conditions, our design reaches 72.1%.
        </span>
        <span className="mt-3 block">
          This is another example of how the{" "}
          <a
            href="https://www.nature.com/articles/s41586-026-10898-6"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            automated discovery of physics experiments
          </a>{" "}
          can lead us to physical principles we can understand.
        </span>
      </>
    ),
  },
  {
    date: "01.12.2026",
    content: (
      <>
        Welcome Harsh Solanki to the Artificial Scientist Lab as a PhD student! Harsh will
        explore how to ask new questions to the universe. Much success with your PhD!
      </>
    ),
  },
  {
    date: "20.11.2026",
    content: (
      <>
        New preprint published:{" "}
        <a
          href="https://arxiv.org/abs/2611.26300"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>
            A Tensor-Algebraic No-Go Theorem for High-Dimensional Photonic
            Greenberger-Horne-Zeilinger States Discovered with AlphaProof Nexus
          </strong>
        </a>
        . In collaboration with researchers at DeepMind, we formulated a question in quantum
        physics about the generation of high-dimensional GHZ states and solved the first large
        special case with AlphaProof Nexus. We digested the machine-generated Lean proof and
        explain its background, the proof itself, and its connection to quantum physics.
      </>
    ),
  },
  {
    date: "12.11.2026",
    content: (
      <>
        Very happy that{" "}
        <a
          href="https://www.pnas.org/doi/10.1073/pnas.2611349123"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>SciMuse</strong>
        </a>{" "}
        is finally out in <em>PNAS</em>. Spearheaded by Xuemei Gu, we developed a method to
        generate new personalized scientific ideas and evaluated them with more than 100 research
        group leaders at Max Planck Institutes in Germany, across fields from physics, chemistry,
        and biology to the humanities. To the best of our knowledge, this is by far the largest
        evaluation of AI-generated ideas by top scientific experts. In addition, we showed that
        scientific interest can be predicted by supervised neural networks and ranked zero-shot by
        LLMs. Personally, this is an important contribution to the interplay of{" "}
        <strong>AI and scientific creativity</strong>.
      </>
    ),
  },
  {
    date: "02.10.2026",
    content: (
      <>
        <span className="block">
          New preprint:{" "}
          <a
            href="https://arxiv.org/abs/2610.00750"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            esQueranto: Differentiable Structured Quantum Light for Automated Scientific Discovery
          </a>{" "}
          by Marcello, Tareq, Pontus, Sören, and Xuemei.
        </span>
        <span className="mt-3 block">
          It moves towards the idea of <strong>foundational simulators</strong> described in our{" "}
          <a
            href="https://www.nature.com/articles/s41586-026-10898-6"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <em>Nature</em> manuscript
          </a>
          . In this case, we created a simulator that combines quantum optics in the Fock
          representation with spatial mode beam propagation. While this seems like a trivial
          connection, it turns out to be quite tricky.
        </span>
        <span className="mt-3 block">
          Spatial modes change during propagation (e.g., through lenses or free space; think of
          the ABCD formalism), which means that photons that occupy orthogonal modes at the
          beginning can end up in partially indistinguishable modes, with dramatic consequences
          for quantum interference.
        </span>
        <span className="mt-3 block">
          For me, this showed that even combining rather standard optical physics requires new,
          <strong>nontrivial physical representations</strong>. If one succeeds, AI exploration models can
          discover new inventions that combine effects from two worlds simultaneously. In the
          outlook, we already hint at what comes next.
        </span>
      </>
    ),
  },
  {
    date: "16.09.2026",
    content: (
      <>
        Congratulations Dr. Carlos Ruiz-Gonzales for successfully defending the PhD and thereby
        being the first PhD graduate from the Artificial Scientist Lab!! His thesis:{" "}
        <a
          href="/theses/carlos-ruiz-gonzalez-phd-thesis.pdf"
          download="carlos-ruiz-gonzalez-phd-thesis.pdf"
          className="challenge-inline-link"
        >
          Automated experimental design with highly parameterized ansätze
        </a>
        .
      </>
    ),
  },
  {
    date: "11.09.2026",
    content: (
      <>
        Our work on surrogate models for gravitational wave detector design has been published in{" "}
        <a
          href="https://iopscience.iop.org/article/10.1088/2632-2153/ae9de9/meta"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <em>Machine Learning: Science and Technology</em>
        </a>
        . Congratulations, Carlos!
      </>
    ),
  },
  {
    date: "07.09.2026",
    content: (
      <>
        <span className="block">
          <strong>!!!</strong> Our Review in <strong><em>Nature</em></strong> just got published on{" "}
          <a
            href="https://www.nature.com/articles/s41586-026-10898-6"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            &quot;Designing physics experiments with artificial intelligence&quot;
          </a>
          .
        </span>
        <span className="mt-3 block">
          Experiments are <strong>our way to ask questions to the Universe</strong>. Using AI, we
          have now enormously powerful techniques to find new questions that are too unintuitive
          and &quot;weird&quot; for humans to find based on their experience and intuition. AI,
          however, can explore the space of all possibilities in a completely different way, and
          thus can discover very different solutions. We overview this ability in vastly diverse
          fields of physics: <strong>quantum optics</strong>,{" "}
          <strong>light &amp; electron microscopy</strong>,{" "}
          <strong>gravitational wave physics</strong>, <strong>plasma physics</strong>,{" "}
          <strong>high-energy physics</strong>, <strong>neutrino physics</strong>,{" "}
          <strong>matter wave physics</strong>.
        </span>
        <span className="mt-3 block">
          For me this is very special:{" "}
          <a
            href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.116.090405"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            12 years after building the first automated design algorithms in quantum experiments
          </a>
          , being able to overview the development of the field with my group and friends was an
          exciting opportunity.
        </span>
        <span className="mt-3 block">
          Thank you so much to <strong>Jonathan Klimesch</strong> for spearheading this! Thanks a
          lot to Sören Arlt, Carlos Ruiz-Gonzalez, Carla Rodríguez, Xuemei Gu, Philipp Haslinger,
          Pietro Vischia, Christian Haack, Yehonathan Drori, Rana Adhikari, Markus Arndt, Michael
          Kagan, Lukas Heinrich for helping develop this Review, bringing insights from so many
          different directions of physics. So excited about what will happen in the next years!
        </span>
        <span className="mt-3 block">
          This Nature Review also describes precisely what our next-frontier AI-startup{" "}
          <a
            href="https://feyer.ai/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>Feyer</strong>
          </a>{" "}
          aims for: <strong>Using advanced AI to discover new hardware in the high-tech domain</strong>{" "}
          (optics, electronics, chips, advanced measurements) &mdash; basically AI for industrial
          inventions!
        </span>
      </>
    ),
  },
  {
    date: "01.09.2026",
    content: (
      <>
        Welcome Shubhang Dadhich to the Artificial Scientist Lab, and much success with your PhD!
      </>
    ),
  },
  {
    date: "15.08.2026",
    content: (
      <>
        New paper preprint{" "}
        <a
          href="https://arxiv.org/abs/2608.10663"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Photonic realization of a subgraph extraction in a quantum random network</strong>
        </a>
        , an experimental work by the group of Xiaosong Ma. The paper history goes back to 2019,
        when Xiaosong was excited about quantum networks, and we have seen that our very first{" "}
        <a
          href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.116.090405"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          AI-design algorithm Melvin
        </a>{" "}
        has produced an experimental setup that has precisely the properties Xiaosong wanted to
        see. It took then an astonishing seven years to build the setup and see these interesting
        properties of{" "}
        <a
          href="https://www.nature.com/articles/nphys1665"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          quantum random networks
        </a>
        .
      </>
    ),
  },
  {
    date: "30.07.2026",
    content: (
      <>
        New paper preprint{" "}
        <a
          href="https://arxiv.org/abs/2607.25501"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Automated discovery of high-probability heralded schemes for path-entangled states</strong>
        </a>
        , where we present several experimental schemes for the generation of NOON states with
        exponentially larger heralding efficiency. This is the first paper of our new PhD student
        in our group, Marcello Armezzani, and was a collaboration with the group of the pioneering
        quantum experimentalist Paul Kwiat.
      </>
    ),
  },
  {
    date: "23.07.2026",
    content: (
      <>
        We are very excited that our NeurIPS competition{" "}
        <a
          href="https://www.learn2design2026.com/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Learn2Design</strong>
        </a>{" "}
        has been accepted! The goal: develop new optimization and exploration algorithms for
        extremely complex search spaces in physics. The solutions will likely be immediately
        applicable to many questions in the design of new physics experiments&mdash;and will help
        us find new questions to ask the Universe. We thank{" "}
        <a
          href="https://www.sprind.org/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>SPRIND</strong>
        </a>{" "}
        for sponsoring the competition with &euro;25,000 in prize money. It is great to work on
        this with{" "}
        <a
          href="https://www.linkedin.com/in/jonathan-klimesch-bb78a0136/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Jonathan Klimesch</strong>
        </a>
        ,{" "}
        <a
          href="https://www.linkedin.com/in/laurin-sefa-39b639315/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Laurin Sefa</strong>
        </a>
        ,{" "}
        <a
          href="https://www.linkedin.com/in/sohambasu07/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Soham Basu</strong>
        </a>
        ,{" "}
        <a
          href="https://www.linkedin.com/in/shanmugapriya-ks-634990199/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Shanmugapriya KS</strong>
        </a>
        ,{" "}
        <a
          href="https://www.linkedin.com/in/s%C3%B6ren-arlt-862348186/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>S&ouml;ren Arlt</strong>
        </a>
        ,{" "}
        <a
          href="https://www.linkedin.com/in/xuemei-gu-11a51888/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Xuemei Gu</strong>
        </a>
        ,{" "}
        <a
          href="https://www.linkedin.com/in/thomas-christie-07a6a6147/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Thomas Christie</strong>
        </a>
        ,{" "}
        <a
          href="https://www.linkedin.com/in/colin-doumont/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Colin Doumont</strong>
        </a>
        , Andreas Freise,{" "}
        <a
          href="https://www.linkedin.com/in/rana-adhikari-26bb73165/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Rana Adhikari</strong>
        </a>
        , and{" "}
        <a
          href="https://www.linkedin.com/in/philipp-hennig-635832278/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>Philipp Hennig</strong>
        </a>
        .
      </>
    ),
  },
  {
    date: "20.07.2026",
    content: (
      <>
        <span className="block">
          We &mdash;{" "}
          <a
            href="https://www.linkedin.com/in/jonathan-klimesch-bb78a0136/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>Jonathan</strong>
          </a>
          ,{" "}
          <a
            href="https://www.linkedin.com/in/s%C3%B6ren-arlt-862348186/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>S&ouml;ren</strong>
          </a>
          {" "}and Mario &mdash; created a Spin-Off from the Artificial Scientist Lab:{" "}
          <a
            href="https://www.linkedin.com/company/feyer/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>Feyer</strong>
          </a>{" "}
          (
          <a
            href="https://www.feyer.ai/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            feyer.ai
          </a>
          ), an AI lab for automated innovation in crazy new industrial hardware, and received
          &euro;3 million in non-dilutive funding through the Next Frontier AI Challenge by{" "}
          <a
            href="https://www.linkedin.com/company/sprind/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>SPRIND &ndash; Bundesagentur f&uuml;r Sprunginnovationen</strong>
          </a>{" "}
          (Stage 1: one of 10 teams selected from 530 competitors, &euro;3M/6 months; next: Stage 2:
          &euro;8M/8 months and Stage 3: &euro;15.5M/9 months. SPRIND&apos;s goal: several unicorns in
          24 months).
        </span>
        <span className="mt-3 block">
          For more than ten years, we have been developing AI systems that autonomously design new
          physical experiments and technologies for basic research&mdash;ranging from quantum
          systems and novel microscopes to gravitational-wave detectors. With Feyer, we are
          bringing this technology into industrial applications. We aim to become a key driver of
          unexpected hardware innovations in the European high-tech sector&mdash;spanning
          everything from laser, quantum, and microscopy technologies to microchip production and
          new solutions for the energy sector.
        </span>
        <span className="mt-3 block">
          This is especially exciting for me as a group leader and supervisor. S&ouml;ren (our CTO)
          was my first PhD student, and even before his defense, he co-founded a company. Jonathan
          (our CEO) decided after just one year of his PhD that this AI technology could have an
          enormous impact on society and the economy&mdash;and that it was time to get things done.
        </span>
        <span className="mt-3 block">
          Very thankful to{" "}
          <a
            href="https://www.linkedin.com/company/sprind/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>SPRIND</strong>
          </a>{" "}
          for organizing this wild competition aimed at creating European unicorn-level frontier
          AI labs, and to{" "}
          <a
            href="https://www.linkedin.com/company/cybervalley/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>Cyber Valley</strong>
          </a>
          ,{" "}
          <a
            href="https://www.linkedin.com/company/tuebingen-ai/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>T&uuml;bingen AI Center</strong>
          </a>
          , and{" "}
          <a
            href="https://www.linkedin.com/company/eberhard-karls-universit-t-t-bingen/"
            target="_blank"
            rel="noreferrer"
            className="challenge-inline-link"
          >
            <strong>University of T&uuml;bingen</strong>
          </a>{" "}
          for their support.
        </span>
      </>
    ),
  },
  {
    date: "21.05.2026",
    content: (
      <>
        Mario, in collaboration with philosopher{" "}
        <a
          href="https://liminal-learner.github.io/champion/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          Heather Champion
        </a>
        , has contributed to the Daedalus special issue on{" "}
        <a
          href="https://www.amacad.org/daedalus/ai-science-what-is-the-future-of-discovery"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          &quot;AI &amp; Science: What Is the Future of Discovery?&quot;
        </a>
        , together with 33 other contributors such as Demis Hassabis, Yann LeCun, Al&aacute;n
        Aspuru-Guzik, Pushmeet Kohli, Joshua Tenenbaum, Carla Gomes, Shirley Ho, Anima
        Anandkumar, Hartmut Neven, Eric Topol, and many more. The essay by Mario and Heather is
        called{" "}
        <a
          href="https://www.amacad.org/publication/daedalus/philosophy-autonomous-science-ten-questions-coming-age-artificial-scientists"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <strong>
            &quot;Philosophy of Autonomous Science: Ten Questions for the Coming Age of Artificial
            Scientists&quot;
          </strong>
        </a>
        , dealing with fundamental human traits of scientists such as creativity, curiosity,
        surprise, interest, and scientific understanding, and how these traits could be translated
        to artificial scientists.
      </>
    ),
  },
  {
    date: "05.05.2026",
    content: (
      <>
        Congratulations to Carlos and Xuemei for the new preprint paper{" "}
        <a
          href="https://arxiv.org/abs/2605.02721"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          <em>Automated experimental design for high-probability entanglement generation</em>
        </a>
        . Here we are able to find higher-probability setups for the generation of entangled
        states by using a physical simulator that takes the full{" "}
        <a
          href="https://arxiv.org/abs/2511.16529"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          pair-production process
        </a>{" "}
        into account.
      </>
    ),
  },
  {
    date: "29.04.2026",
    content: (
      <>
        Mario&apos;s radio{" "}
        <a
          href="https://oe1.orf.at/programm/20260429/829692/Stumme-Entdeckerin"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          interview with ORF&apos;s Ö1
        </a>{" "}
        is published online, by Robert Czepel.
      </>
    ),
  },
  {
    date: "14.04.2026",
    content: (
      <>
        Congratulations to S&ouml;ren and Xuemei for having the first paper generated by AI-Mandel,{" "}
        <a
          href="https://arxiv.org/abs/2511.11752"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          Automated discovery of nonlocal photonic gates
        </a>{" "}
        , accepted in the respected peer-reviewed physics journal{" "}
        <a
          href="https://journals.aps.org/prresearch/accepted/10.1103/f415-kgwr"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          Phys. Rev. Research
        </a>
        . The paper started by us asking AI-Mandel to find{" "}
        <strong>&quot;something interesting in quantum physics&quot;</strong>. To the best of my
        knowledge, it&apos;s the first peer-reviewed physics paper ever where the idea and execution
        were automated, in our case using a multi-agentic LLM system with access to intelligent tools.
      </>
    ),
  },
  {
    date: "13.04.2026",
    content: (
      <>
        Congratulations to Priya for successfully defending the Master thesis on Fine-Tuning
        Open-Source LLMs for Scientific Idea Generation. Priya will continue her PhD in our group,
        and we wish much success!
      </>
    ),
  },
  {
    date: "01.04.2026",
    content: (
      <>
        We welcome Soham Basu and Carlo Wenig as new members of the Artificial Scientist Lab. We
        wish them much success with their PhDs. Also welcome to Felice Huck who starts as a research
        intern on the intersection of psychology, AI and physics.
      </>
    ),
  },
  {
    date: "20.03.2026",
    content: (
      <>
        Marcello, Pontus, Jonathan, and Mario participated in the &quot;Future of Science&quot;
        workshop at the{" "}
        <a
          href="https://www.iqoqi-vienna.at/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          IQOQI Vienna
        </a>
        , to celebrate 10 years of{" "}
        <a
          href="https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.116.090405"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          Melvin
        </a>{" "}
        with the other co-authors, together with researchers from{" "}
        <a
          href="https://bbqlab.org/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          Mehul Malik&apos;s group
        </a>
        ,{" "}
        <a
          href="https://research.tuni.fi/eqo/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          Robert Fickler&apos;s group
        </a>
        , and{" "}
        <a
          href="https://quantumimaging.fuw.edu.pl/"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          Radek Lapkiewicz&apos;s group
        </a>
        .
      </>
    ),
  },
  {
    date: "06.03.2026",
    content: (
      <>
        We just finished an exceptionally interesting workshop here in T&uuml;bingen with the
        developers of FINESSE, the quasi-standard simulator for interferometric gravitational-wave
        detectors used by most researchers at LIGO and Virgo. We had{" "}
        <a
          href="https://vu.nl/en/stories/prof-dr-andreas-freise"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          Andreas Freise
        </a>
        , director of the Einstein Telescope, and his team visiting, including Anna Green. Learned
        a lot, and hope for many exciting future projects. Thank you for visiting!
      </>
    ),
  },
  {
    date: "24.02.2026",
    content: (
      <>
        Paper published in Nature Machine Intelligence:{" "}
        <a
          href="https://www.nature.com/articles/s42256-025-01153-0"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          Meta-designing quantum experiments with language models
        </a>
        . When we use AI to design new physics experiments, the solutions are often extremely
        complicated, and it can take days or weeks to understand them, if explanations can be found
        at all. To get more scientific understanding from AI, we developed a meta-approach: a
        language model that creates solutions for a whole class of experiments at once. For that,
        our model writes Python code, and the Python code then creates classes of experiments. The
        humans can then just read the Python code to understand the generalized principles behind
        the solutions. Using this approach, we discovered numerous new general design principles of
        quantum states in quantum optics. The work started 5 (!) years ago when I met Yuhuai
        (Tony) Wu in Toronto, and at times it seemed so challenging that we were close to giving up
        a few times. But S&ouml;ren Arlt, with the help of Tony, Haonan Duan, Felix Li, and Sang
        Michael Xie, pushed it successfully over the finish line.
      </>
    ),
  },
  {
    date: "01.02.2026",
    content: (
      <>
        Mario joined as an Associate Editor of APS&apos;s (American Physical Society) new journal{" "}
        <a
          href="https://journals.aps.org/prxintelligence/staff"
          target="_blank"
          rel="noreferrer"
          className="challenge-inline-link"
        >
          PRX Intelligence
        </a>
        . PRX Intelligence was founded in November 2025, with submissions starting in February
        2026, by Anatole von Lilienfeld, who had previously already founded IOP&apos;s community
        journal Machine Learning: Science &amp; Technology. PRX Intelligence is a community-driven
        journal, with active scientists at the Chief Editor, Deputy Editors, and Associate Editor
        levels, together of course with the Editorial Board, handling the papers. Anatole, who is
        steering the ship, has wonderful ideas on how to create a truly high-quality peer-review
        experience, and I can&apos;t wait to help. Please submit your best works to us!
      </> 
    ),
  },
].sort((a, b) => newsDateSortValue(b.date) - newsDateSortValue(a.date));


const sectionLinks = [
  { id: "artificial-scientist-lab", label: "Artificial Scientist Lab" },
  { id: "news", label: "News" },
  { id: "team", label: "Team" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "repositories", label: "Software" },
  { id: "positions", label: "Join the Team" },
  { id: "contact", label: "Contact" },
  { id: "funding", label: "Funding" },
] as const;
type SectionLinkId = (typeof sectionLinks)[number]["id"];

export default function Home() {
  const [activeSectionId, setActiveSectionId] = useState<SectionLinkId | null>(null);
  const [monthYear, setMonthYear] = useState("");
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  // Tracks a nav-click scroll-in-progress so the scroll listener doesn't flicker the active item.
  const scrollingToRef = useRef<string | null>(null);
  // Disabled: this ref was only used by the JS-driven background-drift effect (commented out
  // further down). The drift wasn't visible anyway, and writing four CSS variables every animation
  // frame was forcing a full-viewport repaint of the .group-site::after pseudo-element on every
  // frame, which was a major source of scroll lag.
  // const siteRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
    });

    const updateMonthYear = () => {
      setMonthYear(formatter.format(new Date()));
    };

    updateMonthYear();
    const intervalId = window.setInterval(updateMonthYear, 60 * 60 * 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem(cookieConsentStorageKey);
    let nextShowCookieBanner = true;

    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Partial<CookieConsentRecord>;
        const choice = parsed.choice;
        const hasValidChoice = choice === "essential" || choice === "all";
        const updatedAtMs = typeof parsed.updatedAt === "string" ? Date.parse(parsed.updatedAt) : Number.NaN;
        const isFresh = Number.isFinite(updatedAtMs) && Date.now() - updatedAtMs <= cookieConsentMaxAgeMs;

        if (hasValidChoice && isFresh) {
          nextShowCookieBanner = false;
        } else {
          window.localStorage.removeItem(cookieConsentStorageKey);
        }
      } catch {
        // Ignore malformed storage and request a fresh choice.
        window.localStorage.removeItem(cookieConsentStorageKey);
      }
    }

    const frameId = window.requestAnimationFrame(() => {
      setShowCookieBanner(nextShowCookieBanner);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  // ---------------------------------------------------------------------------
  // DISABLED: JS-driven background drift effect.
  //
  // This useEffect ran a continuous requestAnimationFrame loop that updated four
  // CSS variables (--net1-pos … --net4-pos) every frame. Those variables drove
  // the background-position of .group-site::after — a fixed, full-viewport
  // pseudo-element with seven stacked background layers, a CSS keyframe float,
  // and a saturate/brightness filter. Writing CSS variables on every animation
  // frame forced a full-viewport repaint of that pseudo-element, which was the
  // single biggest source of scroll lag.
  //
  // The visual "drift" was barely perceptible (and Carlo confirmed he never
  // noticed it), so the whole effect — together with the supporting CSS
  // variables (see globals.css) and the siteRef/useRef plumbing — has been
  // turned off. The static initial values for --net1-pos…--net4-pos have been
  // inlined directly into the background-position list in globals.css.
  // ---------------------------------------------------------------------------
  // useEffect(() => {
  //   if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  //     return;
  //   }
  //
  //   const root = siteRef.current;
  //   if (!root) {
  //     return;
  //   }
  //
  //   const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;
  //   const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
  //
  //   const layers = [
  //     { key: "--net1-pos", baseX: -30, baseY: 18, jitterX: 140, jitterY: 110 },
  //     { key: "--net2-pos", baseX: 140, baseY: -70, jitterX: 170, jitterY: 130 },
  //     { key: "--net3-pos", baseX: 54, baseY: 92, jitterX: 150, jitterY: 120 },
  //     { key: "--net4-pos", baseX: 12, baseY: 16, jitterX: 90, jitterY: 80 },
  //   ].map((layer) => ({
  //     ...layer,
  //     x: layer.baseX + randomInRange(-layer.jitterX * 0.45, layer.jitterX * 0.45),
  //     y: layer.baseY + randomInRange(-layer.jitterY * 0.45, layer.jitterY * 0.45),
  //     angle: randomInRange(0, Math.PI * 2),
  //     speed: randomInRange(5, 11),
  //     minSpeed: randomInRange(3, 5),
  //     maxSpeed: randomInRange(10, 14),
  //     turnRate: randomInRange(0.7, 1.5),
  //   }));
  //
  //   const writePositions = () => {
  //     for (const layer of layers) {
  //       root.style.setProperty(layer.key, `${layer.x.toFixed(1)}px ${layer.y.toFixed(1)}px`);
  //     }
  //   };
  //
  //   writePositions();
  //
  //   let frameId = 0;
  //   let lastFrameTime = performance.now();
  //
  //   const step = (now: number) => {
  //     const dt = Math.min((now - lastFrameTime) / 1000, 0.045);
  //     lastFrameTime = now;
  //
  //     for (const layer of layers) {
  //       layer.angle += randomInRange(-1, 1) * layer.turnRate * dt;
  //       layer.speed = clamp(layer.speed + randomInRange(-2.2, 2.2) * dt, layer.minSpeed, layer.maxSpeed);
  //
  //       layer.x += Math.cos(layer.angle) * layer.speed * dt;
  //       layer.y += Math.sin(layer.angle) * layer.speed * dt;
  //
  //       const minX = layer.baseX - layer.jitterX;
  //       const maxX = layer.baseX + layer.jitterX;
  //       const minY = layer.baseY - layer.jitterY;
  //       const maxY = layer.baseY + layer.jitterY;
  //
  //       if (layer.x < minX || layer.x > maxX) {
  //         layer.x = clamp(layer.x, minX, maxX);
  //         layer.angle = Math.PI - layer.angle + randomInRange(-0.28, 0.28);
  //       }
  //
  //       if (layer.y < minY || layer.y > maxY) {
  //         layer.y = clamp(layer.y, minY, maxY);
  //         layer.angle = -layer.angle + randomInRange(-0.28, 0.28);
  //       }
  //     }
  //
  //     writePositions();
  //     frameId = window.requestAnimationFrame(step);
  //   };
  //
  //   frameId = window.requestAnimationFrame(step);
  //
  //   return () => {
  //     window.cancelAnimationFrame(frameId);
  //   };
  // }, []);

  useEffect(() => {
    const sections = sectionLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (sections.length === 0) {
      return;
    }

    const readScrollOffsetPx = () => {
      const rootStyles = window.getComputedStyle(document.documentElement);
      const offsetValue = rootStyles.getPropertyValue("--section-nav-offset").trim();
      const rootFontSize = Number.parseFloat(rootStyles.fontSize) || 16;

      if (offsetValue.endsWith("rem")) {
        return Number.parseFloat(offsetValue) * rootFontSize;
      }

      if (offsetValue.endsWith("px")) {
        return Number.parseFloat(offsetValue);
      }

      const numericOffset = Number.parseFloat(offsetValue);
      return Number.isFinite(numericOffset) ? numericOffset : 0;
    };

    let frameId = 0;
    let scrollEndTimer = 0;

    const updateActiveSection = () => {
      const marker = window.scrollY + window.innerHeight / 2; //readScrollOffsetPx() + 24;
      const firstSectionTop = sections[0].getBoundingClientRect().top + window.scrollY;

      if (marker < firstSectionTop) {
        setActiveSectionId((current) => (current === null ? current : null));
        frameId = 0;
        return;
      }

      let nextActiveSection = sections[0].id as SectionLinkId;

      for (const section of sections) {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (sectionTop <= marker) {
          nextActiveSection = section.id as SectionLinkId;
        } else {
          break;
        }
      }

      setActiveSectionId((current) => (current === nextActiveSection ? current : nextActiveSection));
      frameId = 0;
    };

    const queueUpdate = () => {
      if (scrollingToRef.current !== null) {
        // Suppress position-based updates during a nav-click scroll.
        // Reset a short debounce timer; when scroll settles we do one final update.
        window.clearTimeout(scrollEndTimer);
        scrollEndTimer = window.setTimeout(() => {
          scrollingToRef.current = null;
          frameId = window.requestAnimationFrame(updateActiveSection);
        }, 1500);
        return;
      }

      if (frameId !== 0) {
        return;
      }

      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    window.addEventListener("hashchange", queueUpdate);

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.clearTimeout(scrollEndTimer);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
      window.removeEventListener("hashchange", queueUpdate);
    };
  }, []);

  const saveCookieChoice = (choice: CookieChoice) => {
    const record: CookieConsentRecord = {
      choice,
      updatedAt: new Date().toISOString(),
      version: 1,
    };

    window.localStorage.setItem(cookieConsentStorageKey, JSON.stringify(record));
    setShowCookieBanner(false);
  };

  const scrollToChallenge = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // If the section is shorter than the viewport, center it vertically. Otherwise, align to the top.
    const block = target.offsetHeight < window.innerHeight ? "center" : "start";
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block,
    });
    window.history.replaceState(null, "", `#${sectionId}`);
  };

  const handleChallengeCardClick = (event: ReactMouseEvent<HTMLElement>, sectionId: string) => {
    if ((event.target as HTMLElement).closest("a")) {
      return;
    }

    scrollToChallenge(sectionId);
  };

  const handleChallengeCardKeyDown = (event: ReactKeyboardEvent<HTMLElement>, sectionId: string) => {
    if (event.key !== "Enter" && event.key !== " ") {
      return;
    }

    event.preventDefault();
    scrollToChallenge(sectionId);
  };

  return (
    // Originally: <div ref={siteRef} className="group-site">. The ref is no longer attached
    // because the JS-driven background-drift effect that consumed it is disabled above.
    <div className="group-site">
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="page-layout">
          <aside className="section-nav-shell">
            <nav className="journal-surface section-nav" aria-label="Section navigation">
              <ul className="section-nav-list">
                {sectionLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`section-nav-link${activeSectionId === link.id ? " is-active" : ""}`}
                      aria-current={activeSectionId === link.id ? "location" : undefined}
                      onClick={() => {
                        scrollingToRef.current = link.id;
                        setActiveSectionId(link.id);
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="page-layout-main">
            <header id="artificial-scientist-lab" className="journal-surface journal-hero site-section">
              <p className="hero-kicker text-center text-[10px] font-medium uppercase tracking-[0.3em] sm:text-xs">
                Proceedings of Machine Learning in Science II • Tübingen
                {monthYear ? ` • ${monthYear}` : ""}
              </p>
              <h1 className="hero-title mt-4 text-center font-journal text-5xl leading-[0.95] sm:text-6xl lg:text-7xl">
                <span>Artificial</span>{" "}
                <span>Scientist</span>{" "}
                <span>Lab</span>
              </h1>
              <p className="hero-subtitle mt-4 text-center font-journal text-xl italic sm:text-2xl">
                AI for Conceptual Advances in Physics
              </p>
              <div className="hero-focus mt-8">
                <div className="mt-6 space-y-4">
                  <p className="section-lede">
                    The Artificial Scientist Lab is part of the{" "}
                    <a
                      href="https://uni-tuebingen.de/en/faculties/faculty-of-science/departments/computer-science/department/"
                      target="_blank"
                      rel="noreferrer"
                      className="challenge-inline-link"
                    >
                      Department for Computer Science at the University of Tübingen
                    </a>{" "}
                    since June 2025. We are part of the{" "}
                    <a
                      href="https://uni-tuebingen.de/en/research/core-research/cluster-of-excellence-machine-learning/home/"
                      target="_blank"
                      rel="noreferrer"
                      className="challenge-inline-link"
                    >
                      Excellence Cluster for Machine Learning in Science in Tübingen
                    </a>
                    {" "}
                    and member of the{" "}
                    <a
                      href="https://tuebingen.ai/"
                      target="_blank"
                      rel="noreferrer"
                      className="challenge-inline-link"
                    >
                      Tübingen AI Center
                    </a>
                    .
                  </p>
                  <p className="section-lede">
                    We are excited about the potential of artificial intelligence-inspired and -augmented
                    science, and how we can use algorithms in a more &quot;creative&quot; way. We are convinced that
                    intelligence is not sufficient to be a great scientist. There, to make progress, it will be
                    important to learn what humans mean by crucial scientific concepts such as{" "}
                    <strong>surprise</strong>, <strong>creativity</strong>, <strong>understanding</strong>, and{" "}
                    <strong>interest</strong>. We have created AIs for designing physics
                    experiments and hardware, several of which were actually built in laboratories, as well as
                    systems for inspiring novel ideas for quantum technologies.
                  </p>
                  <p className="section-lede">
                    Part of this research has recently been summarized in an article in{" "}
                    <a
                      href="https://www.scientificamerican.com/article/ai-designs-quantum-physics-experiments-beyond-what-any-human-has-conceived/"
                      target="_blank"
                      rel="noreferrer"
                      className="challenge-inline-link"
                    >
                      Scientific American
                    </a>{" "}
                    (July 2021), a feature by the{" "}
                    <a
                      href="https://www.nationalacademies.org/news/how-ai-is-shaping-scientific-discovery"
                      target="_blank"
                      rel="noreferrer"
                      className="challenge-inline-link"
                    >
                      National Academies
                    </a>{" "}
                    (Nov 2023), a video interview with{" "}
                    <a
                      href="https://www.youtube.com/watch?v=T_2ZoMNzqHQ"
                      target="_blank"
                      rel="noreferrer"
                      className="challenge-inline-link"
                    >
                      Quanta Magazine
                    </a>{" "}
                    (March 2025) and in German in{" "}
                    <a
                      href="https://www.derstandard.at/story/3000000215912/wie-die-ki-die-forschung-revolutioniert"
                      target="_blank"
                      rel="noreferrer"
                      className="challenge-inline-link"
                    >
                      derStandard
                    </a>{" "}
                    (May 2024),{" "}
                    <a
                      href="https://www.spiegel.de/wissenschaft/technik/kuenstliche-intelligenz-in-der-forschung-physiker-mario-krenn-baut-kuenstliche-wissenschaftler-a-18b1be08-941e-4870-83e1-e38ddc06c1ca"
                      target="_blank"
                      rel="noreferrer"
                      className="challenge-inline-link"
                    >
                      SPIEGEL
                    </a>{" "}
                    (Nov 2025) or{" "}
                    <a
                      href="https://oe1.orf.at/programm/20260429/829692/Stumme-Entdeckerin"
                      target="_blank"
                      rel="noreferrer"
                      className="challenge-inline-link"
                    >
                      ORF Ö1
                    </a>{" "}
                    (April 2026). We were awarded an ERC StG 2024 called <strong>ArtDisQ</strong>{" "}
                    (Artificial Scientific Discovery of Advanced Quantum Hardware with high-performance Simulators).
                  </p>
                  <p className="section-lede">Our work is organized around four pillars:</p>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {coreChallenges.map((challenge) => (
                    <article
                      key={challenge.title}
                      role="link"
                      tabIndex={0}
                      aria-label={`Jump to ${challenge.title} in the research section`}
                      className="modern-card frontier-card frontier-card-jump flex h-full flex-col p-5"
                      onClick={(event) => handleChallengeCardClick(event, challenge.sectionId)}
                      onKeyDown={(event) => handleChallengeCardKeyDown(event, challenge.sectionId)}
                    >
                      <h3 className="text-center text-lg font-semibold">{challenge.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed opacity-90">{challenge.text}</p>
                      {challenge.links?.length ? (
                        <ul className="frontier-link-list text-xs">
                          {challenge.links.map((link) => (
                            <li key={link.href}>
                              <a
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="frontier-link"
                              >
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  ))}
                </div>
              </div>
            </header>

            <main className="mt-10 space-y-10">
              <section className="journal-surface site-section p-6 sm:p-8" id="news">
                <div>
                  <p className="section-kicker">News</p>
                  <h2 className="section-title">News from the Lab</h2>
                </div>
                <ul className="mt-6 space-y-4">
                  {newsItems.map((item) => (
                    <li key={`${item.date}-${typeof item.content === "string" ? item.content : "entry"}`} className="modern-card p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-70">{item.date}:</p>
                      <p className="mt-3 text-sm leading-relaxed opacity-95">{item.content}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="journal-surface site-section p-6 sm:p-8" id="team">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="section-kicker">Who are we?</p>
                    <h2 className="section-title">Team Members</h2>
                  </div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {teamMembers.map((member) => (
                    <article key={member.name} className="modern-card team-card flex h-full flex-col overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        loading="lazy"
                        className={`team-card-image h-56 w-full ${member.image.endsWith(".svg")
                          ? "team-card-image-placeholder object-contain p-5"
                          : "object-cover"
                          }`}
                      />
                      <div className="flex grow flex-col p-4">
                        <h3 className="text-base font-semibold leading-tight">{member.name}</h3>
                        <p className="mt-1 text-xs uppercase tracking-[0.18em] opacity-70">{member.role}</p>
                        {member.focus ? (
                          <p className="mt-3 text-sm leading-relaxed opacity-90">{member.focus}</p>
                        ) : null}
                        {member.links.length > 0 ? (
                          <div className="mt-auto flex flex-wrap gap-2 pt-3 text-xs">
                            {member.links.map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="chip-link"
                              >
                                {link.label}
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
                <div className="mt-8 border-t border-current/15 pt-6">
                  <p className="section-kicker">Former Members</p>
                  <h3 className="mt-1 font-journal text-3xl leading-none sm:text-4xl">Alumni</h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {[...alumniMembers]
                      .sort((a, b) => b.leftAt.localeCompare(a.leftAt) || a.name.localeCompare(b.name))
                      .map((alumnus) => (
                        <li key={alumnus.name} className="modern-card p-4">
                          <p className="text-sm font-semibold leading-relaxed">{alumnus.name}</p>
                          <p className="mt-2 text-xs uppercase tracking-[0.18em] opacity-70">{alumnus.role}</p>
                          <p className="mt-3 text-sm leading-relaxed opacity-90">{alumnus.period}</p>
                          {alumnus.current ? (
                            <p className="mt-3 text-sm leading-relaxed opacity-90">{alumnus.current}</p>
                          ) : null}
                          {alumnus.thesis ? (
                            <a
                              href={alumnus.thesis.href}
                              download={alumnus.thesis.downloadName}
                              className="chip-link mt-3 inline-flex text-xs leading-relaxed"
                            >
                              Download Thesis
                            </a>
                          ) : null}
                          {alumnus.links?.length ? (
                            <div className="mt-3 flex flex-wrap gap-2 text-xs">
                              {alumnus.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="chip-link"
                                >
                                  {link.label}
                                </a>
                              ))}
                            </div>
                          ) : null}
                        </li>
                      ))}
                  </ul>
                  <div className="mt-6">
                    <p className="section-kicker">Former Members</p>
                    <h3 className="mt-1 font-journal text-3xl leading-none sm:text-4xl">Thesis</h3>
                    <ul className="mt-3 space-y-2">
                      {thesisEntries.map((entry) => (
                        <li key={`${entry.monthYear}-${entry.name}`} className="text-sm leading-relaxed opacity-90">
                          <strong>{entry.monthYear}:</strong> {entry.name} ({entry.thesisLevel} thesis):{" "}
                          <a
                            href={entry.thesis.href}
                            download={entry.thesis.downloadName}
                            className="challenge-inline-link"
                          >
                            {entry.thesis.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-8 border-t border-current/15 pt-6">
                  <p className="section-kicker">Archive</p>
                  <h3 className="mt-1 font-journal text-3xl leading-none sm:text-4xl">Group Pictures</h3>
                  <div className="mt-5 grid gap-4 lg:grid-cols-2">
                    {groupPhotos.map((photo) => (
                      <article key={photo.date} className="modern-card overflow-hidden">
                        <a
                          href={photo.image}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open full-size group picture from ${photo.date}`}
                          className="block"
                        >
                          <img
                            src={photo.image}
                            alt={`Artificial Scientist Lab group picture from ${photo.date}`}
                            loading="lazy"
                            className="h-64 w-full object-cover sm:h-72"
                          />
                        </a>
                        <div className="p-4">
                          <p className="text-xs uppercase tracking-[0.18em] opacity-70">{photo.date}</p>
                          <p className="mt-3 text-sm leading-relaxed opacity-90">{photo.names.join(", ")}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>

              <section className="journal-surface site-section p-6 sm:p-8" id="research">
                <p className="section-kicker">Research</p>
                <h2 className="section-title">The Science in the Artificial Scientist Lab</h2>
                <div className="mt-5 space-y-4">
                  {coreChallenges.map((challenge) => (
                    <article
                      key={challenge.title}
                      id={challenge.sectionId}
                      className="modern-card frontier-card research-card-anchor flex flex-col p-5"
                    >
                      <h3 className="text-lg font-semibold">{challenge.title}</h3>
                      {challenge.researchDetails?.beforeImage ? (
                        <div className="challenge-detail-copy mt-3">{challenge.researchDetails.beforeImage}</div>
                      ) : (
                        <p className="mt-3 text-sm leading-relaxed opacity-90">{challenge.text}</p>
                      )}
                      {challenge.image ? (
                        <figure className={`challenge-figure mt-4 ${challenge.image.figureClassName ?? ""}`.trim()}>
                          <img
                            src={challenge.image.src}
                            alt={challenge.image.alt}
                            width={challenge.image.width ?? DEFAULT_IMAGE_WIDTH}
                            height={challenge.image.height ?? DEFAULT_IMAGE_HEIGHT}
                            loading="lazy"
                            className="challenge-figure-image"
                          />
                        </figure>
                      ) : null}
                      {challenge.researchDetails?.afterImage ? (
                        <div className="challenge-detail-copy mt-4">{challenge.researchDetails.afterImage}</div>
                      ) : null}
                      {challenge.links?.length ? (
                        <ul className="frontier-link-list text-xs">
                          {challenge.links.map((link) => (
                            <li key={link.href}>
                              <a
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="frontier-link"
                              >
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  ))}
                </div>
              </section>

              <section className="journal-surface site-section p-6 sm:p-8" id="publications">
                <p className="section-kicker">Papers</p>
                <h2 className="section-title">Publications</h2>
                <div className="mt-5 space-y-8">
                  {publicationsByYear.map((yearGroup) => (
                    <section
                      key={yearGroup.year}
                      className="border-t border-current/15 pt-6 first:border-t-0 first:pt-0"
                      aria-labelledby={`publications-${yearGroup.year}`}
                    >
                      <h3 id={`publications-${yearGroup.year}`} className="font-journal text-3xl leading-none sm:text-4xl">
                        {yearGroup.year}
                      </h3>
                      <ul className="publication-list mt-5">
                        {yearGroup.papers.map((paper) => (
                          <li key={`${paper.date}-${paper.title}`} className="publication-item">
                            <a href={paper.href} target="_blank" rel="noreferrer" className="publication-link">
                              <p className="publication-title">{paper.title}</p>
                              <p className="publication-authors">{publicationAuthorsByTitle[paper.title]}</p>
                              <p className="publication-venue">{renderPublicationVenue(paper)}</p>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              </section>

              <section className="journal-surface site-section p-6 sm:p-8" id="repositories">
                <p className="section-kicker">Code</p>
                <h2 className="section-title">Open-Source Repositories</h2>
                <ul className="mt-5 space-y-3">
                  {githubProjects.map((project) => (
                    <li key={project.name} className="modern-card interactive-card overflow-hidden">
                      <a href={project.href} target="_blank" rel="noreferrer" className="interactive-card-link block p-4">
                        <div className="flex items-center justify-between gap-3">
                          <p className="interactive-card-title text-base font-semibold underline-offset-4">{project.name}</p>
                          <span className="rounded-full border border-current/25 px-2 py-0.5 font-mono text-xs">* {project.stars}</span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed opacity-90">{project.description}</p>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="journal-surface site-section p-6 sm:p-8" id="positions">
                <div>
                  <p className="section-kicker">Join Us</p>
                  <h2 className="section-title">Join the Team</h2>
                </div>
                <div className="mt-4 space-y-4">
                  <p className="section-lede">
                    We welcome applicants and students who want to work on AI for physics discovery. We have open
                    postdoc and PhD positions (see call below).
                  </p>
                  <p className="section-lede">
                    For the students at the <strong>University of T&uuml;bingen</strong>, we are happy to supervise Master and
                    Bachelor thesis and interships. Reach out to{" "}
                    <a href="mailto:mario.krenn@uni-tuebingen.de" className="underline underline-offset-4">
                      Mario
                    </a>
                    .
                  </p>
                </div>
                <a
                  href={positionCallUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="chip-link mt-4 inline-flex text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  Open Position Call
                </a>
              </section>

              <section className="journal-surface site-section p-6 sm:p-8" id="contact">
                <div>
                  <p className="section-kicker">Contact</p>
                  <h2 className="section-title">Contact</h2>
                </div>
                <div className="mt-4 space-y-4">
                  <p className="section-lede">
                    You can reach Mario via{" "}
                    <a href="mailto:mario.krenn@uni-tuebingen.de" className="underline underline-offset-4">
                      e-Mail
                    </a>
                    .
                    For organisational requests (or if Mario is slow in replying), please reach out to{" "}
                    <a href="mailto:michael.mergner@uni-tuebingen.de" className="underline underline-offset-4">
                      Michael
                    </a>
                    .
                  </p>
                </div>
              </section>

              <section className="journal-surface site-section p-6 sm:p-8" id="funding">
                <h2 className="section-title">Funding</h2>
                <p className="section-lede">
                  We acknowledge the European Research Council for awarding us an ERC Starting Grant in 2024 called
                  ArtDisQ (Artificial Scientific Discovery of Advanced Quantum Hardware with high-performance
                  Simulators), and we acknowledge the German Research Foundation (DFG) for funding through the
                  Excellence Cluster &quot;Machine Learning in Science&quot; at the University of Tübingen.
                </p>
                <figure className="challenge-figure challenge-figure-compact mt-5">
                  <img
                    src="/funding/funding.webp"
                    alt="Funding logos and acknowledgements for the Artificial Scientist Lab."
                    width={2823}
                    height={839}
                    loading="lazy"
                    className="challenge-figure-image"
                  />
                </figure>
              </section>
            </main>
          </div>
        </div>
      </div>
      {showCookieBanner ? (
        <aside className="cookie-banner" aria-label="Cookie preferences" aria-live="polite">
          <p className="cookie-banner-copy">
            We use essential cookies to keep this site working. Optional analytics and third-party cookies remain off unless you explicitly accept them. You can
            change this choice at any time.
          </p>
          <div className="cookie-banner-actions">
            <button type="button" className="cookie-banner-button" onClick={() => saveCookieChoice("essential")}>
              Essential only
            </button>
            <button type="button" className="cookie-banner-button cookie-banner-button-primary" onClick={() => saveCookieChoice("all")}>
              Accept all
            </button>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
