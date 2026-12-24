export type Point = {
  label: string;
  value: number;
  display: string;
  range?: [number, number];
  highlight?: boolean;
};

export type Figure = {
  title: string;
  note: string;
  remark: string;
  domain: [number, number];
  ticks: { value: number; label: string }[];
  reference?: { value: number; label: string };
  points: Point[];
};

export type Project = {
  id: string;
  title: string;
  area: string;
  description: string;
  finding: string;
  problem: string;
  approach: string[];
  results: string[];
  limits: string;
  credit?: string;
  techStack: string[];
  figure: Figure;
  screenshot?: { src: string; alt: string; width: number; height: number };
  githubUrl: string;
  demoUrl?: string;
};

const projects: Project[] = [
  {
    id: "codeatlas",
    title: "CodeAtlas",
    area: "Retrieval and LLMs",
    description:
      "Ask a question about any GitHub repository and get an answer cited to the exact file and line.",
    finding:
      "Adding the call graph raised multi-hop retrieval from 5% to 55%. Reranking alone made the top result worse, so I fused its ranking with the search ranking instead.",
    problem:
      "People ask about unfamiliar code in plain English, without knowing the function names. Keyword search misses those questions, and vector search misses answers spread over several functions that look nothing alike.",
    approach: [
      "Split code by structure with tree-sitter, so every chunk is a function, method or class with exact line numbers.",
      "Combined code embeddings with BM25 over split identifiers, then fused a cross-encoder reranker with the search ranking.",
      "Added callers and callees of the top hits from a call graph, for questions that span functions.",
      "Validated every citation the local model returns, and let it answer “not found” instead of guessing.",
      "Built an evaluation harness that compares six retrieval configurations on two open-source repositories.",
    ],
    results: [
      "On pallets/click (80 questions), Recall@5 rose from 0.38 with keyword search to 0.65 with the full pipeline.",
      "Both functions needed for a multi-hop question reached the context 55% of the time, up from 5% without the graph.",
      "Off-topic questions were refused 88 to 100% of the time.",
    ],
    limits:
      "Citing is still the weak point: answers cite the correct code 53 to 67% of the time with a 9B local model, measured on 15 questions per repository.",
    techStack: ["Python", "Qdrant", "tree-sitter", "BM25", "Cross-encoder reranking", "Ollama", "Docker"],
    figure: {
      title: "Multi-hop questions with all the needed code retrieved",
      note: "pallets/click, 20 multi-hop questions, 8 chunks of context",
      remark: "The call graph made the difference.",
      domain: [0, 0.6],
      ticks: [
        { value: 0, label: "0%" },
        { value: 0.2, label: "20%" },
        { value: 0.4, label: "40%" },
        { value: 0.6, label: "60%" },
      ],
      points: [
        { label: "Keyword (BM25)", value: 0, display: "0%" },
        { label: "Embeddings", value: 0.1, display: "10%" },
        { label: "Hybrid", value: 0.05, display: "5%" },
        { label: "Hybrid, fused reranker", value: 0.05, display: "5%" },
        { label: "With call graph", value: 0.55, display: "55%", highlight: true },
      ],
    },
    screenshot: {
      src: "/images/codeatlas-ask.jpg",
      alt: "CodeAtlas answering a question about the click library, with numbered citations beside the cited source code",
      width: 1280,
      height: 808,
    },
    githubUrl: "https://github.com/Piush2004/codeatlas",
  },
  {
    id: "hep-trigger-quantization",
    title: "HEP-Trigger Quantization Lab",
    area: "Deep learning and model compression",
    description:
      "A reproducible benchmark of how far a neural network can be compressed before it stops classifying particle jets well.",
    finding:
      "Six-bit weights cost almost nothing. Four-bit weights broke the model, and quantization-aware training recovered about 80% of that loss.",
    problem:
      "Collider triggers decide which events to keep within microseconds, on hardware with tight limits. Lower-precision weights help a network fit, but the accuracy cost has to be measured for each model and bit width.",
    approach: [
      "Trained PyTorch classifiers on the public hls4ml jet-tagging dataset, using 16 features and 5 jet classes.",
      "Compared post-training quantization with quantization-aware training at 8, 6 and 4 bits, over five random seeds.",
      "Repeated the study on a second, larger architecture to check that the pattern held.",
      "Checked fixed-point behaviour with hls4ml C-simulation.",
    ],
    results: [
      "INT8 matched full precision to within 0.0001 ROC-AUC, at roughly a quarter of the weight storage.",
      "INT4 after training lost 0.052 ROC-AUC. Training with quantization cut that loss to 0.010.",
      "An early mixed-precision result had been chosen on test data. I excluded it and reran the selection on validation data, where uniform INT6 won.",
    ],
    limits:
      "The data is simulated, the networks are small, and there is no FPGA synthesis or physical measurement. A gradient-boosted tree baseline is more accurate than the network; the case for the network is hardware deployment.",
    techStack: ["PyTorch", "Quantization (PTQ, QAT)", "hls4ml", "scikit-learn", "FastAPI", "pytest", "Docker"],
    figure: {
      title: "ROC-AUC by weight precision",
      note: "Mean of five seeds, bars show one standard deviation. Axis starts at 0.84.",
      remark: "Training for 4 bits wins most of it back.",
      domain: [0.84, 0.96],
      ticks: [
        { value: 0.84, label: "0.84" },
        { value: 0.88, label: "0.88" },
        { value: 0.92, label: "0.92" },
        { value: 0.96, label: "0.96" },
      ],
      points: [
        { label: "Full precision", value: 0.9343, display: "0.934", range: [0.9332, 0.9354] },
        { label: "INT8", value: 0.9342, display: "0.934", range: [0.9331, 0.9353] },
        { label: "INT6", value: 0.9329, display: "0.933", range: [0.9315, 0.9343] },
        { label: "INT4", value: 0.8819, display: "0.882", range: [0.8511, 0.9127] },
        { label: "INT4, trained for it", value: 0.9246, display: "0.925", range: [0.9228, 0.9264], highlight: true },
      ],
    },
    githubUrl: "https://github.com/Piush2004/hep-trigger-quantization-lab",
    demoUrl: "https://piush2004.github.io/hep-trigger-quantization-lab/",
  },
  {
    id: "synthetic-silence",
    title: "Synthetic Silence",
    area: "NLP research",
    description:
      "A study of whether embedding density can reveal when a language model lacks evidence, plus a Chrome extension that checks claims against sources.",
    finding:
      "It can’t. The signal was barely above chance on one dataset and reversed on another, so the extension relies on retrieved sources instead.",
    problem:
      "Language models state unsupported claims with full confidence. A cheap signal taken from the embedding space would be a convenient warning, but only if it holds outside the dataset it was found on.",
    approach: [
      "Measured nearest-neighbour density of claims against a FEVER reference set.",
      "Tested the same signal on AVeriTeC, a set of naturally occurring claims.",
      "Matched claims on length and vocabulary to rule out simple explanations for the reversal.",
      "Built a FastAPI service and Chrome extension that extract claims, search Wikipedia and OpenAlex, and return a verdict for each one.",
    ],
    results: [
      "AUROC was 0.546 on FEVER and 0.355 on AVeriTeC, where 0.5 is chance.",
      "Matching claims did not remove the reversal, which stayed at 0.335.",
      "On 100 FEVER claims, switching retrieval to Wikipedia raised accuracy on supported and refuted claims from 67% to 80%.",
    ],
    limits:
      "Overall verdict accuracy is 55% on 100 claims, because the default mode never answers “not enough information”. A second mode that does is built, but its evaluation is incomplete.",
    credit: "Built with Thrilok Manjunath.",
    techStack: ["Python", "Sentence embeddings", "NLI", "FastAPI", "TypeScript", "Chrome extension"],
    figure: {
      title: "How well density separates claims (AUROC)",
      note: "Bars show 95% confidence intervals",
      remark: "Below chance. The signal flipped!",
      domain: [0.1, 0.7],
      ticks: [
        { value: 0.1, label: "0.1" },
        { value: 0.3, label: "0.3" },
        { value: 0.5, label: "0.5" },
        { value: 0.7, label: "0.7" },
      ],
      reference: { value: 0.5, label: "chance" },
      points: [
        { label: "FEVER", value: 0.5463, display: "0.546", range: [0.5366, 0.5564] },
        { label: "AVeriTeC", value: 0.3545, display: "0.355", range: [0.2925, 0.4215], highlight: true },
        { label: "AVeriTeC, matched", value: 0.3353, display: "0.335", range: [0.2007, 0.4804], highlight: true },
      ],
    },
    githubUrl: "https://github.com/Piush2004/synthetic-silence",
  },
  {
    id: "question-paper-intelligence",
    title: "Question Paper Intelligence",
    area: "LLMs with constraint optimization",
    description:
      "Drafts university exam papers that follow a required structure, for a faculty member to review and approve.",
    finding:
      "A solver plans the paper and the language model only writes the questions. That passed every structural check in 9 of 9 pilot runs; prompting alone passed none.",
    problem:
      "An exam paper has hard rules on marks, course outcomes, difficulty mix and alternative questions. A language model asked for a whole paper returns the wrong number of questions and marks that don’t add up.",
    approach: [
      "Parsed real past papers into questions with marks, course outcomes and difficulty levels.",
      "Used the OR-Tools CP-SAT solver to allocate every slot, and to reject impossible blueprints with a reason.",
      "Generated several candidates per slot with a local 7B model, then filtered copies and ranked the rest.",
      "Rendered PDF and Word files and parsed them back to confirm the format survived.",
    ],
    results: [
      "The full system passed all structural checks in 9 of 9 runs, against 2 of 9 for retrieval with prompting.",
      "None of its questions matched a past question exactly or at 0.80 embedding similarity or higher.",
      "No difficulty classifier I trained beat a simple verb rule, so none is deployed.",
    ],
    limits:
      "This is a small pilot with no faculty rating, and the system is built to satisfy the checks it is scored on. It shows structural reliability, not better questions. A later full-paper test failed a content-completeness check.",
    techStack: ["Python", "OR-Tools CP-SAT", "RAG", "Qwen2.5 7B", "Ollama", "scikit-learn", "React"],
    figure: {
      title: "Pilot runs passing every structural check",
      note: "Three target papers, three seeds each",
      remark: "The solver did this, not the model.",
      domain: [0, 9],
      ticks: [
        { value: 0, label: "0" },
        { value: 3, label: "3" },
        { value: 6, label: "6" },
        { value: 9, label: "9 runs" },
      ],
      points: [
        { label: "Copy past questions", value: 0, display: "0" },
        { label: "Prompt only", value: 0, display: "0" },
        { label: "Retrieval and prompt", value: 2, display: "2" },
        { label: "Solver and model", value: 9, display: "9", highlight: true },
      ],
    },
    githubUrl: "https://github.com/Piush2004/christ-question-paper-generator",
  },
  {
    id: "qsci-platform",
    title: "QSCI Supply Chain Intelligence",
    area: "Forecasting and optimization",
    description:
      "Retail demand forecasting and delivery routing, comparing classical machine learning with quantum methods.",
    finding:
      "LightGBM trained on the full history had the lowest error. My first quantum test had a data leak, so I found it, fixed it and reran everything.",
    problem:
      "Quantum machine learning is often compared with weak baselines. I wanted a fair test on real retail demand, using the same target, the same horizon and no information from the future.",
    approach: [
      "Built LightGBM quantile forecasts on M5 retail data, evaluated with rolling-origin backtests.",
      "Trained variational quantum regressors on 4, 8 and 12 qubits in a simulator.",
      "Audited the quantum pipeline and found that test-day features were using real future sales. I reran everything without them.",
      "Compared QAOA and simulated annealing with OR-Tools on delivery routing.",
    ],
    results: [
      "LightGBM reduced error by 28% against a seasonal baseline in a five-fold backtest.",
      "Corrected quantum error was 31 to 35%, against 26% for LightGBM on the full history. Over 14 test days the difference was not statistically significant.",
      "Given only the short window the quantum model could handle, LightGBM did worse, at 45%.",
    ],
    limits:
      "Forecasting results come from one product series and 14 test days, on a simulator. They say nothing general about quantum advantage in either direction.",
    techStack: ["LightGBM", "Qiskit", "OR-Tools", "MLflow", "FastAPI", "Next.js"],
    figure: {
      title: "Forecast error (wMAPE, lower is better)",
      note: "One M5 series, 14-day horizon",
      remark: "More history beat fancier maths.",
      domain: [0, 50],
      ticks: [
        { value: 0, label: "0%" },
        { value: 25, label: "25%" },
        { value: 50, label: "50%" },
      ],
      points: [
        { label: "LightGBM, full history", value: 25.56, display: "25.6%", highlight: true },
        { label: "Quantum, 8 qubits", value: 31.06, display: "31.1%" },
        { label: "Seasonal baseline", value: 37.15, display: "37.2%" },
        { label: "LightGBM, short window", value: 45.41, display: "45.4%" },
      ],
    },
    githubUrl: "https://github.com/Piush2004/qsci-supply-chain-intelligence",
  },
];

export const profile = {
  name: "Piush Kole",
  role: "Data science student and freelance AI developer",
  headline: "I study data science and build AI and machine learning projects for people who need them.",
  summary:
    "MSc Data Science student at CHRIST University, Bengaluru, freelancing in AI, machine learning and Python backends.",
  availability: "Open to freelance projects and internships",
  contact: {
    emails: ["piushkole2004@gmail.com"],
    location: "Bengaluru, India",
  },
  socials: {
    linkedin: "https://www.linkedin.com/in/piush-kole2004",
    github: "https://github.com/Piush2004",
    resume:
      "https://docs.google.com/document/d/1DxGUISXkduRf9FkUJ4y02JXdnq2oEfKtZBRZhSb4_Po/export?format=pdf",
  },
  github: { username: "Piush2004" },
  projects,
  services: [
    {
      title: "Search and chat over your documents",
      description:
        "A question-answering tool for your files or codebase that shows where each answer came from.",
      example: "codeatlas",
    },
    {
      title: "Machine learning models",
      description:
        "Prediction, forecasting or classification on your data, tested against a simple baseline so you know if it’s worth using.",
      example: "qsci-platform",
    },
    {
      title: "AI features and APIs",
      description:
        "A Python backend that puts a language model to work inside your product, with checks on what it returns.",
      example: "question-paper-intelligence",
    },
  ],
  bio: [
    "I’m Piush, an MSc Data Science student at CHRIST University in Bengaluru. I’m from the data side of things: my bachelor’s was in data science too, at Techno India University in Kolkata, and I spent most of a year cleaning and managing real business data as an intern before I started building models.",
    "That work shaped how I build. A model is only as good as the data and the test behind it, so I spend as much time checking results as producing them. Several of my projects report that an idea didn’t work, or that I found a mistake in my own earlier result and fixed it.",
    "These days I work mostly on retrieval and language models, and on making neural networks smaller. I take on freelance projects alongside my degree, and I’m looking for an AI or machine learning internship or role.",
  ],
  principles: [
    { title: "Start with a simple baseline", text: "If a plain rule does the job as well as a model, I’ll tell you and use the rule." },
    { title: "Report what was measured", text: "Every number on this site comes from a recorded run, and each project page lists its limits." },
    { title: "Keep it checkable", text: "Answers cite their sources, code has tests, and experiments can be run again." },
  ],
  facts: [
    ["Based in", "Bengaluru, India"],
    ["Studying", "MSc Data Science, until May 2027"],
    ["Languages", "English, Hindi and Bengali (native)"],
    ["Campus", "IEEE committee member, CHRIST University"],
    ["Award", "Second prize, Science Olympiad"],
  ],
  coursework: ["Machine Learning", "Deep Learning", "Computer Vision", "Data Structures"],
  campus:
    "I joined the IEEE committee at CHRIST University in December 2025. With a team of more than 20 people, we brought over 10 companies to our conference.",
  otherWork: [
    { title: "Silent Fleet Decision Desk", text: "Hackathon project that reads power-backup telemetry and ranks which customers to contact first.", href: "https://silent-fleet-decision-desk.vercel.app" },
    { title: "CodeRAG Voice Engineer", text: "Ask about a codebase out loud, and get cited answers and tested code fixes.", href: "https://github.com/Piush2004/coderag-voice-engineer" },
    { title: "Hospital Automation", text: "Prototype that handles appointments and reports with several cooperating AI agents.", href: "https://github.com/Piush2004/hospital-automation" },
    { title: "FaceChain", text: "Hackathon proof of concept that matches faces and records the result so tampering shows.", href: "https://github.com/Piush2004/facechain-goa-hackathon" },
    { title: "Sales Analysis Dashboard", text: "SQL data model and Power BI report covering revenue, products, customers and regions.", href: "https://github.com/Piush2004/sales-analysis-sql-powerbi" },
    { title: "Dragons of the Realm", text: "A 3D dragon game that runs in the browser, because not everything has to be useful.", href: "https://github.com/Piush2004/dragons-of-the-realm" },
  ],
  methods: [
    "RAG",
    "Hybrid search",
    "Reranking",
    "AI agents",
    "Model quantization",
    "Model evaluation",
    "Time-series forecasting",
    "Constraint optimization",
    "SQL",
  ],
  experience: [
    {
      title: "Data Executive Intern",
      company: "Cybertoss Pvt. Ltd., Kolkata",
      duration: "Jun 2024 – May 2025",
      points: [
        "Collected, cleaned and managed large datasets so reports were accurate and consistent.",
        "Researched and combined data from several sources to support business decisions.",
        "Improved data processing workflows with other teams to deliver analysis on time.",
      ],
    },
    {
      title: "Summer Intern",
      company: "RemarkSkill, KSHITIJ, IIT Kharagpur",
      duration: "Jun 2024",
      points: [
        "Trained in data analysis with Pandas, NumPy and Matplotlib.",
        "Built interactive reports in Power BI from real datasets.",
      ],
    },
  ],
  education: [
    {
      degree: "MSc Data Science",
      university: "CHRIST (Deemed to be University), Bengaluru",
      duration: "Jul 2025 – May 2027 (expected)",
    },
    {
      degree: "BSc (Honours) Data Science",
      university: "Techno India University, Kolkata",
      duration: "May 2022 – Apr 2025",
    },
  ],
  certifications: [
    { title: "AWS Cloud Practitioner Essentials", issuer: "AWS Academy", date: "2025", credentialUrl: null },
    { title: "Agentic AI in Action: RAG with LangChain", issuer: "Skillsoft", date: "2025", credentialUrl: null },
    { title: "Business Analysis Using Spreadsheets: Basics", issuer: "Coursera Project Network", date: "2025", credentialUrl: null },
    { title: "Python for Data Science & Machine Learning", issuer: "Udemy", date: "2023", credentialUrl: null },
  ],
};
