export type Lang = "en" | "ka";

export type ResourceType = "course" | "book" | "video" | "tool" | "platform";

export interface PhaseResource {
  name: string;
  type: ResourceType;
}

export interface Phase {
  id: number;
  title: string;
  subtitle: string;
  duration: string;
  color: string;
  accentColor: string;
  bgColor: string;
  icon: string;
  description: string;
  topics: string[];
  resources: PhaseResource[];
  advantage?: string;
  milestone: string;
}

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    links: { label: string; href: string }[];
  };
  hero: {
    badge: string;
    title1: string;
    title2: string;
    subtitle: string;
    stats: { label: string; value: string }[];
    cta: string;
    ctaSecondary: string;
    stackLabel: string;
    stackSuffix: string;
    scrollLabel: string;
  };
  roadmap: {
    badge: string;
    title: string;
    subtitle: string;
    topicsLabel: string;
    resourcesLabel: string;
    milestoneLabel: string;
    advantageLabel: string;
    phases: Phase[];
  };
  timeline: {
    badge: string;
    title: string;
    items: { period: string; tasks: string; color: string }[];
  };
  resources: {
    badge: string;
    title: string;
    subtitle: string;
    booksLabel: string;
    youtubeLabel: string;
    platformsLabel: string;
    communityLabel: string;
    books: { title: string; author: string; desc: string; tag: string; tagColor: string; tagBg: string }[];
    youtube: { name: string; desc: string; sub: string }[];
    platforms: { name: string; desc: string; highlight: boolean }[];
    communities: { name: string; desc: string }[];
    cta: {
      title: string;
      subtitle: string;
      highlights: string[];
      button: string;
    };
  };
  footer: {
    line1: string;
    line2: string;
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// ENGLISH
// ─────────────────────────────────────────────────────────────────────────────
const en: Translations = {
  meta: {
    title: "AI Engineer Roadmap — From Frontend Dev to AI Engineer",
    description:
      "Personal AI Engineering roadmap for React/Next.js developers. 7 phases, ~12 months, step-by-step guide to become a full-stack AI Engineer.",
  },
  nav: {
    brand: "Engineer Roadmap",
    links: [
      { label: "Roadmap", href: "#roadmap" },
      { label: "Timeline", href: "#timeline" },
      { label: "Resources", href: "#resources" },
    ],
  },
  hero: {
    badge: "PERSONAL ROADMAP · 2025",
    title1: "Become an",
    title2: "AI Engineer",
    subtitle:
      "From Frontend Developer to AI Engineer. A detailed, honest roadmap built for React/Next.js developers who want to break into AI.",
    stats: [
      { label: "Phases", value: "7" },
      { label: "Timeline", value: "~12 mo" },
      { label: "Your Stack", value: "React +" },
      { label: "End Goal", value: "AI Eng" },
    ],
    cta: "Start the Roadmap",
    ctaSecondary: "Resources",
    stackLabel: "Your Stack:",
    stackSuffix: "→ Big advantage!",
    scrollLabel: "Scroll",
  },
  roadmap: {
    badge: "The Roadmap",
    title: "7 Phase Journey",
    subtitle: "Sequential, practical, honest. Every phase builds on the previous.",
    topicsLabel: "Topics",
    resourcesLabel: "Resources",
    milestoneLabel: "Phase Milestone",
    advantageLabel: "Your Advantage",
    phases: [
      {
        id: 0,
        title: "Python Mastery",
        subtitle: "Foundation",
        duration: "2–4 weeks",
        color: "#a78bfa",
        accentColor: "#7c3aed",
        bgColor: "rgba(124, 58, 237, 0.08)",
        icon: "🐍",
        description:
          "Already know TypeScript? Python will feel familiar. The syntax is close to JS, and you'll cover the basics within a week.",
        topics: [
          "Variables, lists, dicts, sets, tuples",
          "Functions, lambda, list comprehensions",
          "OOP — classes, inheritance, dunder methods",
          "File I/O, JSON handling",
          "Virtual environments — venv / conda",
          "pip & package management",
          "Async/await (asyncio)",
          "Type hints (Python's TypeScript 😄)",
        ],
        resources: [
          { name: "Python.org Official Tutorial", type: "course" },
          { name: "Real Python — realpython.com", type: "platform" },
          { name: "Automate the Boring Stuff (free online)", type: "book" },
          { name: "Corey Schafer — YouTube Python Series", type: "video" },
        ],
        advantage:
          "TypeScript → Python transition in 1–2 weeks. Syntax is remarkably similar.",
        milestone: "Build a CLI tool in Python — file scraper or data converter",
      },
      {
        id: 1,
        title: "Math Foundations",
        subtitle: "ML Bedrock",
        duration: "4–6 weeks",
        color: "#67e8f9",
        accentColor: "#06b6d4",
        bgColor: "rgba(6, 182, 212, 0.08)",
        icon: "∑",
        description:
          "You don't need a PhD. You need solid intuition + the basics. 3Blue1Brown explains everything visually — best way to learn.",
        topics: [
          "Linear Algebra — vectors, matrices, dot product, transpose",
          "Matrix multiplication — the core of Deep Learning",
          "Statistics — mean, variance, distributions",
          "Probability — Bayes theorem, conditional probability",
          "Calculus — derivatives, chain rule, gradients",
          "Gradient Descent — the engine behind all ML",
          "Logarithms & exponentials (for loss functions)",
        ],
        resources: [
          { name: "3Blue1Brown — Linear Algebra (YouTube)", type: "video" },
          { name: "3Blue1Brown — Calculus (YouTube)", type: "video" },
          { name: "StatQuest with Josh Starmer (YouTube)", type: "video" },
          { name: "Khan Academy — Statistics", type: "course" },
          { name: "Mathematics for ML (free PDF)", type: "book" },
        ],
        advantage: undefined,
        milestone:
          "Understand Gradient Descent visually — implement it from scratch",
      },
      {
        id: 2,
        title: "Data Science Core",
        subtitle: "Working with Data",
        duration: "4–6 weeks",
        color: "#6ee7b7",
        accentColor: "#10b981",
        bgColor: "rgba(16, 185, 129, 0.08)",
        icon: "📊",
        description:
          "AI always starts with data. Here you'll learn how to load, clean, analyze, and visualize it.",
        topics: [
          "NumPy — arrays, broadcasting, vectorization",
          "Pandas — DataFrames, groupby, merge, pivot",
          "Matplotlib & Seaborn — data visualization",
          "Jupyter Notebooks — interactive development",
          "EDA — Exploratory Data Analysis",
          "Data cleaning — missing values, outliers",
          "Feature engineering basics",
          "Kaggle datasets — real world practice",
        ],
        resources: [
          { name: "Kaggle Learn — Free Micro-Courses", type: "platform" },
          { name: "Pandas Documentation", type: "course" },
          { name: "Python for Data Analysis (Wes McKinney)", type: "book" },
          { name: "Google Colab — Free GPU Notebooks", type: "tool" },
        ],
        advantage:
          "You've worked with APIs in frontend. Data pipelines are very similar!",
        milestone:
          "Kaggle Titanic dataset — full end-to-end analysis + visualization",
      },
      {
        id: 3,
        title: "Machine Learning",
        subtitle: "Classical ML",
        duration: "6–8 weeks",
        color: "#fbbf24",
        accentColor: "#f59e0b",
        bgColor: "rgba(245, 158, 11, 0.08)",
        icon: "🤖",
        description:
          "ML algorithm intuition + scikit-learn implementation. Start Kaggle competitions — the fastest way to learn.",
        topics: [
          "Supervised Learning — Linear/Logistic Regression, Decision Trees",
          "Ensemble methods — Random Forest, XGBoost, LightGBM",
          "Unsupervised — K-Means, PCA, DBSCAN",
          "Model Evaluation — accuracy, precision, recall, F1, AUC-ROC",
          "Cross-validation & Overfitting/Underfitting",
          "Feature Selection & Importance",
          "Hyperparameter Tuning — GridSearch, Optuna",
          "Scikit-learn Pipelines",
          "Kaggle competitions (Top 50% goal)",
        ],
        resources: [
          { name: "Hands-On ML (Aurélien Géron)", type: "book" },
          { name: "fast.ai — Practical ML for Coders", type: "course" },
          { name: "Kaggle Competitions", type: "platform" },
          { name: "StatQuest — ML algorithms explained", type: "video" },
        ],
        advantage: undefined,
        milestone:
          "Complete 2 Kaggle competitions. XGBoost model with full pipeline.",
      },
      {
        id: 4,
        title: "Deep Learning",
        subtitle: "Neural Networks",
        duration: "6–8 weeks",
        color: "#f472b6",
        accentColor: "#ec4899",
        bgColor: "rgba(236, 72, 153, 0.08)",
        icon: "🧠",
        description:
          "The core of modern AI. Learn PyTorch — it's the industry standard. fast.ai is the fastest path to practical deep learning.",
        topics: [
          "Neural Networks from scratch — forward/backward pass",
          "PyTorch fundamentals — tensors, autograd, nn.Module",
          "Training loops — optimizer, loss function, epochs",
          "CNNs — image classification (ResNet, EfficientNet)",
          "RNNs & LSTMs — sequence data",
          "Attention Mechanism — self-attention",
          "Transformers architecture — the foundation of all LLMs",
          "Transfer Learning & Fine-tuning",
          "HuggingFace Transformers library",
        ],
        resources: [
          { name: "fast.ai — Practical Deep Learning (free)", type: "course" },
          { name: "Andrej Karpathy — Neural Networks: Zero to Hero", type: "video" },
          { name: "PyTorch Official Tutorials", type: "course" },
          { name: "d2l.ai — Dive into Deep Learning (free book)", type: "book" },
        ],
        advantage:
          "TypeScript's type system → PyTorch tensor shapes will click fast!",
        milestone:
          "Build a GPT-2 style small LM from scratch in PyTorch. Karpathy's tutorial.",
      },
      {
        id: 5,
        title: "LLMs & Generative AI",
        subtitle: "Large Language Models",
        duration: "4–6 weeks",
        color: "#a78bfa",
        accentColor: "#8b5cf6",
        bgColor: "rgba(139, 92, 246, 0.08)",
        icon: "⚡",
        description:
          "The hottest area right now. Prompt engineering, RAG, fine-tuning. Your React/Next.js skills will shine here!",
        topics: [
          "Transformer architecture deep dive",
          "Tokenization — BPE, WordPiece",
          "Prompt Engineering — zero-shot, few-shot, CoT, ReAct",
          "RAG — Retrieval Augmented Generation",
          "Vector Databases — Pinecone, Chroma, Weaviate, pgvector",
          "Embeddings — text-embedding-ada-002, sentence-transformers",
          "Fine-tuning — LoRA, QLoRA, PEFT",
          "HuggingFace Hub — model registry",
          "Ollama — local LLMs",
        ],
        resources: [
          { name: "DeepLearning.AI — Short Courses (free)", type: "course" },
          { name: "Prompt Engineering Guide — promptingguide.ai", type: "platform" },
          { name: "OpenAI Cookbook — GitHub", type: "platform" },
          { name: "LLM Visualization — bbycroft.net/llm", type: "tool" },
        ],
        advantage:
          "React skills → build AI chat UIs instantly! Streaming, SSE, WebSockets — you already know this.",
        milestone:
          "Build a RAG system — PDF upload + chat with your document. Full stack!",
      },
      {
        id: 6,
        title: "AI Engineering",
        subtitle: "Production AI Systems",
        duration: "Ongoing",
        color: "#34d399",
        accentColor: "#10b981",
        bgColor: "rgba(52, 211, 153, 0.08)",
        icon: "🚀",
        description:
          "The final destination. Build, deploy, and maintain AI-powered applications. Your entire stack feeds into this phase.",
        topics: [
          "LangChain & LangGraph — AI orchestration frameworks",
          "AI Agents — ReAct, tool use, function calling",
          "Multi-agent Systems — CrewAI, AutoGen",
          "OpenAI API, Anthropic API, Gemini API",
          "Streaming responses — SSE with React/Next.js",
          "AI evaluation — LLM-as-judge, RAGAS, TruLens",
          "Observability — LangSmith, Helicone, Langfuse",
          "Deployment — Vercel AI SDK, Modal, Railway",
          "Vector DB in production — indexing strategies",
          "Cost optimization — caching, batching, model routing",
          "AI Safety — guardrails, input/output validation",
        ],
        resources: [
          { name: "Vercel AI SDK — vercel.com/ai (perfect for Next.js!)", type: "tool" },
          { name: "LangChain Docs + LangSmith", type: "platform" },
          { name: "Anthropic API Docs", type: "platform" },
          { name: "Eugene Yan — Applied ML blog", type: "platform" },
          { name: "Latent Space podcast", type: "platform" },
        ],
        advantage:
          "Next.js + React + TypeScript + AI = FULL STACK AI ENGINEER. This is your competitive edge!",
        milestone:
          "Production AI app — users, auth, streaming, RAG, agents. Deploy and share it!",
      },
    ],
  },
  timeline: {
    badge: "Timeline",
    title: "12-Month Plan",
    items: [
      { period: "Month 1", tasks: "Python + Math basics", color: "#7c3aed" },
      { period: "Month 2–3", tasks: "Math + Data Science", color: "#06b6d4" },
      { period: "Month 4–5", tasks: "Classical ML + Kaggle", color: "#10b981" },
      { period: "Month 6–7", tasks: "Deep Learning + PyTorch", color: "#f59e0b" },
      { period: "Month 8–9", tasks: "LLMs + RAG + Embeddings", color: "#ec4899" },
      { period: "Month 10–12", tasks: "AI Engineering + Build + Ship", color: "#34d399" },
    ],
  },
  resources: {
    badge: "Resources",
    title: "Best Resources",
    subtitle: "Hand-picked — don't waste time researching",
    booksLabel: "📚 Books",
    youtubeLabel: "▶ YouTube Channels",
    platformsLabel: "🌐 Platforms",
    communityLabel: "💬 Community",
    books: [
      {
        title: "Hands-On Machine Learning",
        author: "Aurélien Géron",
        desc: "The best practical ML book. Scikit-learn + TensorFlow + PyTorch.",
        tag: "Must Read",
        tagColor: "#a78bfa",
        tagBg: "rgba(124, 58, 237, 0.15)",
      },
      {
        title: "Deep Learning",
        author: "Goodfellow, Bengio, Courville",
        desc: "Theory-heavy bible. Use as a reference. Free online.",
        tag: "Reference",
        tagColor: "#67e8f9",
        tagBg: "rgba(6, 182, 212, 0.12)",
      },
      {
        title: "Building LLM Apps",
        author: "Various (O'Reilly)",
        desc: "Practical LLM application development. RAG, agents, evaluation.",
        tag: "Practical",
        tagColor: "#6ee7b7",
        tagBg: "rgba(16, 185, 129, 0.12)",
      },
      {
        title: "Python for Data Analysis",
        author: "Wes McKinney (Pandas creator)",
        desc: "Written by the creator of Pandas. The data manipulation bible.",
        tag: "Foundation",
        tagColor: "#fde68a",
        tagBg: "rgba(245, 158, 11, 0.12)",
      },
    ],
    youtube: [
      {
        name: "Andrej Karpathy",
        desc: "Ex-Tesla/OpenAI Director. Neural Networks: Zero to Hero. Simply the best.",
        sub: "1.2M subscribers",
      },
      {
        name: "3Blue1Brown",
        desc: "Linear Algebra, Calculus, Neural Networks — everything visualized.",
        sub: "6M subscribers",
      },
      {
        name: "StatQuest with Josh Starmer",
        desc: "ML algorithms explained clearly. Statistics made accessible.",
        sub: "1.1M subscribers",
      },
      {
        name: "Yannic Kilcher",
        desc: "ML papers explained. State-of-the-art research made accessible.",
        sub: "400K subscribers",
      },
      {
        name: "Two Minute Papers",
        desc: "AI research breakthroughs. 2 minutes a week — latest AI news.",
        sub: "1.6M subscribers",
      },
    ],
    platforms: [
      {
        name: "fast.ai",
        desc: "Top-down practical approach. Free courses — Practical Deep Learning, Practical ML.",
        highlight: true,
      },
      {
        name: "DeepLearning.AI",
        desc: "Andrew Ng's platform. Short courses on LLMs. Free auditing.",
        highlight: false,
      },
      {
        name: "Kaggle",
        desc: "Competitions, datasets, free GPU notebooks. Best place to practice.",
        highlight: true,
      },
      {
        name: "HuggingFace",
        desc: "Model hub, datasets, spaces. GitHub of AI engineering.",
        highlight: false,
      },
      {
        name: "Papers With Code",
        desc: "Research papers + code implementations. Latest SOTA results.",
        highlight: false,
      },
      {
        name: "Google Colab",
        desc: "Free GPU/TPU notebooks. You'll do 70% of this roadmap here.",
        highlight: true,
      },
    ],
    communities: [
      { name: "r/MachineLearning", desc: "Research & discussion" },
      { name: "r/LocalLLaMA", desc: "Open source LLMs" },
      { name: "Latent Space (podcast)", desc: "AI engineering interviews" },
      { name: "HuggingFace Discord", desc: "Active ML community" },
      { name: "AI Engineer World's Fair", desc: "AI engineering conference" },
    ],
    cta: {
      title: "Your Unfair Advantage",
      subtitle:
        "Most AI engineers can't build frontends. You know React + Next.js + TypeScript.",
      highlights: [
        "React + AI SDK = Streaming Chat UI",
        "Next.js + API Routes = AI Backend",
        "TypeScript + Zod = Type-safe AI",
        "Tailwind = Beautiful AI apps",
      ],
      button: "Start Phase 0",
    },
  },
  footer: {
    line1: "Built with React Router v7 · Personal AI Engineer Roadmap · 2025",
    line2: "React + Next.js + TypeScript + Tailwind → AI Engineer",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// GEORGIAN
// ─────────────────────────────────────────────────────────────────────────────
const ka: Translations = {
  meta: {
    title: "AI ინჟინერის Roadmap — Frontend-დან AI Engineer-მდე",
    description:
      "პირადი AI Engineering roadmap React/Next.js developers-ისთვის. 7 ფაზა, ~12 თვე, ნაბიჯ-ნაბიჯ სახელმძღვანელო AI Engineer-ობამდე.",
  },
  nav: {
    brand: "ინჟინერის Roadmap",
    links: [
      { label: "Roadmap", href: "#roadmap" },
      { label: "გეგმა", href: "#timeline" },
      { label: "რესურსები", href: "#resources" },
    ],
  },
  hero: {
    badge: "პირადი ROADMAP · 2025",
    title1: "გახდი",
    title2: "AI ინჟინერი",
    subtitle:
      "Frontend Developer-დან AI Engineer-მდე. დეტალური, გულახდილი roadmap React/Next.js developers-ისთვის, ვინც AI-ში შეღწევა სურს.",
    stats: [
      { label: "ფაზა", value: "7" },
      { label: "დრო", value: "~12 თვე" },
      { label: "შენი Stack", value: "React +" },
      { label: "მიზანი", value: "AI Eng" },
    ],
    cta: "Roadmap-ის დაწყება",
    ctaSecondary: "რესურსები",
    stackLabel: "შენი Stack:",
    stackSuffix: "→ დიდი უპირატესობა!",
    scrollLabel: "გადაახვიე",
  },
  roadmap: {
    badge: "The Roadmap",
    title: "7 ფაზიანი მოგზაურობა",
    subtitle: "თანმიმდევრული, პრაქტიკული, გულახდილი. ყოველი ფაზა წინაზე აგებს.",
    topicsLabel: "თემები",
    resourcesLabel: "რესურსები",
    milestoneLabel: "ფაზის Milestone",
    advantageLabel: "შენი უპირატესობა",
    phases: [
      {
        id: 0,
        title: "Python-ის ათვისება",
        subtitle: "საფუძველი",
        duration: "2–4 კვირა",
        color: "#a78bfa",
        accentColor: "#7c3aed",
        bgColor: "rgba(124, 58, 237, 0.08)",
        icon: "🐍",
        description:
          "TypeScript იცი? Python მარტივია. Syntax ძალიან ჰგავს JS-ს — კვირაში გადახვევ basics-ზე.",
        topics: [
          "Variables, lists, dicts, sets, tuples",
          "ფუნქციები, lambda, list comprehensions",
          "OOP — კლასები, მემკვიდრეობა, dunder methods",
          "File I/O, JSON-თან მუშაობა",
          "ვირტუალური გარემო — venv / conda",
          "pip & პაკეტების მართვა",
          "Async/await (asyncio)",
          "Type hints (Python-ის TypeScript 😄)",
        ],
        resources: [
          { name: "Python.org ოფიციალური Tutorial", type: "course" },
          { name: "Real Python — realpython.com", type: "platform" },
          { name: "Automate the Boring Stuff (უფასოდ ონლაინ)", type: "book" },
          { name: "Corey Schafer — YouTube Python Series", type: "video" },
        ],
        advantage:
          "TypeScript → Python გადასვლა 1-2 კვირაში. Syntax ძალიან ახლოსაა.",
        milestone: "დაწერე CLI tool Python-ში — file scraper ან data converter",
      },
      {
        id: 1,
        title: "მათემატიკის საფუძვლები",
        subtitle: "ML-ის ბაზა",
        duration: "4–6 კვირა",
        color: "#67e8f9",
        accentColor: "#06b6d4",
        bgColor: "rgba(6, 182, 212, 0.08)",
        icon: "∑",
        description:
          "PhD არ გჭირდება. საკმარისია solid intuition + basics. 3Blue1Brown ყველაფერს ვიზუალურად ხსნის — სწავლის საუკეთესო გზა.",
        topics: [
          "Linear Algebra — ვექტორები, მატრიცები, dot product, transpose",
          "მატრიცათა გამრავლება — Deep Learning-ის core",
          "სტატისტიკა — საშუალო, variance, განაწილება",
          "ალბათობა — Bayes theorem, პირობითი ალბათობა",
          "კალკულუსი — წარმოებული, chain rule, გრადიენტი",
          "Gradient Descent — ყველა ML-ის ძრავა",
          "ლოგარითმები და ექსპონენტები (loss functions-ისთვის)",
        ],
        resources: [
          { name: "3Blue1Brown — Linear Algebra (YouTube)", type: "video" },
          { name: "3Blue1Brown — Calculus (YouTube)", type: "video" },
          { name: "StatQuest with Josh Starmer (YouTube)", type: "video" },
          { name: "Khan Academy — სტატისტიკა", type: "course" },
          { name: "Mathematics for ML (უფასო PDF)", type: "book" },
        ],
        advantage: undefined,
        milestone:
          "გაიგე Gradient Descent ვიზუალურად — implement it from scratch",
      },
      {
        id: 2,
        title: "Data Science-ის Core",
        subtitle: "Data-სთან მუშაობა",
        duration: "4–6 კვირა",
        color: "#6ee7b7",
        accentColor: "#10b981",
        bgColor: "rgba(16, 185, 129, 0.08)",
        icon: "📊",
        description:
          "AI-ს input ყოველთვის data-ა. ამ ეტაპზე გაიგებ როგორ ჩატვირთო, გაასუფთავო, გაანალიზო და ვიზუალიზაცია გააკეთო.",
        topics: [
          "NumPy — arrays, broadcasting, vectorization",
          "Pandas — DataFrames, groupby, merge, pivot",
          "Matplotlib & Seaborn — მონაცემთა ვიზუალიზაცია",
          "Jupyter Notebooks — ინტერაქტიული development",
          "EDA — Exploratory Data Analysis",
          "მონაცემების გასუფთავება — missing values, outliers",
          "Feature engineering-ის საფუძვლები",
          "Kaggle datasets — რეალური პრაქტიკა",
        ],
        resources: [
          { name: "Kaggle Learn — უფასო Micro-Courses", type: "platform" },
          { name: "Pandas Documentation", type: "course" },
          { name: "Python for Data Analysis (Wes McKinney)", type: "book" },
          { name: "Google Colab — უფასო GPU Notebooks", type: "tool" },
        ],
        advantage:
          "Frontend-ში APIs-ზე მუშაობდი — Data pipelines ძალიან მსგავსია!",
        milestone:
          "Kaggle-ზე Titanic dataset — სრული ანალიზი + ვიზუალიზაცია",
      },
      {
        id: 3,
        title: "Machine Learning",
        subtitle: "კლასიკური ML",
        duration: "6–8 კვირა",
        color: "#fbbf24",
        accentColor: "#f59e0b",
        bgColor: "rgba(245, 158, 11, 0.08)",
        icon: "🤖",
        description:
          "ML ალგორითმების intuition + scikit-learn-ით implementation. Kaggle competitions დაიწყე — ეს ყველაზე სწრაფი სწავლაა.",
        topics: [
          "Supervised Learning — Linear/Logistic Regression, Decision Trees",
          "Ensemble methods — Random Forest, XGBoost, LightGBM",
          "Unsupervised — K-Means, PCA, DBSCAN",
          "მოდელის შეფასება — accuracy, precision, recall, F1, AUC-ROC",
          "Cross-validation & Overfitting/Underfitting",
          "Feature Selection & Importance",
          "Hyperparameter Tuning — GridSearch, Optuna",
          "Scikit-learn Pipelines",
          "Kaggle competitions (Top 50% მიზანი)",
        ],
        resources: [
          { name: "Hands-On ML (Aurélien Géron)", type: "book" },
          { name: "fast.ai — Practical ML for Coders", type: "course" },
          { name: "Kaggle Competitions", type: "platform" },
          { name: "StatQuest — ML ალგორითმები ახსნილი", type: "video" },
        ],
        advantage: undefined,
        milestone:
          "Kaggle-ზე 2 competition დაასრულე. XGBoost model სრული pipeline-ით.",
      },
      {
        id: 4,
        title: "Deep Learning",
        subtitle: "ნეირონული ქსელები",
        duration: "6–8 კვირა",
        color: "#f472b6",
        accentColor: "#ec4899",
        bgColor: "rgba(236, 72, 153, 0.08)",
        icon: "🧠",
        description:
          "თანამედროვე AI-ს core. PyTorch ისწავლე — ეს industry standard-ია. fast.ai ყველაზე სწრაფი გზაა practical deep learning-მდე.",
        topics: [
          "ნეირონული ქსელები scratch-დან — forward/backward pass",
          "PyTorch fundamentals — tensors, autograd, nn.Module",
          "Training loops — optimizer, loss function, epochs",
          "CNNs — სურათების კლასიფიკაცია (ResNet, EfficientNet)",
          "RNNs & LSTMs — sequence data",
          "Attention Mechanism — self-attention",
          "Transformers არქიტექტურა — ყველა LLM-ის საფუძველი",
          "Transfer Learning & Fine-tuning",
          "HuggingFace Transformers library",
        ],
        resources: [
          { name: "fast.ai — Practical Deep Learning (უფასო)", type: "course" },
          { name: "Andrej Karpathy — Neural Networks: Zero to Hero", type: "video" },
          { name: "PyTorch ოფიციალური Tutorials", type: "course" },
          { name: "d2l.ai — Dive into Deep Learning (უფასო)", type: "book" },
        ],
        advantage:
          "TypeScript-ის type system → PyTorch-ის tensor shapes სწრაფად დაიჭერ!",
        milestone:
          "GPT-2 სტილის პატარა LM scratch-დან PyTorch-ში. Karpathy-ს tutorial.",
      },
      {
        id: 5,
        title: "LLMs & Generative AI",
        subtitle: "დიდი ენობრივი მოდელები",
        duration: "4–6 კვირა",
        color: "#a78bfa",
        accentColor: "#8b5cf6",
        bgColor: "rgba(139, 92, 246, 0.08)",
        icon: "⚡",
        description:
          "ახლა ყველაზე hot area. Prompt engineering, RAG, fine-tuning. შენი React/Next.js skills-ი აქ ყველაზე მეტ სარგებელს მოუტანს!",
        topics: [
          "Transformer არქიტექტურის სიღრმისეული შესწავლა",
          "Tokenization — BPE, WordPiece",
          "Prompt Engineering — zero-shot, few-shot, CoT, ReAct",
          "RAG — Retrieval Augmented Generation",
          "Vector Databases — Pinecone, Chroma, Weaviate, pgvector",
          "Embeddings — text-embedding-ada-002, sentence-transformers",
          "Fine-tuning — LoRA, QLoRA, PEFT",
          "HuggingFace Hub — მოდელების რეესტრი",
          "Ollama — ლოკალური LLMs",
        ],
        resources: [
          { name: "DeepLearning.AI — Short Courses (უფასო)", type: "course" },
          { name: "Prompt Engineering Guide — promptingguide.ai", type: "platform" },
          { name: "OpenAI Cookbook — GitHub", type: "platform" },
          { name: "LLM Visualization — bbycroft.net/llm", type: "tool" },
        ],
        advantage:
          "React skills → AI chat UI-ს instant-ად ააწყო! Streaming, SSE, WebSockets — ეს უკვე იცი.",
        milestone:
          "RAG სისტემა — PDF-ის ატვირთვა + დოკუმენტთან chat. სრული Full Stack!",
      },
      {
        id: 6,
        title: "AI Engineering",
        subtitle: "Production AI სისტემები",
        duration: "მიმდინარე",
        color: "#34d399",
        accentColor: "#10b981",
        bgColor: "rgba(52, 211, 153, 0.08)",
        icon: "🚀",
        description:
          "ეს არის მთავარი დანიშნულება. AI-powered applications build, deploy და maintain. შენი მთელი stack ემსახურება ამ ეტაპს.",
        topics: [
          "LangChain & LangGraph — AI orchestration frameworks",
          "AI Agents — ReAct, tool use, function calling",
          "Multi-agent Systems — CrewAI, AutoGen",
          "OpenAI API, Anthropic API, Gemini API",
          "Streaming responses — SSE React/Next.js-ით",
          "AI შეფასება — LLM-as-judge, RAGAS, TruLens",
          "Observability — LangSmith, Helicone, Langfuse",
          "Deploy — Vercel AI SDK, Modal, Railway",
          "Vector DB production-ში — indexing სტრატეგიები",
          "ხარჯების ოპტიმიზაცია — caching, batching, model routing",
          "AI Safety — guardrails, input/output ვალიდაცია",
        ],
        resources: [
          { name: "Vercel AI SDK — vercel.com/ai (Next.js-ისთვის იდეალური!)", type: "tool" },
          { name: "LangChain Docs + LangSmith", type: "platform" },
          { name: "Anthropic API Docs", type: "platform" },
          { name: "Eugene Yan — Applied ML blog", type: "platform" },
          { name: "Latent Space podcast", type: "platform" },
        ],
        advantage:
          "Next.js + React + TypeScript + AI = FULL STACK AI ENGINEER. ეს შენი competitive advantage-ია!",
        milestone:
          "Production AI app — მომხმარებლები, auth, streaming, RAG, agents. Deploy-ი და გაუზიარე!",
      },
    ],
  },
  timeline: {
    badge: "გეგმა",
    title: "12 თვის გეგმა",
    items: [
      { period: "თვე 1", tasks: "Python + მათემატიკის საფუძვლები", color: "#7c3aed" },
      { period: "თვე 2–3", tasks: "მათემატიკა + Data Science", color: "#06b6d4" },
      { period: "თვე 4–5", tasks: "კლასიკური ML + Kaggle", color: "#10b981" },
      { period: "თვე 6–7", tasks: "Deep Learning + PyTorch", color: "#f59e0b" },
      { period: "თვე 8–9", tasks: "LLMs + RAG + Embeddings", color: "#ec4899" },
      { period: "თვე 10–12", tasks: "AI Engineering + Build + Ship", color: "#34d399" },
    ],
  },
  resources: {
    badge: "რესურსები",
    title: "საუკეთესო რესურსები",
    subtitle: "Hand-picked — არ დახარჯო დრო research-ში",
    booksLabel: "📚 წიგნები",
    youtubeLabel: "▶ YouTube არხები",
    platformsLabel: "🌐 პლატფორმები",
    communityLabel: "💬 საზოგადოება",
    books: [
      {
        title: "Hands-On Machine Learning",
        author: "Aurélien Géron",
        desc: "ML-ის საუკეთესო პრაქტიკული წიგნი. Scikit-learn + TensorFlow + PyTorch.",
        tag: "Must Read",
        tagColor: "#a78bfa",
        tagBg: "rgba(124, 58, 237, 0.15)",
      },
      {
        title: "Deep Learning",
        author: "Goodfellow, Bengio, Courville",
        desc: "თეორიული ბიბლია. Reference-ად გამოიყენე. უფასოდ ონლაინ.",
        tag: "Reference",
        tagColor: "#67e8f9",
        tagBg: "rgba(6, 182, 212, 0.12)",
      },
      {
        title: "Building LLM Apps",
        author: "Various (O'Reilly)",
        desc: "LLM-ის პრაქტიკული application development. RAG, agents, evaluation.",
        tag: "პრაქტიკული",
        tagColor: "#6ee7b7",
        tagBg: "rgba(16, 185, 129, 0.12)",
      },
      {
        title: "Python for Data Analysis",
        author: "Wes McKinney (Pandas-ის შემქმნელი)",
        desc: "Pandas-ის creator-ის წიგნი. Data manipulation-ის ბიბლია.",
        tag: "საფუძველი",
        tagColor: "#fde68a",
        tagBg: "rgba(245, 158, 11, 0.12)",
      },
    ],
    youtube: [
      {
        name: "Andrej Karpathy",
        desc: "Tesla/OpenAI-ს ყოფილი Director. Neural Networks Zero to Hero. საუკეთესო.",
        sub: "1.2M სუბსქრაიბერი",
      },
      {
        name: "3Blue1Brown",
        desc: "Linear Algebra, Calculus, Neural Networks — ყველაფერი ვიზუალურად.",
        sub: "6M სუბსქრაიბერი",
      },
      {
        name: "StatQuest with Josh Starmer",
        desc: "ML ალგორითმები მარტივად ახსნილი. სტატისტიკა გასაგებად.",
        sub: "1.1M სუბსქრაიბერი",
      },
      {
        name: "Yannic Kilcher",
        desc: "ML papers ახსნილი. State-of-the-art კვლევა ხელმისაწვდომად.",
        sub: "400K სუბსქრაიბერი",
      },
      {
        name: "Two Minute Papers",
        desc: "AI კვლევის მიღწევები. კვირაში 2 წუთი — AI-ს სიახლეები.",
        sub: "1.6M სუბსქრაიბერი",
      },
    ],
    platforms: [
      {
        name: "fast.ai",
        desc: "Top-down პრაქტიკული მიდგომა. უფასო კურსები — Practical Deep Learning, Practical ML.",
        highlight: true,
      },
      {
        name: "DeepLearning.AI",
        desc: "Andrew Ng-ის პლატფორმა. Short courses LLM-ებზე. უფასო auditing.",
        highlight: false,
      },
      {
        name: "Kaggle",
        desc: "Competitions, datasets, უფასო GPU notebooks. ვარჯიშის საუკეთესო ადგილი.",
        highlight: true,
      },
      {
        name: "HuggingFace",
        desc: "Model hub, datasets, spaces. AI engineering-ის GitHub.",
        highlight: false,
      },
      {
        name: "Papers With Code",
        desc: "სამეცნიერო სტატიები + code implementations. უახლესი SOTA შედეგები.",
        highlight: false,
      },
      {
        name: "Google Colab",
        desc: "უფასო GPU/TPU notebooks. ამ roadmap-ის 70%-ს აქ გაივლი.",
        highlight: true,
      },
    ],
    communities: [
      { name: "r/MachineLearning", desc: "კვლევა & დისკუსია" },
      { name: "r/LocalLLaMA", desc: "Open source LLMs" },
      { name: "Latent Space (podcast)", desc: "AI engineering interviews" },
      { name: "HuggingFace Discord", desc: "აქტიური ML საზოგადოება" },
      { name: "AI Engineer World's Fair", desc: "AI engineering კონფერენცია" },
    ],
    cta: {
      title: "შენი Unfair Advantage",
      subtitle:
        "სხვა AI engineers-ს Frontend არ იციან. შენ React + Next.js + TypeScript იცი.",
      highlights: [
        "React + AI SDK = Streaming Chat UI",
        "Next.js + API Routes = AI Backend",
        "TypeScript + Zod = Type-safe AI",
        "Tailwind = მშვენიერი AI apps",
      ],
      button: "დაიწყე Phase 0",
    },
  },
  footer: {
    line1: "Built with React Router v7 · პირადი AI Engineer Roadmap · 2025",
    line2: "React + Next.js + TypeScript + Tailwind → AI Engineer",
  },
};

export const translations: Record<Lang, Translations> = { en, ka };
