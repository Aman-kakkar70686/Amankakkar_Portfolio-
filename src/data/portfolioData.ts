export interface CaseStudyDetail {
  context: string;
  challenge: string;
  approach: string[];
  outcomes: string[];
  liveUrl?: string;
  liveLabel?: string;
}

export interface ProjectMilestone {
  title: string;
  detail: string;
  badge: string;
}

export interface Project {
  id: string;
  wheelOrder: number;
  eyebrow: string;
  badge: string;
  title: string;
  subtitle: string;
  wheelHighlight: string;
  description: string;
  bullets: string[];
  tags: string[];
  metrics?: { value: string; label: string }[];
  milestones: ProjectMilestone[];
  specRole: string;
  specStack: string;
  specBenchmarks: string;
  specOutcome: string;
  liveUrl?: string;
  githubUrl?: string;
  caseStudy: CaseStudyDetail;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  bullets: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
}

export const PORTFOLIO_DATA = {
  name: 'Aman Kakkar',
  initials: 'AK',
  email: 'progresswithaman@gmail.com',
  phone: '+91 6350390906',
  linkedinUrl: 'https://www.linkedin.com/in/aman-kakkar-1a988127a',
  githubUrl: 'https://github.com/Aman-kakkar70686',
  eyebrow: 'AI PRODUCT MANAGEMENT · BENGALURU',
  subtitle: 'AI products that hold up in production, not just demos.',
  bio: 'I turn ambiguous briefs into measurable AI workflows—combining client discovery, prototyping, and LLM evaluation to ship 0-to-1 products with engineering. Previously delivered the VSL Logistics Portal at viki.ai.',
  heroMeta: [
    { label: 'PRODUCT WORK', value: 'AI Product Manager Intern · Viki.ai' },
    { label: 'CURRENTLY STUDYING', value: 'MCA · Kristu Jayanti University' },
  ],
  projects: [
    {
      id: 'zentriq',
      wheelOrder: 0,
      eyebrow: 'AI PRODUCT WORKSPACE',
      badge: 'FULL-STACK PLATFORM',
      title: 'Zentriq',
      subtitle: 'AI Product Management Intelligence',
      wheelHighlight: '97 Secured Endpoints · 86 Automated Tests · 0–100 Quality Engine',
      description:
        'An AI-powered Product Manager workspace for teams to manage tasks, draft structured PRDs, user stories, and QA cases with full traceability and measurable requirement quality.',
      bullets: [
        'Built with Python, FastAPI, Tailwind CSS, and PostgreSQL; integrated Gemini 2.5 Flash to draft structured PRDs, user stories, and QA cases with traceability.',
        'Created a Python requirement-intelligence engine with a 0–100 quality score and an evaluation pipeline tracking Precision, Recall, and F1.',
        'Implemented 97 JWT-secured REST endpoints and validated the platform with 86 automated Playwright and API tests.',
      ],
      metrics: [
        { value: '97', label: 'REST endpoints' },
        { value: '86', label: 'automated tests' },
        { value: '0–100', label: 'quality score' },
      ],
      tags: ['FastAPI', 'Gemini 2.5 Flash', 'Python', 'PostgreSQL'],
      milestones: [
        {
          title: 'PRD & Traceability Engine',
          detail: 'Automated PRD, user story, and QA case generation powered by Gemini 2.5 Flash.',
          badge: 'GEMINI 2.5',
        },
        {
          title: 'Requirement Quality Scorer',
          detail: 'Python intelligence engine scoring specifications 0–100 with Precision, Recall & F1 evals.',
          badge: '0–100 SCORE',
        },
        {
          title: 'Production Security & APIs',
          detail: '97 JWT-secured FastAPI REST endpoints backed by PostgreSQL persistence.',
          badge: '97 APIs',
        },
        {
          title: 'End-to-End Verification',
          detail: '86 automated Playwright UI and API integration tests validating critical flows.',
          badge: '86 TESTS',
        },
      ],
      specRole: 'Solo Builder · AI Product & Backend',
      specStack: 'Python · FastAPI · PostgreSQL · Gemini 2.5 Flash',
      specBenchmarks: '97 REST endpoints · 86 automated tests · P/R/F1 eval',
      specOutcome: 'Open-source AI PM workspace + walkthrough demo',
      githubUrl: 'https://github.com/Aman-kakkar70686/zentriq',
      caseStudy: {
        context:
          'Product and engineering teams often lose requirement clarity between discovery notes, PRDs, and QA test cases.',
        challenge:
          'Standard LLM drafting tools produce generic prose without enforcing acceptance-criteria completeness, traceability, or measurable quality.',
        approach: [
          'Architected a FastAPI + PostgreSQL backend with 97 JWT-secured REST endpoints and a clean Tailwind CSS workspace.',
          'Integrated Gemini 2.5 Flash to generate structured PRDs, user stories, and linked QA cases.',
          'Built a Python requirement-intelligence engine scoring requirements from 0–100 and an evaluation pipeline tracking precision, recall, and F1.',
        ],
        outcomes: [
          '97 JWT-secured REST endpoints covering workspaces, PRDs, sprints, and QA traceability.',
          '86 automated Playwright end-to-end and API tests validating critical user flows.',
          'Deterministic 0–100 requirement quality scoring paired with precision/recall/F1 benchmarks.',
        ],
      },
    },
    {
      id: 'viki-vikram-solar',
      wheelOrder: 1,
      eyebrow: '0-TO-1 ENTERPRISE LOGISTICS',
      badge: 'VIKI.AI × VIKRAM SOLAR',
      title: 'VSL Logistics Portal',
      subtitle: 'Viki.ai × Vikram Solar',
      wheelHighlight: '0-to-1 Ops Workflows & LLM Evaluation Harnesses',
      description:
        'Led operational discovery with Vikram Solar stakeholders to translate ground logistics workflows into technical specifications, 0-to-1 portal workflows, and automated LLM evaluation harnesses.',
      bullets: [
        'Conducted structured discovery with Vikram Solar operations stakeholders to map dispatch, tracking, and exception workflows.',
        'Translated ground logistics bottlenecks into technical specifications and shipped 0-to-1 VSL Logistics Portal workflows.',
        'Built automated LLM evaluation harnesses comparing models and prompt configurations across accuracy, latency, and production fit.',
      ],
      metrics: [
        { value: '0→1', label: 'portal workflows' },
        { value: 'May–Aug', label: '2026 internship' },
        { value: 'Eval', label: 'accuracy & latency' },
      ],
      tags: ['Python', 'LLM Benchmarking', 'Dispatch Ops', 'Spec Scoping'],
      milestones: [
        {
          title: 'Stakeholder Workflow Discovery',
          detail: 'Captured ground solar logistics rules directly from Vikram Solar operations teams.',
          badge: 'DISCOVERY',
        },
        {
          title: '0-to-1 Technical Specs',
          detail: 'Converted operational requirements into engineering-ready design docs and workflows.',
          badge: '0-TO-1 BUILD',
        },
        {
          title: 'Automated LLM Eval Harnesses',
          detail: 'Benchmarked candidate models and prompts for accuracy, latency, and production fit.',
          badge: 'BENCHMARKS',
        },
      ],
      specRole: 'AI Product Manager Intern · Viki.ai',
      specStack: 'Python · LLM Eval Harnesses · Design Docs',
      specBenchmarks: 'Accuracy, latency & production fit matrix',
      specOutcome: 'Shipped VSL Logistics Portal workflows',
      caseStudy: {
        context:
          'Enterprise solar logistics operations required a unified portal to replace fragmented manual tracking and accelerate exception resolution.',
        challenge:
          'Ground operations stakeholders had tacit workflow rules that needed to be captured accurately before engineering could build.',
        approach: [
          'Partnered directly with Vikram Solar operations stakeholders to document end-to-end logistics handoffs and edge cases.',
          'Authored technical specifications and design documents for the 0-to-1 VSL Logistics Portal build.',
          'Built automated evaluation harnesses to benchmark model and prompt configurations for accuracy, latency, and production reliability.',
        ],
        outcomes: [
          'Shipped 0-to-1 VSL Logistics Portal workflows aligned with real-world operations.',
          'Established repeatable LLM evaluation benchmarks for enterprise production readiness.',
        ],
      },
    },
    {
      id: 'santalum-classifier',
      wheelOrder: 2,
      eyebrow: 'COMPUTER VISION & EXPLAINABILITY',
      badge: 'PAID CLIENT ML DELIVERY',
      title: 'Santalum Classifier',
      subtitle: '5-Species Santalum Species Identification',
      wheelHighlight: '78.49% Test Accuracy (Grad-CAM) · 78.53% Weighted F1',
      description:
        'Multi-stage image classification pipeline across five Santalum species using EfficientNetV2-B2 + 6-View TTA, Grad-CAM explainability, Gradio web UI, technical report, and client walkthrough.',
      bullets: [
        'Classified five species (Santalum album, Santalum ellipticum, Santalum freycinetianum, Santalum haleakalae, Santalum paniculatum) across 1,240 fixed dataset images.',
        'Surpassed the client’s 72% benchmark under a strict data-freeze constraint—reaching 78.49% test accuracy and 78.53% weighted F1 via 6-View TTA.',
        'Delivered Grad-CAM visual explainability overlays, an interactive Gradio web interface, technical report, and execution guide.',
      ],
      metrics: [
        { value: '78.49%', label: 'test accuracy' },
        { value: '78.53%', label: 'weighted F1' },
        { value: '6-View', label: 'TTA boost' },
      ],
      tags: ['EfficientNetV2-B2', 'Grad-CAM', 'Gradio', 'PyTorch'],
      milestones: [
        {
          title: 'Beat 72% Target Under Data Freeze',
          detail: 'Achieved 78.49% accuracy on fixed 1,240-image dataset without expanding training data.',
          badge: '78.49% ACC',
        },
        {
          title: '6-View TTA & 300×300 Boost',
          detail: 'Lifted macro precision to 77.36%, macro recall to 74.91%, and macro F1 to 75.45%.',
          badge: '78.53% F1',
        },
        {
          title: 'Grad-CAM + Gradio Web UI',
          detail: 'Delivered interpretable heatmaps, Gradio app, technical report, and walkthrough video.',
          badge: '₹2,200 CLIENT',
        },
      ],
      specRole: 'Client ML Engineer · ₹2,200 Paid Delivery',
      specStack: 'Python · PyTorch · EfficientNetV2-B2 · Grad-CAM · Gradio',
      specBenchmarks: '78.49% acc (vs 72% target) · 78.53% weighted F1',
      specOutcome: 'Gradio app, Confusion Matrix, report & video',
      caseStudy: {
        context:
          'Paid client engagement (₹2,200) requiring accurate, explainable botanical image classification across five closely related Santalum species.',
        challenge:
          'Strict data-freeze constraints prevented altering or expanding the 1,240-image dataset while requiring performance above 72%.',
        approach: [
          'Trained EfficientNetV2-B2 across progressive splits (25% → 50% → 75% → 100%) and boosted resolution to 300×300 with 6-View TTA.',
          'Integrated Grad-CAM heatmaps so domain reviewers can verify attention on leaf venation and margins.',
          'Packaged a Gradio web interface, confusion matrix evaluation, technical report, and execution guide.',
        ],
        outcomes: [
          '78.49% test accuracy and 78.53% weighted F1 across all five Santalum species.',
          'Complete turnkey Gradio UI and documentation delivered to the client.',
        ],
      },
    },
    {
      id: 'neural-style-transfer',
      wheelOrder: 3,
      eyebrow: 'DEEP LEARNING & DIGITAL ART',
      badge: 'COMPLETED PROJECT',
      title: 'Neural Style Transfer',
      subtitle: 'CNN-Based Image Synthesis (VGG19)',
      wheelHighlight: 'Multi-level Feature Extraction & Artistic Blending',
      description:
        'A CNN-based image synthesis pipeline that extracts multi-level content and style representations from pre-trained VGG19 layers to blend photographic structure with artistic textures.',
      bullets: [
        'Extracted deep content representations (conv4_2) and multi-scale Gram-matrix style features (conv1_1 through conv5_1) using pre-trained VGG19.',
        'Applied iterative gradient optimization balancing weighted content and style loss for crisp, artifact-free synthesis.',
      ],
      metrics: [
        { value: 'VGG19', label: 'feature backbone' },
        { value: '5', label: 'style conv layers' },
        { value: 'Gram', label: 'texture matching' },
      ],
      tags: ['VGG19', 'CNN', 'PyTorch', 'Computer Vision'],
      milestones: [
        {
          title: 'VGG19 Feature Extractor',
          detail: 'Isolated intermediate convolutional activations separating structure from brushstroke style.',
          badge: 'CONV4_2',
        },
        {
          title: 'Gram-Matrix Style Loss',
          detail: 'Computed spatial feature correlations across five convolutional stages.',
          badge: 'MULTI-SCALE',
        },
        {
          title: 'Loss Optimization Pipeline',
          detail: 'Tuned content-to-style weighting ratios for high-contrast stylized outputs.',
          badge: 'SYNTHESIS',
        },
      ],
      specRole: 'Deep Learning Builder',
      specStack: 'Python · PyTorch · CNN · VGG19',
      specBenchmarks: 'Multi-level content + 5-layer Gram style loss',
      specOutcome: 'Reproducible stylized image synthesis pipeline',
      caseStudy: {
        context:
          'Computer vision project exploring feature representations in deep convolutional networks for artistic image synthesis.',
        challenge:
          'Preserving structural content fidelity while transferring rich brushstroke textures and color palettes.',
        approach: [
          'Extracted intermediate content and Gram-matrix style representations from pre-trained VGG19 layers.',
          'Tuned weighted content/style loss optimization loops in Python for crisp stylized outputs.',
        ],
        outcomes: [
          'Clean, reproducible Python implementation producing high-contrast stylized renders.',
        ],
      },
    },
    {
      id: 'breltz-hawky',
      wheelOrder: 4,
      eyebrow: 'CLIENT DISCOVERY & FDE',
      badge: 'PAID PROTOTYPE',
      title: 'Hawky.ai × Breltz Bags',
      subtitle: 'Returns & Margin Diagnostic',
      wheelHighlight: '~30% Returns & 22% → 9% Margin Recovery',
      description:
        'Paid client discovery & Forward Deployed Engineering prototype for Hawky.ai addressing Breltz Bags’ ~30% return rate, 22% to 9% contribution margin drop, and siloed Shopify/Meta/Unicommerce/Freshdesk/Myntra signals.',
      bullets: [
        'Diagnosed root causes behind a ~30% return rate and contribution margin compression from 22% down to 9%.',
        'Unified siloed Shopify, Meta Ads, Unicommerce, and Freshdesk signals to surface ad-creative and Myntra listing expectation mismatches.',
        'Delivered technical workflows, an executive one-pager, and a live working prototype at breltz-hawky-fde.netlify.app.',
      ],
      metrics: [
        { value: '~30%', label: 'return rate diagnosed' },
        { value: '22→9%', label: 'margin drop mapped' },
        { value: '5', label: 'siloed tools unified' },
      ],
      tags: ['Shopify & Meta Data', 'Root Cause Analysis', 'Prototype'],
      liveUrl: 'https://breltz-hawky-fde.netlify.app',
      githubUrl: 'https://github.com/Aman-kakkar70686/hawky.ai_prototype',
      milestones: [
        {
          title: 'Margin & Return Root-Cause Audit',
          detail: 'Connected ~30% return rate and 22% → 9% margin drop to expectation gaps.',
          badge: 'DIAGNOSTIC',
        },
        {
          title: '5-Tool Signal Unification',
          detail: 'Mapped workflows across Shopify, Meta, Unicommerce, Freshdesk, and Myntra.',
          badge: 'FDE WORKFLOW',
        },
        {
          title: 'Paid Prototype & One-Pager',
          detail: 'Shipped live Netlify prototype and executive decision brief for Hawky.ai.',
          badge: 'SHIPPED LIVE',
        },
      ],
      specRole: 'Forward Deployed Engineer · Paid Prototype',
      specStack: 'Shopify · Meta · Unicommerce · Freshdesk · Myntra',
      specBenchmarks: '~30% returns · 22%→9% margin recovery plan',
      specOutcome: 'Live Netlify prototype + GitHub repo + 1-pager',
      caseStudy: {
        context:
          'D2C luggage and accessories brand Breltz Bags faced rising return rates and margin erosion across marketplace and direct channels.',
        challenge:
          'Critical customer and order data was siloed across Shopify, Meta Ads, Unicommerce, and Freshdesk, masking expectation mismatches between ad creatives and Myntra product listings.',
        approach: [
          'Synthesized client discovery findings into a clear diagnostic linking ~30% return rates and the 22% → 9% contribution margin drop to listing/ad expectation gaps.',
          'Designed cross-tool technical workflows connecting Shopify, Meta, Unicommerce, and Freshdesk signals.',
          'Built and deployed an interactive working prototype alongside an executive one-pager for stakeholder alignment.',
        ],
        outcomes: [
          'Actionable executive one-pager framing ROI and root-cause levers.',
          'Live working prototype demonstrating unified return-intelligence workflows.',
        ],
        liveUrl: 'https://breltz-hawky-fde.netlify.app',
        liveLabel: 'Open live prototype',
      },
    },
  ] as Project[],
  experiences: [
    {
      period: 'MAY – AUGUST 2026',
      role: 'AI Product Manager Intern',
      company: 'Viki.ai',
      bullets: [
        'Led the 0-to-1 build of Vikram Solar’s VSL Logistics Portal, partnering with client operations stakeholders to turn real-world requirements into technical specs and shipped workflows.',
        'Scoped and prototyped AI features, comparing models and prompt configurations for accuracy, latency, and production fit.',
        'Built automated evaluation harnesses and documented findings in design documents.',
      ],
    },
    {
      period: 'MAY – AUGUST 2024',
      role: 'IT Intern',
      company: 'Arkle Consultancy Pvt. Ltd.',
      bullets: [
        'Worked with a four-person team on three company websites from Figma prototypes to responsive web interfaces and implemented and maintained the MySQL database.',
      ],
    },
  ] as ExperienceItem[],
  about: {
    heading: 'Product instincts, technical depth.',
    paragraph:
      'Aman pairs client discovery and stakeholder alignment with hands-on work in Python, APIs, and LLM evaluation. His focus is making AI workflows useful, measurable, and dependable.',
    researchLabel: 'Research & writing',
    researchTitle: 'Ethical Concerns of AI in Surveillance',
    education: [
      {
        period: '2025 – PRESENT',
        degree: 'Master of Computer Applications',
        institution: 'Kristu Jayanti University · Bengaluru, Karnataka',
      },
      {
        period: 'MAY 2025',
        degree: 'BCA in AI & Data Science',
        institution: 'Poornima University · Jaipur, Rajasthan',
      },
    ] as EducationItem[],
    skills: [
      'Fine-tuning',
      'LLM evaluation',
      'Agentic workflows',
      'Prompt engineering',
      'Client discovery',
      'Stakeholder management',
      'Product strategy',
      'Workflow discovery',
      'Root-cause analysis',
      'Rollout strategy',
      'Requirements analysis',
      'Python',
      'FastAPI',
      'REST APIs',
      'PostgreSQL',
      'Power BI',
      'Agile & Scrum',
      'UX',
      'Azure',
      'AWS EC2, S3, Lambda',
      'Unity',
    ],
    certificates: [
      'Microsoft Azure',
      'Microsoft Power BI',
      'NPTEL Public Speaking',
      'NPTEL Machine Learning',
    ],
  },
  assistantPrompts: [
    'What is Zentriq?',
    'How did Aman evaluate AI models at Viki.ai?',
    'How does Aman run client discovery?',
    'What is Aman studying now?',
  ],
};

export interface AssistantResponse {
  answer: string;
  followUps?: string[];
  sectionLink?: { label: string; href: string };
  triggerDiscovery?: boolean;
}

export function getPortfolioAssistantReply(query: string): AssistantResponse {
  const q = query.toLowerCase().trim();

  if (
    q.includes('daily routine') ||
    q.includes('personal life') ||
    q.includes('hobby') ||
    q.includes('hobbies') ||
    q.includes('sleep') ||
    q.includes('food') ||
    q.includes('movie') ||
    q.includes('girlfriend') ||
    q.includes('family') ||
    q.includes('weather') ||
    q.includes('religion') ||
    q.includes('politics')
  ) {
    return {
      answer:
        'I only cover Aman Kakkar’s professional profile across four areas—Technical Side, Soft Skills, Strengths, and Weaknesses / Growth Areas—plus target AI PM / FDE roles and preferred locations (Bengaluru & New York City). Which of those would you like to explore?',
      followUps: [
        'What are Aman’s strengths?',
        'What are Aman’s soft skills?',
        'What are Aman’s growth areas?',
      ],
    };
  }

  if (q.includes('weakness') || q.includes('growth') || q.includes('improve') || q.includes('mitigat')) {
    return {
      answer:
        'Aman’s key growth areas and how he mitigates them:\n• Early v1 scope creep: Locks MVP acceptance criteria upfront before building.\n• Model accuracy ceilings on fixed datasets (e.g., intra-genus visual overlap): Uses transparent error analysis and Grad-CAM explainability rather than overpromising.\n• Rapid prototyping pace: Pairs fast iteration with structured stakeholder and QA checkpoints.',
      followUps: ['What are Aman’s strengths?', 'What are Aman’s soft skills?'],
    };
  }

  if (q.includes('strength')) {
    return {
      answer:
        'Aman’s core strengths lie in translating ambiguous business and client problems into structured specs, working prototypes, and measurable evaluation harnesses—combining product/client discovery with hands-on technical execution and error analysis.',
      followUps: ['What are Aman’s soft skills?', 'What are Aman’s growth areas?'],
    };
  }

  if (q.includes('soft skill') || q.includes('communication') || q.includes('collaborat')) {
    return {
      answer:
        'Aman’s core soft skills include client-focused problem-solving, requirement analysis, workflow discovery, stakeholder communication, cross-functional collaboration, rapid prototyping, adaptability, and time management.',
      followUps: ['What are Aman’s strengths?', 'How does Aman run client discovery?'],
    };
  }

  if (q.includes('maxpayne') || q.includes('voice') || q.includes('excel') || q.includes('currently building') || q.includes('active build')) {
    return {
      answer:
        'Aman is actively building MaxPayne alongside Zentriq. MaxPayne is a desktop voice and live-screen AI assistant powered by Gemini (gemini-3.5-flash-lite) for:\n• Verbal task management and checking tasks\n• Conversational daily planning\n• Live screen reading and launching desktop apps and folders\n• Excel automation',
      followUps: ['What is Zentriq?', 'Where and when is Aman available?'],
    };
  }

  if (
    q.includes('location') ||
    q.includes('nyc') ||
    q.includes('new york') ||
    q.includes('bengaluru') ||
    q.includes('relocat') ||
    q.includes('when') ||
    q.includes('available') ||
    q.includes('full-time') ||
    q.includes('full time') ||
    q.includes('onsite') ||
    q.includes('noc') ||
    q.includes('analyst') ||
    q.includes('global') ||
    q.includes('january') ||
    q.includes('2027')
  ) {
    return {
      answer:
        'Aman is available for full-time onsite roles starting January 2027 via a college No Objection Certificate (NOC)—targeting AI Product Manager, Associate Product Manager (APM), Forward Deployed Engineer (FDE), and Business/Product Analyst roles in Bengaluru (and open to global opportunities).',
      followUps: ['What kind of AI PM work does Aman do?', 'What is Aman studying now?'],
    };
  }

  if (q.includes('ai pm') || q.includes('product work') || q.includes('what kind of') || q.includes('what does aman do')) {
    return {
      answer:
        'Aman builds AI products that hold up in production, not just demos. He turns ambiguous briefs into measurable AI workflows—combining client discovery, prototyping, and LLM evaluation to ship 0-to-1 products with engineering:\n• Previously delivered the 0-to-1 VSL Logistics Portal at viki.ai alongside automated LLM evaluation harnesses.\n• Built Zentriq (Python, FastAPI, PostgreSQL, Gemini 2.5 Flash) and paid client prototypes for Hawky.ai × Breltz Bags and the 5-species Santalum Classifier.',
      followUps: ['When is Aman available for full-time work?', 'What is Zentriq?'],
      sectionLink: { label: 'Explore Selected Work', href: '#projects' },
    };
  }

  if (
    q.includes('client discovery') ||
    q.includes('breltz') ||
    q.includes('hawky') ||
    q.includes('santalum') ||
    q.includes('stakeholder')
  ) {
    return {
      answer:
        'Aman runs client discovery by starting with ground-truth operational metrics and stakeholder interviews before writing specs:\n• Viki.ai × Vikram Solar: Partnered with operations teams to translate ground logistics into 0-to-1 VSL Logistics Portal specs and LLM eval harnesses.\n• Breltz Bags × Hawky.ai: Diagnosed a ~30% return rate and 22% → 9% margin drop across siloed Shopify, Meta, Unicommerce, and Freshdesk tools, delivering an executive one-pager and live prototype.\n• Santalum Classifier: Scoped a 5-species ML pipeline with Grad-CAM explainability, Gradio UI, docs, and walkthrough (78.49% test accuracy / 78.53% weighted F1).',
      followUps: [
        'Start Client / Hiring Discovery',
        'What is Zentriq?',
      ],
      sectionLink: { label: 'Explore Selected Work Wheel', href: '#projects' },
    };
  }

  if (q.includes('zentriq') || q.includes('prd') || q.includes('97') || q.includes('86')) {
    return {
      answer:
        'Zentriq is Aman’s full-stack AI product management workspace built with Python, FastAPI, Tailwind CSS, and PostgreSQL. It integrates Gemini 2.5 Flash to draft structured PRDs, user stories, and QA cases with full traceability.\n\nUnder the hood, Aman built a Python requirement-intelligence engine with a 0–100 quality score, an evaluation pipeline tracking Precision, Recall, and F1, 97 JWT-secured REST endpoints, and 86 automated Playwright + API tests.',
      followUps: [
        'How did Aman evaluate AI models at Viki.ai?',
        'How does Aman run client discovery?',
      ],
      sectionLink: { label: 'Explore Zentriq in Selected Work', href: '#projects' },
    };
  }

  if (
    q.includes('viki') ||
    q.includes('evaluat') ||
    q.includes('vikram') ||
    q.includes('vsl') ||
    q.includes('intern') ||
    q.includes('arkle') ||
    q.includes('mysql') ||
    q.includes('2024')
  ) {
    return {
      answer:
        'Aman has completed two internships:\n• viki.ai — AI Product Manager Intern (May 16, 2026 – August 20, 2026): Scoped and prototyped AI features, built LLM reliability benchmarks and automated evaluation harnesses, and led the 0-to-1 build of Vikram Solar’s VSL Logistics Portal.\n• Arkle Consultancy Pvt Ltd — IT Intern (May 2024 – August 2024): Collaborated in a 4-person team on 3 company websites using Figma, React.js responsive UI, and MySQL/SQL.',
      followUps: [
        'How does Aman run client discovery?',
        'What is Zentriq?',
      ],
      sectionLink: { label: 'See Experience section', href: '#experience' },
    };
  }

  if (
    q.includes('study') ||
    q.includes('educat') ||
    q.includes('mca') ||
    q.includes('bca') ||
    q.includes('degree') ||
    q.includes('university') ||
    q.includes('kristu') ||
    q.includes('poornima')
  ) {
    return {
      answer:
        'Aman is currently pursuing a Master of Computer Applications (MCA) at Kristu Jayanti University, Bengaluru (graduating in 2027).\n\nPreviously, he completed his BCA in AI & Data Science at Poornima University, Jaipur in May 2025.',
      followUps: ['What certificates does Aman hold?', 'What are Aman’s core skills?'],
      sectionLink: { label: 'View About & Education', href: '#about' },
    };
  }

  if (q.includes('neural') || q.includes('style') || q.includes('vgg') || q.includes('cnn') || q.includes('vision')) {
    return {
      answer:
        'Neural Style Transfer is a completed deep learning & computer vision project in Python. Aman used pre-trained VGG19 layers to extract content and style features and applied optimization techniques to blend the content of one image with the artistic style of another.',
      followUps: ['What is Zentriq?', 'How does Aman run client discovery?'],
      sectionLink: { label: 'Explore Selected Work', href: '#projects' },
    };
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('tool') || q.includes('practice')) {
    return {
      answer:
        'Aman bridges AI product strategy and hands-on engineering:\n• AI & ML: LLM evaluation harnesses, prompt engineering, fine-tuning, RAG pipelines, agentic workflows, CNN/VGG19 Neural Style Transfer, EfficientNetV2-B2 + Grad-CAM.\n• Engineering, Data & Cloud: Python, FastAPI, REST APIs, SQL, PostgreSQL, MySQL, Power BI, Figma, Docker, Azure, AWS (EC2, S3, Lambda).',
      followUps: ['What certificates does Aman hold?', 'What are Aman’s strengths?'],
      sectionLink: { label: 'Explore Areas of Practice', href: '#about' },
    };
  }

  if (q.includes('certif') || q.includes('azure') || q.includes('power bi') || q.includes('nptel') || q.includes('red hat')) {
    return {
      answer:
        'Aman holds five certifications: Microsoft Azure, Microsoft Power BI, NPTEL Public Speaking, NPTEL Machine Learning, and Red Hat IT Aptitude Test - India 2023.',
      followUps: ['What is Aman studying now?', 'Tell me about Aman’s research'],
      sectionLink: { label: 'View Certificates', href: '#about' },
    };
  }

  if (q.includes('research') || q.includes('surveillance') || q.includes('ethic') || q.includes('writ')) {
    return {
      answer:
        'Aman’s research and writing includes "Ethical Concerns of AI in Surveillance", exploring the product, privacy, and reliability responsibilities of deploying AI systems in sensitive environments.',
      followUps: ['How does Aman run client discovery?', 'How did Aman evaluate AI models at Viki.ai?'],
      sectionLink: { label: 'View Research in About', href: '#about' },
    };
  }

  if (
    q.includes('hire') ||
    q.includes('role') ||
    q.includes('problem') ||
    q.includes('project') ||
    q.includes('workflow') ||
    q.includes('need help') ||
    q.includes('looking for') ||
    q.includes('discovery')
  ) {
    return {
      answer:
        'Let’s run a quick Client / Hiring Discovery check so we can frame how Aman can help.\n\n1. What is the primary workflow bottleneck, AI reliability challenge, or role scope you’re hiring for?\n2. Which systems or teams are involved (e.g., LLM evaluation, internal ops portal, customer data)?\n3. What target outcome or timeline are you aiming for?',
      triggerDiscovery: true,
    };
  }

  return {
    answer:
      'Aman builds AI products that hold up in production, not just demos—turning ambiguous briefs into measurable AI workflows through client discovery, prototyping, and LLM evaluation. He delivered the VSL Logistics Portal at viki.ai, shipped paid prototypes for Hawky.ai × Breltz Bags and the Santalum Classifier, built Zentriq, and is pursuing his MCA at Kristu Jayanti University (available for full-time onsite roles starting January 2027 via college NOC).',
    followUps: [
      'What is Aman studying now?',
      'When is Aman available for full-time work?',
      'What kind of AI PM work does Aman do?',
    ],
  };
}
