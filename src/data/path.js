// "My Path" — Experience & Education, grouped into country chapters.
// Dual-track: education (purple) on the left, work (cyan) on the right, theses (pink).
// The Master Thesis is the academia × industry bridge: Uni Hildesheim in cooperation with Halocline.
//
// NOTE: dates for MSA (B.Sc.) and Uni Hildesheim (M.Sc.) are left blank on purpose —
// fill `date:` for those two once you confirm the years and they'll render automatically.

export const TYPE_META = {
  work:      { accent: '#00e5ff', icon: 'briefcase',      label: 'Work',      side: 'right' },
  education: { accent: '#8b5cf6', icon: 'graduation-cap', label: 'Education', side: 'left'  },
  thesis:    { accent: '#ff2d95', icon: 'file-lines',     label: 'Thesis',    side: 'left'  },
}

export const CHAPTERS = [
  {
    id: 'egypt',
    flag: '🇪🇬',
    country: 'Egypt',
    title: 'Foundations',
    blurb: 'Where the engineering mindset took root — and where I first applied AI to a real-world problem.',
    image: '/images/egypt.png',
    items: [
      {
        id: 'msa',
        type: 'education',
        title: 'MSA University',
        subtitle: 'B.Sc. Electrical Communication & Electronic Systems Engineering (ECE)',
        org: 'October University for Modern Sciences & Arts',
        date: '',
        location: 'Cairo, Egypt',
        summary:
          'My engineering foundation — signals, electronics, embedded systems, and communications — the analytical backbone I later carried into machine learning and AI systems.',
        tags: ['Signal Processing', 'Electronics', 'Embedded Systems', 'Communications', 'C / C++'],
        links: [
          { label: 'University', href: 'https://msa.edu.eg/msauniversity/', icon: 'fa-solid fa-arrow-up-right-from-square', ghost: true },
        ],
      },
      {
        id: 'bsc-thesis',
        type: 'thesis',
        title: 'Bachelor Thesis',
        subtitle: 'Plant Wheat Detection Using AI',
        org: 'at MSA University',
        date: '',
        location: 'Cairo, Egypt',
        summary:
          'My first end-to-end machine-learning project: a Faster R-CNN computer-vision pipeline to detect and count wheat heads in field imagery — the spark that pulled me from electronics toward AI.',
        tags: ['Faster R-CNN', 'PyTorch', 'Computer Vision'],
        gallery: ['/images/w1.png', '/images/w2.png', '/images/w3.png', '/images/rcnn.png'],
        links: [
          { label: 'Code', href: 'https://github.com/MarcoAyman/Plant-Wheat-Detection-Using-Ai', icon: 'fa-brands fa-github', ghost: true },
        ],
      },
    ],
  },
  {
    id: 'germany',
    flag: '🇩🇪',
    country: 'Germany',
    title: 'Specialization',
    blurb: 'Graduate research and industry side by side — culminating in a thesis built with a company.',
    image: '/images/germany.png',
    items: [
      {
        id: 'hildesheim',
        type: 'education',
        title: 'University of Hildesheim',
        subtitle: 'M.Sc. Data Analytics',
        org: 'Universität Hildesheim',
        date: '',
        location: 'Hildesheim, Germany',
        summary:
          'Graduate specialization in data analytics and machine learning — the academic core behind my LLM, deep-learning, and MLOps work.',
        tags: ['Machine Learning', 'Deep Learning', 'Statistics', 'Data Mining', 'Big Data'],
        links: [
          { label: 'Programme', href: 'https://www.uni-hildesheim.de/studium/studieninteressierte/studiengaenge/masterstudium/data-analytics-msc/', icon: 'fa-solid fa-arrow-up-right-from-square', ghost: true },
        ],
      },
      {
        id: 'bosch',
        type: 'work',
        title: 'Robert Bosch Corporate Research',
        subtitle: 'Data Engineer',
        org: 'Robert Bosch GmbH',
        date: 'Mar 2023 – Sep 2023',
        location: 'Hildesheim, Germany',
        logo: '/images/bosch.png',
        summary:
          'Built data pipelines for deep-learning workflows and optimized a C++ image-inference stack, bridging offline labeling with online annotation.',
        tags: ['JSON/XML conversion for DL workflows', 'Offline → online annotation bridge', 'C++ inference optimization'],
        links: [
          { label: 'Company', href: 'https://www.bosch.com/', icon: 'fa-solid fa-arrow-up-right-from-square', ghost: true },
        ],
      },
      {
        id: 'halocline',
        type: 'work',
        title: 'Halocline GmbH & Co. KG',
        subtitle: 'AI Software Engineer',
        org: 'Halocline',
        date: 'Nov 2023 – Mar 2025',
        location: 'Osnabrück, Germany',
        logo: '/images/halo.png',
        summary:
          'Fine-tuned a custom Llama model inside a multi-stage LLM pipeline for industrial layout generation, benchmarked point-cloud segmentation (Softgroup, Mask3D), and migrated ML workflows to Linux. Also hosted my Master thesis.',
        tags: ['Fine-tuned Llama multi-stage LLM pipeline', 'JSON prompt pipelines for 2D/3D layouts', 'Softgroup & Mask3D benchmarking', 'Linux ML workflow migration'],
        hostsThesis: true,
        links: [
          { label: 'Company', href: 'https://halocline.io/', icon: 'fa-solid fa-arrow-up-right-from-square', ghost: true },
        ],
      },
      {
        id: 'msc-thesis',
        type: 'thesis',
        title: 'Master Thesis',
        subtitle: 'Leveraging LLMs for Industrial Layout Generation',
        org: 'Uni Hildesheim × Halocline',
        date: 'Completed 2025',
        location: 'Osnabrück / Hildesheim',
        summary:
          'Fine-tuned Llama 3 with QLoRA to generate valid industrial layouts from spatial constraints — conducted at the University of Hildesheim in cooperation with Halocline, bridging academic research and production AI.',
        tags: ['Llama 3', 'QLoRA', 'PyTorch', 'Evaluation Pipelines'],
        gallery: ['/images/terminal.png', '/images/wandb.png', '/images/trainloss.png', '/images/vs.png'],
        cooperation: {
          label: 'Academia × Industry',
          left: { name: 'Uni Hildesheim', icon: 'graduation-cap' },
          right: { name: 'Halocline', icon: 'building' },
        },
        links: [
          { label: 'Code', href: 'https://github.com/MarcoAyman/Industrial-Layout-LLM', icon: 'fa-brands fa-github', ghost: true },
        ],
      },
    ],
  },
]
