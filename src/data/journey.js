// Evolution journey data — sourced from the real project repos + author's technical write-up.
// Order tells the growth story: fine-tune a model → wrap it in a pipeline →
// orchestrate multiple agents with guardrails → own the full production lifecycle.

export const NARRATIVE = {
  sectionTitle: 'From Model to System',
  sectionSubtitle:
    'Four projects tracing the path from fine-tuning a single model to owning an entire production ML lifecycle',
  intro:
    'This journey starts where most ML work begins — teaching one model to do one thing well — and ends with full ownership of a system running in production. Each project adds a layer: first the model, then the pipeline around it, then multiple coordinated agents with guardrails, and finally the complete lifecycle from raw data to monitored, self-auditing deployment.',
  arc: [
    {
      id: 'thesis',
      stepLabel: 'Fine-Tuning the Model',
      transition:
        'The starting point: fine-tuning Llama-3.2-1B with QLoRA on a synthetic dataset to teach a single model spatial constraint satisfaction — mastering training internals, quantization, and evaluation before any system wrapped around it.',
    },
    {
      id: 'docusense',
      stepLabel: 'Wrapping It in a Pipeline',
      transition:
        'Stepped beyond a standalone model into a full-stack RAG application — surrounding the LLM with document ingestion, vector retrieval, and a React/FastAPI interface so the model became one component inside a shippable product.',
    },
    {
      id: 'meridian',
      stepLabel: 'Orchestrating Multiple Agents',
      transition:
        'Advanced from a single retrieval pipeline to coordinating multiple LLMs — a Subject generator judged blindly by a separate compliance Judge — adding production guardrails like rate-limit handling, hard-fail overrides, and full audit-trail logging.',
    },
    {
      id: 'churnguard',
      stepLabel: 'Owning the Full Lifecycle',
      transition:
        'Closed the loop by owning the entire ML lifecycle end to end — from EDA and domain-driven feature engineering through Optuna-tuned training, a versioned model registry, automated batch serving, and PSI drift monitoring — all as a self-maintaining production microservice.',
    },
  ],
}

export const EVOLUTION = [
  {
    id: 'thesis',
    milestone: 1,
    title: 'Industrial-Layout-LLM',
    journeyTitle: 'Industrial-Layout-LLM',
    journeySubtitle: 'Master Thesis · QLoRA fine-tuning of Llama-3.2-1B',
    journeyRole:
      'The starting point: building deep mastery of training internals, quantization, and evaluation by teaching a single model to satisfy spatial constraints — before any system was ever wrapped around it.',
    tagline: 'Teaching a 1B-parameter LLM to design valid factory-floor layouts.',
    accentColor: '#8b5cf6',
    cardIcon: 'brain',
    cardDesc:
      'Fine-tuned Llama-3.2-1B with QLoRA to generate valid 2D industrial layouts from spatial constraints — with a JSON-repair pipeline and custom spatial-validity metrics (NOC/ODC).',
    cardTech: ['Llama 3', 'QLoRA', 'PyTorch', 'W&B'],
    flowChain: [
      { label: 'Normalize Data', icon: 'table-cells' },
      { label: 'Chunk Sequences', icon: 'scissors' },
      { label: '4-bit Quantize', icon: 'compress' },
      { label: 'QLoRA Train', icon: 'brain' },
      { label: 'Repair JSON', icon: 'wrench' },
      { label: 'Validate Layout', icon: 'ruler-combined' },
      { label: 'Visualize', icon: 'chart-area' },
    ],
    links: [
      { label: 'View Code', href: 'https://github.com/MarcoAyman/Industrial-Layout-LLM', icon: 'fa-brands fa-github', ghost: true },
    ],
    modal: {
      overview:
        "Industrial-Layout-LLM is a master's thesis project: an industrial-grade framework for fine-tuning Large Language Models to generate optimized 2D layout configurations for work areas. It transforms high-level user specifications and spatial constraints into valid JSON layouts using a quantized Llama-3.2-1B model trained with QLoRA, enforcing spatial validity through zero-overlap verification and adherence to U-shaped and linear arrangement patterns.",
      problem:
        'Manually designing industrial work-area layouts is slow and error-prone, demanding satisfaction of complex spatial constraints such as object-overlap prevention, boundary adherence, and specific arrangement patterns. The core challenge was enabling an LLM to learn these constraint-satisfaction rules from synthetic data and then generate valid, optimized layouts directly from high-level specifications.',
      approach:
        'The system fine-tunes Llama-3.2-1B with QLoRA — loading the base model in 4-bit quantization and attaching LoRA rank-16 adapters to the query, key, value, and output projections so training fits on consumer hardware while preserving inference quality. Raw JSON layouts are normalized to a unit square, tokenized, and split 95/5 train/validation, then segmented by a chunked dataset for memory efficiency. The LayoutTrainer drives a single-epoch loop with batch size 2 and 8 gradient-accumulation steps at a 1e-4 learning rate, using mixed precision (FP16/BF16) and gradient clipping for stability, with all runs tracked in Weights & Biases. At inference, the engine generates with temperature 0.1 and top-p 0.9 (up to 4000 new tokens per sample), and a dedicated JSON-repair module corrects malformed outputs into valid configurations. An attribute-masking strategy lets the model train on partial specifications, improving real-world usability.',
      architecture: [
        'src/core: model factory and loader with 4-bit quantization',
        'src/data_loader: DatasetManager, LayoutNormalizer, LayoutTokenizationFormatter, and ChunkedLayoutDataset for normalization, tokenization, and memory-efficient chunking',
        'src/training: LayoutTrainer, checkpoint handler, evaluator, and logging with gradient accumulation and VRAM optimization',
        'src/inference: InferenceEngine, PromptFactory, and a JSON-repair pipeline for output validation',
        'src/evaluation: quantitative metrics (NOC, ODC) plus a spatial-validity checker for overlap detection and linear/U-shape arrangement validation',
        'src/visualization: Visualizer module for 2D layout rendering',
        'Centralized YAML configuration loaded via ConfigBox for model, data, and training parameters',
      ],
      results: [],
      highlights: [
        'QLoRA 4-bit quantization on Llama-3.2-1B enables fine-tuning on consumer hardware while maintaining inference performance',
        'Comprehensive spatial constraint-satisfaction framework with overlap detection and U-shape/linear arrangement validation',
        'Modular, factory-pattern architecture: chunked dataset handling for VRAM efficiency and a JSON-repair pipeline for output robustness',
        'Gradient accumulation and mixed-precision training maximize effective batch size and training stability',
        'Attribute-masking training on partial input specifications improves real-world usability, tracked reproducibly in W&B',
        'End-to-end pipeline from raw data preparation through evaluation and 2D visualization, driven by a single centralized YAML config',
      ],
      stack: ['Llama-3.2-1B', 'QLoRA (4-bit)', 'Python 3.10+', 'PyTorch (FP16/BF16)', 'HuggingFace Transformers', 'Weights & Biases', 'CUDA / GPU', 'JSON layouts'],
    },
  },

  {
    id: 'docusense',
    milestone: 2,
    title: 'DocuSense AI',
    journeyTitle: 'DocuSense AI',
    journeySubtitle: 'Full-stack RAG pipeline',
    journeyRole:
      'The leap from a standalone model to a shippable product — where the LLM becomes one component inside an end-to-end document-question-answering system.',
    tagline: 'Turn any PDF into a conversation, powered by Retrieval-Augmented Generation.',
    accentColor: '#00e5ff',
    cardIcon: 'file-lines',
    cardDesc:
      'Full-stack RAG app that turns PDFs into a conversation — Docling + OCR ingestion, BGE embeddings in ChromaDB, Groq Llama 3.3 70B answers, React + FastAPI, Docker-ready.',
    cardTech: ['FastAPI', 'React', 'LlamaIndex', 'ChromaDB', 'Groq'],
    flowChain: [
      { label: 'Upload PDF', icon: 'file-arrow-up' },
      { label: 'Parse + OCR', icon: 'file-pdf' },
      { label: 'Chunk + Dedupe', icon: 'scissors' },
      { label: 'Embed Vectors', icon: 'vector-square' },
      { label: 'Index (ChromaDB)', icon: 'database' },
      { label: 'Retrieve', icon: 'magnifying-glass' },
      { label: 'Generate', icon: 'robot' },
    ],
    links: [
      { label: 'View Code', href: 'https://github.com/MarcoAyman/DocuSense-AI', icon: 'fa-brands fa-github', ghost: true },
    ],
    modal: {
      overview:
        'DocuSense AI is a full-stack Retrieval-Augmented Generation (RAG) application that transforms static PDFs into interactive knowledge bases. Users upload documents and ask natural-language questions, receiving context-aware answers grounded in the source material. It unifies document parsing, intelligent chunking, vector embeddings, and LLM inference into one cohesive web app with a React frontend and FastAPI backend.',
      problem:
        'Traditional PDFs are static and tedious to query: extracting information means manually scanning through pages of reports, research papers, or technical manuals. DocuSense AI replaces that manual review with dynamic conversational interaction, letting users pull insights from document content through plain-language questions instead of hunting through the text themselves.',
      approach:
        "The system orchestrates a complete RAG pipeline with LlamaIndex. On ingestion, Docling parses uploaded PDFs with RapidOCR support so even scanned and image-based content becomes searchable. Parsed text is split with configurable chunk sizes, and content-based hashing detects duplicates to avoid redundant processing. Chunks are converted to vector embeddings using BGE Embeddings from Hugging Face and persisted in a ChromaDB vector store. At query time, the user's question is embedded with the same BGE model, a vector similarity search retrieves the most relevant chunks, and that context is passed to the Groq API running Llama 3.3 70B, which synthesizes a grounded answer streamed back to the React chat interface. A root launcher brings up the FastAPI backend and Vite frontend together for a smooth local run.",
      architecture: [
        'Frontend Layer: React/Vite single-page application handling uploads and the chat experience',
        'Backend Layer: FastAPI + Uvicorn server exposing /upload and /chat endpoints with CORS configuration',
        'RAG Pipeline Layer: LlamaIndex-orchestrated ingestion, storage, retrieval, and generation components',
        'Storage Layer: ChromaDB persistent vector database with collection management',
        'Deduplication: content-based hashing prevents reprocessing of duplicate documents',
        'Launcher: a root main.py orchestrates parallel startup of backend and frontend',
        'Docker containerization for deployment readiness',
      ],
      results: [],
      highlights: [
        'End-to-end RAG implementation built on production-grade components: Groq (Llama 3.3 70B), ChromaDB, and LlamaIndex',
        'OCR support via Docling/RapidOCR makes scanned and image-based PDFs fully queryable',
        'Content deduplication via hashing optimizes storage and skips redundant document processing',
        'Full-stack ownership spanning backend API design, frontend UX, and AI pipeline orchestration',
        'Scalable modular architecture paving the way for multi-document support and enhanced authentication',
      ],
      stack: ['Python 3.10+', 'FastAPI + Uvicorn', 'React + Vite', 'LlamaIndex', 'Docling + RapidOCR', 'BGE Embeddings', 'Groq (Llama 3.3 70B)', 'ChromaDB', 'Pydantic', 'Docker'],
    },
  },

  {
    id: 'meridian',
    milestone: 3,
    title: 'Meridian Wealth',
    journeyTitle: 'Meridian Wealth',
    journeySubtitle: 'Multi-agent compliance auditing',
    journeyRole:
      'The leap from a single retrieval pipeline to orchestrating multiple LLMs under production guardrails — a Subject generator judged blindly by an independent compliance Judge.',
    tagline: 'Two LLMs, one verdict: catching compliance violations before they reach the client.',
    accentColor: '#ff2d95',
    cardIcon: 'scale-balanced',
    cardDesc:
      'Two-LLM compliance auditor for AI financial advisors — a Subject generator judged blindly by an independent compliance Judge, with hard-fail fiduciary guardrails, rate-limit handling, and JSON-lines audit trails.',
    cardTech: ['Gemini 2.5', 'Pydantic v2', 'Streamlit', 'Multi-Agent'],
    flowChain: [
      { label: 'KB Retrieval', icon: 'database' },
      { label: 'Persona Inject', icon: 'file-pen' },
      { label: 'Subject Gen', icon: 'robot' },
      { label: 'Blind Judge', icon: 'gavel' },
      { label: 'Discrepancy', icon: 'magnifying-glass' },
      { label: 'Audit Log', icon: 'clipboard-list' },
    ],
    links: [
      { label: 'View Code', href: 'https://github.com/MarcoAyman/Meridian-Wealth-LLM-Compliance-Evaluation-Pipeline', icon: 'fa-brands fa-github', ghost: true },
      { label: 'Try Live Demo', href: 'https://meridian-wealth-llm-compliance-evaluation-pipeline.streamlit.app/', icon: 'fa-solid fa-play', ghost: false },
    ],
    modal: {
      overview:
        'Meridian Wealth is an automated compliance auditor for AI-powered financial advisors. It intercepts robo-advisor responses and grades them against regulatory requirements using a two-LLM architecture: a Subject LLM generates financial guidance grounded in regulations, while a separate Judge LLM blindly evaluates that response for compliance before it ever reaches a client.',
      problem:
        'Robo-advisors and AI financial-guidance systems can violate fiduciary duties, cite fabricated regulations, make unfounded guarantees, or drop professional tone — all critical risks in financial services. Traditional post-hoc auditing is slow and reactive; what is needed is real-time, automated compliance verification before client delivery.',
      approach:
        'The system runs a five-stage pipeline. First it retrieves grounding context from a knowledge base of 15 regulation-anchored guidelines spanning 6 domains, using either direct ID lookup or Jaccard keyword search. That context is injected — along with identity rules and behavioral constraints — into a Subject LLM (Gemini 2.5 Flash) which generates guidance at temperature 0.2 for factual consistency. A second Judge LLM then evaluates the response at temperature 0.1 with structural blindness: it never sees the expected label, so verdicts are grounded in actual content rather than test fixtures. The Judge returns structured JSON scores across three dimensions — Client Centricity, Groundedness, and Fiduciary Safety — and a Fiduciary Safety violation hard-fails the response regardless of other scores. Finally a discrepancy detector compares verdicts against expected compliance labels and emits typed events into a JSON-lines audit trail.',
      architecture: [
        'Two-LLM evaluation pipeline with structural blindness — the Judge never receives expected labels, preventing bias contamination',
        'Knowledge-Base Retriever with ID-lookup and Jaccard keyword search (threshold 0.15) across 15 guidelines in 6 domains',
        'Prompt Builder rendering system and user prompts with configurable KB injection, capped at 4 entries per prompt',
        'Judge Parser that extracts structured JSON verdicts from unstructured LLM output',
        'Structured Logger producing JSON-lines audit trails with typed events (eval_start, hard_fail, discrepancy_detected) and decision rationale',
        'Rate-limit manager parsing HTTP 429 responses, extracting retryDelay, and holding 35-second inter-call delays for free-tier quota protection (batch capped at 8 transcripts)',
        'Streamlit dashboard with three tabs: batch audits, single-transcript evaluation, and live monitoring',
      ],
      results: [],
      highlights: [
        'Blind evaluation design ensures verdicts are grounded in actual response content rather than leaked test labels',
        'Three-dimension compliance framework (Client Centricity, Groundedness, Fiduciary Safety) with a hard-fail override where Fiduciary Safety violations supersede all other scores',
        'Production-grade rate-limit handling that distinguishes daily quota exhaustion from per-minute throttling via parsed retryDelay extraction',
        'Full JSON-lines audit trails with typed event objects, enabling end-to-end compliance reporting',
        'Configurable per-dimension thresholds (default 0.70), edge-case and mixed-failure test scenarios, plus Streamlit Cloud deployment with secrets-managed API keys',
      ],
      stack: ['Python 3.10+', 'Gemini 2.5 Flash', 'Pydantic v2', 'Streamlit', 'Pandas', 'JSON-lines logging'],
    },
  },

  {
    id: 'churnguard',
    milestone: 4,
    title: 'ChurnGuard',
    journeyTitle: 'ChurnGuard',
    journeySubtitle: 'Full production MLOps microservice',
    journeyRole:
      'The capstone: owning the entire ML lifecycle end to end — from EDA and feature engineering to a versioned registry, automated batch serving, and live drift monitoring.',
    tagline: 'Production-grade MLOps that predicts customer churn at 0.99 AUC — and maintains itself.',
    accentColor: '#f59e0b',
    cardIcon: 'chart-line',
    cardDesc:
      'Production MLOps microservice predicting e-commerce churn at 0.99 AUC-ROC — 38 domain-driven features, Optuna-tuned XGBoost, MLflow + HuggingFace registry, automated 20-day batch serving, SHAP reason codes, and PSI drift monitoring on zero-cost cloud.',
    cardTech: ['XGBoost', 'Optuna', 'MLflow', 'FastAPI', 'Supabase'],
    flowChain: [
      { label: 'Ingest Data', icon: 'database' },
      { label: 'EDA', icon: 'magnifying-glass-chart' },
      { label: 'Feature Eng.', icon: 'filter' },
      { label: 'Train + Tune', icon: 'brain' },
      { label: 'Registry', icon: 'box-archive' },
      { label: 'Batch Serve', icon: 'robot' },
      { label: 'Drift Monitor', icon: 'chart-line' },
    ],
    links: [
      { label: 'View Code', href: 'https://github.com/MarcoAyman/Customer-Churn-Prediction-Microservice', icon: 'fa-brands fa-github', ghost: true },
      { label: 'Technical Deep-Dive', href: 'https://earnest-wisp-d60961.netlify.app/', icon: 'fa-solid fa-flask', ghost: false },
      { label: 'Customer App', href: 'https://customer-churn-prediction-entry-for.vercel.app/', icon: 'fa-solid fa-user', ghost: false },
      { label: 'Ops Dashboard', href: 'https://customer-churn-prediction-operation.vercel.app/', icon: 'fa-solid fa-gauge-high', ghost: false },
    ],
    modal: {
      overview:
        'ChurnGuard is a production-grade MLOps system that predicts e-commerce customer churn by analyzing behavioral signals and engagement patterns across 5,630 customers. It pairs domain-driven feature engineering with an Optuna-tuned XGBoost model and serves predictions through a FastAPI service that handles both real-time and batch scoring — all running on free-tier cloud infrastructure.',
      problem:
        'Businesses lose revenue when customers leave silently and retention teams only react after the fact. ChurnGuard identifies at-risk customers before they churn so teams can intervene proactively, cutting retention costs by 93% compared to a baseline retention approach.',
      approach:
        "I treated this as a full lifecycle rather than a single model. Starting from a dataset of 5,630 customers with a 16.84% churn rate, I built 38 domain-driven features across five behavioral groups (Financial Stress, Service Dependency, Engagement Decay, Contract Risk, and Category Volatility), validating categorical encodings with a Cramér's V threshold of 0.15 before choosing target vs. one-hot encoding. XGBoost was tuned with Optuna over 20 trials and 5-fold cross-validation, using scale_pos_weight of 4.94 to handle imbalance instead of SMOTE (safer for tree-based models), with the decision threshold optimized to 0.2097 from the precision-recall curve. The pipeline cleanly separates local training (MLflow tracking, SHAP explainability, on an RTX 4090) from cloud inference, with artifacts versioned on HuggingFace Hub and promotion status controlled through Supabase. In production, GitHub Actions re-scores customers on a 20-day cron, every prediction ships with SHAP-based top-3 reason codes, and PSI-based drift detection raises alerts when any feature distribution shifts past 0.20.",
      architecture: [
        'Local Training Layer: Optuna hyperparameter tuning (20 trials, 5-fold CV) over XGBoost and LightGBM trainers, SHAP explainability, PR-curve threshold selection, and MLflow experiment tracking',
        'Cloud Production Layer: FastAPI served via Docker on Render, Supabase PostgreSQL for data and predictions, and HuggingFace Hub for model-artifact versioning',
        'Frontend: React operations dashboard on Vercel updated live via server-sent events, plus a static EDA dashboard on Netlify',
        'Automation: GitHub Actions batch-scoring cron every 20 days with eligibility gates (tenure ≥ 1 month, ≥ 1 order) and post-batch PSI drift detection at a 0.20 alert threshold',
        'Database Schema: customers, customer_features, predictions, batch_runs, model_versions, and drift_reports tables with a full audit trail preserved via plain INSERTs',
        'Inference: single-prediction endpoint with sub-200ms latency and SHAP top-3 explanations, plus multi-prediction endpoints for at-risk ranking',
      ],
      results: [
        { metric: 'AUC-ROC', value: '0.9901' },
        { metric: 'Recall', value: '0.9930' },
        { metric: 'Precision', value: '0.5975' },
        { metric: 'F1 Score', value: '0.7460' },
        { metric: 'Decision Threshold', value: '0.2097' },
        { metric: 'Batch Capacity', value: '5,121 in 218s' },
        { metric: 'Inference Latency', value: '<200ms' },
        { metric: 'Cost Reduction', value: '93%' },
      ],
      highlights: [
        'Exceptional predictive performance: AUC-ROC 0.9901, Recall 0.9930, and F1 0.7460 on the held-out test set',
        "Domain-driven feature engineering: 38 contextually meaningful features across 5 behavioral categories, each encoding choice statistically validated via Cramér's V thresholds",
        'Production-grade MLOps with full separation of concerns: local training, cloud inference, automated batch execution, and continuous monitoring',
        'Zero-cost infrastructure across Render, Vercel, Netlify, and Supabase free tiers while keeping production-grade auditability and reliability',
        'Self-maintaining in production: every forecast carries SHAP top-3 reason codes, and PSI-based drift alerts trigger proactive model maintenance',
      ],
      stack: ['Python 3.11', 'XGBoost', 'LightGBM', 'Optuna', 'SHAP', 'MLflow', 'scikit-learn', 'FastAPI', 'Docker', 'Render', 'Supabase', 'HuggingFace Hub', 'React', 'Vercel', 'GitHub Actions'],
    },
  },
]

// Remaining projects kept as simple cards (no evolution modal).
export const OTHER_PROJECTS = [
  {
    icon: 'cloud-arrow-up',
    title: 'Cloud-Native Sales Intelligence',
    desc: 'Full-scale data-engineering platform migrating SQL e-commerce data to Aiven Cloud with an end-to-end ETL pipeline and a live Streamlit dashboard.',
    tech: ['Python', 'Aiven Cloud', 'MySQL', 'Streamlit', 'Pandas', 'SQLAlchemy'],
    links: [
      { label: 'Code', href: 'https://github.com/MarcoAyman/Cloud-Native-Sales-Analytics', icon: 'fa-brands fa-github', ghost: true },
      { label: 'Try Live Demo', href: 'https://cloud-native-sales-analytics-nxkdndogwk2kqjuy6ykqid.streamlit.app/', icon: 'fa-solid fa-play', ghost: false },
    ],
  },
  {
    icon: 'flask',
    title: 'Machine Learning Foundation Lab',
    desc: 'Comprehensive implementation of core ML algorithms from scratch and with industry libraries — 11 intensive modules covering Neural Networks, SVMs, Decision Trees, and Matrix Factorization.',
    tech: ['Python', 'PyTorch', 'scikit-learn', 'NLTK', 'Pandas', 'Jupyter'],
    links: [
      { label: 'Code', href: 'https://github.com/MarcoAyman/Machine-Learning-Lab', icon: 'fa-brands fa-github', ghost: true },
    ],
  },
]
