export type HowItWorks = {
  idea: string;
  steps: { title: string; text: string }[];
  example: { title: string; lines: { label: string; text: string }[]; remark: string };
  decisions: { question: string; answer: string }[];
};

export const howItWorks: Record<string, HowItWorks> = {
  codeatlas: {
    idea:
      "Think of a new developer asking a senior colleague about a codebase. The colleague doesn’t recite the whole project. They open the right two or three files, point at the lines, and explain. CodeAtlas does the same: find the right code first, then let a language model explain only that code and say where it came from.",
    steps: [
      { title: "Download the repository", text: "It clones the repo and pins the exact commit, so every line number it cites stays correct." },
      { title: "Cut the code into meaningful pieces", text: "A parser (tree-sitter) splits files by function, method and class instead of every so many characters. Each piece keeps its line range." },
      { title: "Map who calls whom", text: "It records which functions call each other. If a name is ambiguous it is dropped rather than guessed." },
      { title: "Index every piece twice", text: "Once by meaning, using code embeddings, and once by keywords, with names like fetchUserById split into “fetch user by id”." },
      { title: "Search both ways and combine", text: "A question runs through both indexes. The two ranked lists are merged by position, so their scores never need to be compared." },
      { title: "Rerank, then follow the calls", text: "A second model re-reads the top 30 results, and its order is blended with the search order. Callers and callees of the best hits then get reserved places in the final eight." },
      { title: "Answer with checked citations", text: "The local model sees only those eight numbered pieces. Citations to pieces that don’t exist are removed, and answers with none are flagged." },
    ],
    example: {
      title: "A real question on the click library",
      lines: [
        { label: "Question", text: "How does a group dispatch to its subcommands?" },
        { label: "Found", text: "8 pieces of code, including Group.invoke and Group.format_commands" },
        { label: "Answer", text: "It resolves the first available command from its commands mapping, then invokes that command’s callback" },
        { label: "Cited", text: "src/click/core.py, lines 2429 to 2493" },
      ],
      remark: "You can open those lines and check.",
    },
    decisions: [
      { question: "Why not just use embeddings?", answer: "They miss exact names, and keyword search misses plain-English questions. On click, keyword search alone reached 0.38 Recall@5; the combined pipeline reached 0.65." },
      { question: "Why blend the reranker instead of trusting it?", answer: "On its own it pushed the right answer down: Recall@1 fell from 0.31 to 0.28. Blending the two rankings brought it to 0.33." },
      { question: "Why a call graph?", answer: "Some answers need two functions that share no vocabulary. Similarity can’t connect them, but the call between them can." },
    ],
  },
  "hep-trigger-quantization": {
    idea:
      "A neural network is a long list of numbers, usually stored with 32 bits each. Storing them with 8, 6 or 4 bits is like measuring with a ruler that has fewer marks: smaller and cheaper, but every value gets rounded. This project measures how few marks you can get away with.",
    steps: [
      { title: "Load the particle data", text: "Each jet is described by 16 numbers and belongs to one of 5 types. The data is split into training, validation and test sets and checked for overlap." },
      { title: "Train the full-precision network", text: "A small network with 4,389 parameters learns to tell the jet types apart. This is the baseline everything is compared with." },
      { title: "Compress it after training", text: "Post-training quantization looks at the range of values in each layer and rounds everything to the nearest allowed level." },
      { title: "Or train it to expect rounding", text: "Quantization-aware training starts from the trained network and continues training with the rounding switched on, so the weights settle where rounding hurts less." },
      { title: "Repeat with five random seeds", text: "One run can be lucky. Five runs show both the average and how much results vary." },
      { title: "Check it against hardware arithmetic", text: "hls4ml simulates the fixed-point maths an FPGA would use, to see whether the network still behaves the same." },
    ],
    example: {
      title: "Rounding one weight of 0.30, in a layer ranging from −1 to 1",
      lines: [
        { label: "32-bit", text: "0.300, effectively exact" },
        { label: "8-bit", text: "256 levels, stored as 0.302" },
        { label: "4-bit", text: "16 levels, stored as 0.333" },
      ],
      remark: "Small error, times thousands of weights.",
    },
    decisions: [
      { question: "Why simulate the rounding?", answer: "PyTorch has real integer kernels for 8 bits but not for 6 or 4. Simulating all three the same way keeps the comparison fair. It also means I report accuracy and storage, not speed." },
      { question: "How does a network learn through rounding?", answer: "Rounding has no useful gradient, so training would stall. The straight-through estimator treats rounding as if it weren’t there on the backward pass." },
      { question: "Why throw out a good-looking result?", answer: "An early mixed-precision layout had been chosen using test scores, which makes them look better than they are. I chose again on validation data, and plain 6-bit won." },
    ],
  },
  "synthetic-silence": {
    idea:
      "Imagine a map where similar statements sit close together. If a new claim lands in a crowded area, there may be plenty of evidence like it. If it lands somewhere empty, perhaps nothing supports it. I tested whether that emptiness can be trusted as a warning sign, and built a claim checker that works whether or not it can.",
    steps: [
      { title: "Turn claims into points", text: "A sentence embedding model converts each claim into a list of numbers that captures its meaning." },
      { title: "Build a reference map", text: "Claims from the FEVER fact-checking dataset are placed on the map as the known territory." },
      { title: "Measure how empty the area is", text: "For each new claim, it measures the distance to its nearest neighbours. Further away means less familiar." },
      { title: "Test it somewhere else", text: "The same measurement runs on AVeriTeC, a different dataset of naturally occurring claims. This is where it failed." },
      { title: "Rule out easy explanations", text: "I matched claims on length and vocabulary, and also swapped the reference map. The failure stayed." },
      { title: "Check claims with real sources instead", text: "The Chrome extension pulls claims out of selected text, searches Wikipedia and OpenAlex, and gives a verdict based on what the sources say." },
    ],
    example: {
      title: "A bug I found by reading the mistakes",
      lines: [
        { label: "Claim", text: "The Monster is a restaurant by Eminem" },
        { label: "Went wrong", text: "The text was simplified to “The Monster is a restaurant”, losing the detail that made it false" },
        { label: "Fix", text: "Verdicts now use the claim exactly as written, and a test keeps it that way" },
      ],
      remark: "Read your errors, not just your scores.",
    },
    decisions: [
      { question: "Why publish a negative result?", answer: "The signal looked promising on one dataset. Without the second test, someone could have built a product on it. Showing where it breaks is the useful part." },
      { question: "Is the density score in the extension?", answer: "Only in a research mode, marked as not calibrated. Normal users see verdicts based on sources." },
      { question: "What happens when a search fails?", answer: "The extension shows an error and a retry button. It never shows “no sources found” when the search simply didn’t run." },
    ],
  },
  "question-paper-intelligence": {
    idea:
      "Setting an exam paper is two jobs. One is bookkeeping: marks must total correctly, every course outcome must be covered, difficulty must be balanced. The other is writing. Language models are poor at the first and decent at the second, so I gave the bookkeeping to a solver and left only the writing to the model.",
    steps: [
      { title: "Read past papers", text: "A parser turns real exam PDFs into questions with their marks, course outcome and difficulty level, and checks that each paper adds up to its printed total." },
      { title: "Check the teacher’s blueprint", text: "Impossible requests are refused with a reason before any model runs." },
      { title: "Plan every slot", text: "The OR-Tools CP-SAT solver decides the outcome, difficulty and topic for each question so that all the rules hold together." },
      { title: "Write several candidates", text: "A 7B model running locally writes a few options per slot, with similar past questions as reference." },
      { title: "Filter and rank", text: "Near-copies, incomplete questions and duplicates are removed. The rest are scored on level, topic fit and originality, then reviewed by a second model pass." },
      { title: "Validate and print", text: "The whole paper is checked again, exported to PDF and Word, and read back in to confirm nothing was lost." },
      { title: "A teacher decides", text: "Every paper is marked as a draft until a faculty member approves it." },
    ],
    example: {
      title: "Catching a bad request early",
      lines: [
        { label: "Request", text: "A 100-mark paper with sections worth 90 marks" },
        { label: "Reply", text: "“Sections add up to 90 marks but Max Marks is 100”" },
        { label: "Model calls", text: "None. It stops before generating anything" },
      ],
      remark: "Never let the model fix the maths.",
    },
    decisions: [
      { question: "Why not ask one model for the whole paper?", answer: "I tried it as a baseline. Asked for 13 to 25 questions, it returned anywhere from 3 to 28, with wrong totals. It passed none of 9 runs." },
      { question: "Why is there no trained difficulty classifier?", answer: "I trained several on 297 labelled questions and none beat a simple rule based on the question’s verb. The labels themselves were inconsistent, so I used the rule." },
      { question: "Why run the model locally?", answer: "Exam material is sensitive. With a local model, past papers and drafts never leave the machine." },
    ],
  },
  "qsci-platform": {
    idea:
      "A shop has to guess tomorrow’s sales: order too much and stock is wasted, too little and customers leave. This project forecasts that demand and plans deliveries, then asks a fair question. Do quantum methods help with either job today?",
    steps: [
      { title: "Prepare real sales data", text: "It uses daily sales of one grocery item from the M5 retail dataset, checked for gaps and duplicates." },
      { title: "Build clues from the past", text: "Yesterday’s sales, last week’s sales and rolling averages become the inputs to the model." },
      { title: "Forecast with LightGBM", text: "It predicts a low, middle and high estimate for each of the next 14 days, feeding its own predictions forward one day at a time." },
      { title: "Forecast with a quantum circuit", text: "The inputs are compressed to 4, 8 or 12 values, one per qubit, and a small trainable circuit learns the pattern in a simulator." },
      { title: "Plan delivery routes", text: "OR-Tools, simulated annealing and QAOA each solve the same routing problems, so cost and success rate can be compared directly." },
      { title: "Turn forecasts into decisions", text: "Forecasts feed stock-out risk, reorder points and a confidence score, and a person approves or rejects each recommendation." },
    ],
    example: {
      title: "The leak I had to fix",
      lines: [
        { label: "Forecasting", text: "Sales for 10 May, as part of a 14-day forecast made before 9 May" },
        { label: "The model saw", text: "“Yesterday’s sales: 72”, the real figure for 9 May" },
        { label: "The problem", text: "That day was also in the future. A real forecast wouldn’t have it" },
        { label: "The fix", text: "Use the model’s own prediction for 9 May, then rerun every quantum result" },
      ],
      remark: "Always ask: would I know this yet?",
    },
    decisions: [
      { question: "Why was the quantum model given less data?", answer: "Simulating quantum training is slow, so it could only use a short window. That’s why I also ran LightGBM on the same short window, where it did worse than the quantum model." },
      { question: "So did quantum win?", answer: "Not overall. LightGBM with its full history had the lowest error, and over only 14 days the gap wasn’t statistically significant either way." },
      { question: "What about routing?", answer: "OR-Tools solved every size I tried, up to 16 stops. Simulated annealing was reliable up to 8 stops and dropped sharply at 10 with the same settings." },
    ],
  },
};
