export const profile = {
  name: 'Harsh Kumar',
  role: 'MS in Artificial Intelligence, Columbia University',
  location: 'New York, NY',
  email: 'hk3510@columbia.edu',
  altEmail: 'kumarharsh3014@gmail.com',
  resumeUrl: '/Harsh_Resume.pdf',
  updated: 'Dec 2026',
  bio: [
    "I'm a researcher working on large language models: how they reason, and how to make them better. That means reasoning that spends compute efficiently, alignment that holds up under attack, and evaluations we can actually trust.",
    'Recent work: finding the point where chain-of-thought locks in and the rest is wasted compute (LoCoT), showing that whether a code model’s behaviour “looks localised” depends on the probe and the component budget (Causal Syntax Circuits), auditing why lower multilingual bias scores don’t mean fairer models (Lost in Translation), and planting dormant logic landmines during pretraining (PermaFrost).',
    'Currently: RL for bounded-state reasoning — training small models to carry their own memory across context wipes — alongside world models for Indic scenery and densely crowded environments, and privacy in embeddings.',
  ],
  interests: ['Reasoning', 'Interpretability', 'Evaluation', 'Safety', 'RL'],
  socials: {
    github: 'https://github.com/HarshKumar3014',
    linkedin: 'https://www.linkedin.com/in/harshkumar1407',
    x: 'https://x.com/HarshKumar3014',
    scholar: 'https://scholar.google.com/citations?user=1Niv33YAAAAJ&hl=en',
  },
}

/**
 * `areas` drive the filter chips; `tags` are shown in the expanded detail.
 * `bib` feeds the generated BibTeX entry.
 */
export const papers = [
  {
    id: 'causal',
    title: 'Causal Syntax Circuits in CodeLMs: Budget and Probe Decide What Looks Localised',
    short: 'Causal Syntax Circuits',
    venue: 'NeurIPS LP4FM Workshop',
    year: '2026',
    role: 'Equal contribution',
    authors: 'Harsh Kumar, Tanmay Shailesh Joshi, Rahul Maity, Anusa Saha',
    accent: 'sky',
    areas: ['Interpretability', 'Evaluation'],
    description:
      'Do code models default to Python because of a small, findable circuit? Across 55 model–language settings — mean ablation, activation patching, greedy circuit extraction and steering, all tested against size-matched random controls — the answer hinges on choices papers rarely report. Swap the probe for XLCoST parallel functions and the measured preference falls from ~1.6 to ~0.01; raise the component budget from 12 to 40 and significant circuits go from 1 of 15 settings to 6.',
    detail:
      '10 open code models (5 base, 5 instruction-tuned), 3 target languages (Rust, C#, PHP), 2 prompt suites, 2 budgets. The Python preference grows with scale and is ~12% larger after instruction tuning on every checkpoint. Interventions earlier work reported as failing sometimes succeed — patching in 2 of 45 settings, steering in 9 — and every significant circuit pointing away from the target comes from a failed extraction, making it a diagnostic rather than a finding. The full grid is released.',
    tags: ['Mechanistic Interpretability', 'Code LMs', 'Methodology'],
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2610.20683' }],
    bib: {
      type: 'inproceedings',
      key: 'kumar2026causal',
      booktitle: 'NeurIPS 2026 Workshop on Linguistic Principles for Foundation Models (LP4FM)',
      eprint: '2610.20683',
    },
  },
  {
    id: 'locot',
    title: 'LoCoT: Measuring Ineffective Chain-of-Thought Reasoning Tokens in LLMs',
    short: 'LoCoT',
    venue: 'COLM Efficient Reasoning Workshop',
    year: '2026',
    role: 'First author',
    authors: 'Harsh Kumar, et al.',
    accent: 'lilac',
    areas: ['Reasoning', 'Evaluation'],
    description:
      'Defines the reasoning lock-in point — a measurable property of inference separating determinative tokens from wasted compute. Up to 84% of generated tokens land post-commitment. A deployable early-stopping policy keeps 88.9% accuracy at 37.1% token savings with no oracle, against a 45–64% oracle upper bound.',
    detail:
      'Controlled truncation study over 4 models across 3 architecture families (Qwen2.5, DeepSeek-R1, Llama-3.1) and 3 benchmarks, spanning 4-bit NF4 quantized and bfloat16 inference, with statistical validation (r = 0.697 with correctness, 4–5× stronger than prior stability metrics).',
    tags: ['Reasoning', 'Inference Efficiency', 'Evaluation'],
    links: [{ label: 'OpenReview', url: 'https://openreview.net/forum?id=4IRviPeanj' }],
    bib: {
      type: 'inproceedings',
      key: 'kumar2026locot',
      booktitle: 'COLM 2026 Workshop on Efficient Reasoning',
      url: 'https://openreview.net/forum?id=4IRviPeanj',
    },
  },
  {
    id: 'permafrost',
    title: 'PermaFrost-Attack: Stealth Pretraining Seeding for Planting Logic Landmines',
    short: 'PermaFrost-Attack',
    venue: 'arXiv preprint',
    year: '2026',
    role: 'First author',
    authors:
      'Harsh Kumar, Rahul Maity, Tanmay Joshi, Aman Chadha, Vinija Jain, Suranjana Trivedy, Amitava Das',
    accent: 'peach',
    areas: ['Safety', 'Interpretability'],
    description:
      'A web-scale data-poisoning threat model for LLMs: tiny, diffuse payloads scattered across the pretraining corpus embed dormant logic landmines that stay invisible in model outputs. Two novel geometric diagnostics surface the adversarial influence that standard evaluation misses.',
    detail:
      'Full experimental sweep: SFT post-training of 6 instruction-tuned LLMs (1B–14B) on the HH-RLHF preference corpus, validating persistent triggerable deviations on in- and out-of-distribution prompts.',
    tags: ['LLM Security', 'Data Poisoning', 'Interpretability'],
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2604.22117' },
      { label: 'Project site', url: 'https://pragyaai.github.io/permafrost/' },
      { label: 'Code', url: 'https://anonymous.4open.science/r/NEPHOS-72D4/README.md' },
    ],
    bib: { type: 'misc', key: 'kumar2026permafrost', eprint: '2604.22117' },
  },
  {
    id: 'translation',
    title: 'Lost in Translation: Why Lower Bias Scores Don’t Mean Fairer Models',
    short: 'Lost in Translation',
    venue: 'MRL @ EMNLP',
    year: '2026',
    role: 'Sole author',
    authors: 'Harsh Kumar',
    accent: 'rose',
    areas: ['Evaluation', 'Fairness'],
    description:
      'Translated stereotype benchmarks make models look fairer outside English: across 10 open multilingual models and 8 languages, all 70 model–language pairs score below English. But faithful translations drop nearly as much as imperfect ones, and item-level scores barely agree across languages (r = 0.23–0.27) — so a lower average does not show that a model is fairer.',
    detail:
      'Rewording an English item agrees with the original at only r = 0.48, while within a language a translated item and its own rewording agree at 0.82–0.84 (Hindi, Spanish). Languages span Hindi, Korean, Swahili and Spanish among others. The audit also documents three common pipeline errors that can silently erase bias signal; code is released.',
    tags: ['Multilingual', 'Fairness', 'Measurement'],
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2610.20479' },
      { label: 'Code', url: 'https://github.com/HarshKumar3014/MultiLLMs' },
    ],
    bib: {
      type: 'inproceedings',
      key: 'kumar2026lost',
      booktitle: 'Workshop on Multilingual Representation Learning (MRL) at EMNLP 2026',
      eprint: '2610.20479',
    },
  },
  {
    id: 'chronocept',
    title: 'Chronocept: Instilling a Sense of Time in Machines',
    short: 'Chronocept',
    venue: 'EACL SRW',
    year: '2026',
    role: 'Co-author',
    authors: 'Krish Goel, Sanskar Pandey, KS Mahadevan, Harsh Kumar, Vishesh Khadaria',
    accent: 'mint',
    areas: ['Reasoning', 'Evaluation'],
    description:
      'The first benchmark modeling temporal validity as a continuous probability distribution rather than a binary label. Models predict skew-normal parameters capturing how long a fact stays true.',
    detail:
      'A 1,700+ sample curated dataset at 84–89% inter-annotator agreement, benchmarking RoBERTa, DeBERTa-v3, MT-DNN and SBERT under a Gaussian NLL objective.',
    tags: ['Temporal Reasoning', 'Benchmarks', 'NLP'],
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2505.07637' },
      { label: 'ACL Anthology', url: 'https://aclanthology.org/2026.eacl-srw.32.pdf' },
      { label: 'Code', url: 'https://github.com/krishgoel/chronocept-baseline-models' },
    ],
    bib: {
      type: 'inproceedings',
      key: 'goel2026chronocept',
      booktitle: 'Proceedings of the 2026 Conference of the European Chapter of the ACL: Student Research Workshop',
      eprint: '2505.07637',
      url: 'https://aclanthology.org/2026.eacl-srw.32.pdf',
    },
  },
]

// Dated only where the date is known (arXiv ids, enrolment); otherwise year only.
export const news = [
  {
    date: 'Oct 2026',
    paper: 'causal',
    text: 'Causal Syntax Circuits in CodeLMs accepted at the NeurIPS 2026 LP4FM workshop.',
  },
  {
    date: 'Oct 2026',
    paper: 'translation',
    text: 'Lost in Translation (sole author) is out — to appear at MRL @ EMNLP 2026.',
  },
  { date: 'Aug 2026', text: 'Started the M.S. in Artificial Intelligence at Columbia University.' },
  { date: 'Apr 2026', paper: 'permafrost', text: 'PermaFrost-Attack preprint posted to arXiv.' },
  {
    date: '2026',
    paper: 'locot',
    text: 'LoCoT at the COLM Efficient Reasoning workshop; Chronocept at EACL SRW.',
  },
]

export const timeline = [
  {
    kind: 'education',
    period: 'Aug\u00a02026 – Dec\u00a02027',
    title: 'M.S. in Artificial Intelligence',
    org: 'Columbia University, New York',
    detail: 'Coursework: Machine Learning, Natural Language Processing, LLM-Based Generative AI Systems.',
  },
  {
    kind: 'work',
    period: 'Dec\u00a02025 – May\u00a02026',
    title: 'AI Engineering Intern',
    org: 'NTT Data',
    points: [
      'Architected and deployed a 4-agent LLM platform (LangGraph, RAG, FastAPI, ChromaDB) automating classification across 25,000+ enterprise records in production.',
      'Designed the retrieval and grounding layer, tuning relevance scoring so every output traced back to its source records.',
      'Built guardrails — confidence thresholds, human-in-the-loop escalation and audit logging — for 100% decision traceability.',
    ],
  },
  {
    kind: 'work',
    period: 'May\u00a02025 – Jul\u00a02025',
    title: 'AI Engineering Intern',
    org: 'Quest Global',
    points: [
      'Built a RAG pipeline over LLaMA and Mistral generating structured test cases from unstructured requirements at 80–90% accuracy in production.',
      'Engineered a tool-using autonomous agent (AWS Bedrock, Strands SDK, MCP, Playwright) executing tests against live application interfaces end-to-end.',
      'Benchmarked model backends on accuracy, latency and cost; cut manual workload 60% and release cycles 30%.',
    ],
  },
  {
    kind: 'education',
    period: '2022 – 2026',
    title: 'B.Tech in Computer Science (Hons.), AI & ML',
    org: 'Manipal University Jaipur',
    detail:
      'GPA 8.95/10, Dean’s List. Coursework: Deep Learning, Computer Vision, Reinforcement Learning, Probability & Statistics, Algorithms.',
  },
]

export const projects = [
  {
    title: 'RLSandbox',
    subtitle: 'RL for bounded-state (Markovian) reasoning',
    blurb:
      'An RL environment that wipes the model’s context every 192 tokens, keeping only a self-written m-token note. GRPO built from scratch (8 rollouts/prompt, group-normalised advantages, per-chunk credit) on Qwen2.5-0.5B + LoRA, after an SFT warm-up that lifted 16-step accuracy from 0% to 96%. Then caught it reward hacking — skipping the note and racing the wipe (note 22→0 tokens) — and fixed it with a KL penalty, a long-horizon curriculum and auto-stop guardrails.',
    tags: ['PyTorch', 'GRPO', 'LoRA', 'vLLM', 'Qwen2.5'],
    github: 'https://github.com/HarshKumar3014/RLSandbox',
  },
  {
    title: 'Loopy',
    subtitle: 'Rent, coach, or compile? Teaching small LLM agents',
    note: 'Team study',
    blurb:
      'When a small agent fails on AppWorld, should you rent the big model, have it write a note, or compile a checked Python tool? 4 teacher × 4 student LLMs. I ran the DeepSeek-V4.1 and Qwen3.8-27B teacher stages: compiled tools fixed 61% / 59% of 122 student failures vs. 21% / 31% for notes, at 0.65–0.90× the cost of renting the teacher. Demoed as a multi-agent MCP assistant.',
    tags: ['Python', 'PydanticAI', 'MCP', 'AppWorld'],
    github: 'https://github.com/HahaBill/loopy',
  },
  {
    title: 'Aegis',
    subtitle: 'LLM evaluation & red-teaming framework',
    blurb:
      'Open-source CLI running 70+ attacks — prompt injection, jailbreaks, data leakage — across 6 LLM providers at 5× throughput. Hybrid scoring (deterministic checks, then LLM-as-judge) produces A–F report cards, and differential testing across model versions runs as a CI/CD regression gate.',
    tags: ['Python', 'asyncio', 'vLLM', 'FastAPI'],
    github: 'https://github.com/HarshKumar3014/Aegis',
  },
]

export const skillGroups = [
  { label: 'Languages', items: ['Python', 'SQL', 'TypeScript', 'JavaScript', 'C++', 'Bash'] },
  {
    label: 'Research',
    items: [
      'Activation Patching',
      'Ablation',
      'Activation Steering',
      'Circuit Discovery',
      'LLM Evaluation',
      'Quantization (NF4)',
    ],
  },
  {
    label: 'AI & LLMs',
    items: ['RL (GRPO)', 'Fine-Tuning (LoRA / SFT)', 'RAG', 'AI Agents', 'Multi-Agent Systems', 'MCP'],
  },
  {
    label: 'Frameworks',
    items: [
      'PyTorch',
      'HuggingFace',
      'PEFT',
      'vLLM',
      'LangChain',
      'LangGraph',
      'PydanticAI',
      'FastAPI',
      'scikit-learn',
      'AWS',
    ],
  },
]

export const awards = ['Finalist, National SAP Hackathon']
