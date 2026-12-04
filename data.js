/*
 * 只需要编辑这个文件，就能替换主页上的个人信息与条目。
 * 支持的少量 HTML 标签可用于加粗（<strong>）和链接（<a>）。
 */

const siteData = {
  profile: {
    name: "Yusong Zhao (赵郁松)",
    photo: "https://avatars.githubusercontent.com/u/175521266?v=4",
    photoAlt: "Yusong Zhao",
    bio: [
      'I am a senior undergraduate student in <strong>Statistics</strong> at <a href="https://www.cuhk.edu.cn/en">The Chinese University of Hong Kong, Shenzhen</a>, supervised by Prof. <a href="https://pinjiahe.github.io/">Pinjia He</a>. I was an exchange student at the <a href="https://www.upenn.edu/">University of Pennsylvania</a>.',
      'My research focuses on <strong>AI safety, AI agents, and data-centric AI</strong>. I am also interested in computer vision. I previously interned as an AI engineer at <strong>Huawei ADS BU</strong>.'
    ],
    links: [
      { label: "Email", url: "mailto:yusongzhao@link.cuhk.edu.cn" },
      { label: "Google Scholar", url: "https://scholar.google.com/citations?user=C41bH8UAAAAJ&hl=zh-CN&oi=sra" },
      { label: "Github", url: "https://github.com/beingbetter11643" }
    ]
  },

  news: [
    { date: "2026.12", text: '<strong>ResemBrick</strong> was accepted to <strong>AAAI 2027</strong>.' },
    { date: "2026.06", text: 'Released <strong>PaSBench-Video</strong>, a streaming-video benchmark for proactive safety warning.' },
    { date: "2026.05", text: 'Joined <strong>Huawei ADS BU</strong> as an AI engineering intern.' },
    { date: "2026", text: 'Received the <strong>SDS Capstone Outstanding Presentation Award (First Prize)</strong>.' }
  ],

  researchNote: "(* and † indicate equal contributions and corresponding authors, respectively.)",
  projects: [
    {
      title: "2nd RoCo Challenge @ IROS 2026: Brick Assembly",
      titleUrl: "https://rocochallenge.github.io/RoCo-IROS2026/",
      venue: "3rd in simulation · On-site finalist",
      links: [
        { label: "Brick Assembly track", url: "https://rocochallenge.github.io/RoCo-IROS2026/brick_assembly_overview.html" }
      ],
      description: "Contributed to a closed-loop robotic system for autonomous LEGO assembly. Developed two RGB-D networks to estimate grasp errors and in-hand brick pose, using point clouds to correct placements and slip feedback to adjust the pressing motion."
    },
    {
      title: "text2emotion: Lightweight Five-Class Sentiment Analysis",
      titleUrl: "https://doi.org/10.32614/CRAN.package.text2emotion",
      venue: "Project Leader · R package on CRAN",
      year: "2025",
      links: [
        { label: "CRAN", url: "https://doi.org/10.32614/CRAN.package.text2emotion" },
        { label: "code", url: "https://github.com/beingbetter11643/text2emotion" }
      ],
      description: "A lightweight R package for five-class sentiment analysis, achieving over 65% accuracy on the GoEmotions dataset. It uses TF-IDF and Random Forest, with a One-vs-Rest setup for multi-label tasks."
    },
    {
      title: "Vintagify: Translating Modern Images into Vintage Styles",
      titleUrl: "https://pypi.org/project/vintagify/",
      venue: "Independent Project · Python package on PyPI",
      year: "2025",
      links: [
        { label: "PyPI", url: "https://pypi.org/project/vintagify/" },
        { label: "code", url: "https://github.com/beingbetter11643/vintagify" }
      ],
      description: "A Python package built with CycleGAN to convert modern images into vintage-style artworks. It supports unpaired training and provides convenient tools for inference."
    }
  ],

  research: [
    {
      title: "PaSBench-Video: A Streaming Video Benchmark for Proactive Safety Warning",
      titleUrl: "https://aclanthology.org/2026.emnlp-main.1881/",
      image: "assets/pasbench-video.png",
      imageAlt: "PaSBench-Video benchmark preview",
      authors: "<strong>Yusong Zhao*</strong>, Yuejin Xie*, Youliang Yuan†, Junjie Hu, Juning Guo, Yujiu Yang, Pinjia He†",
      venue: "EMNLP 2026 (Main) · 15.3% acceptance rate",
      links: [
        { label: "ACL Anthology", url: "https://aclanthology.org/2026.emnlp-main.1881/" },
        { label: "arXiv", url: "https://arxiv.org/abs/2606.02443" }
      ],
      description: "A 740-video benchmark for evaluating proactive safety warning in multimodal large language models across driving, healthcare, daily-life, and industrial scenarios."
    },
    {
      title: "ResemBrick: Brick Reconstruction from Photographs with Perceptual Fidelity and Buildability",
      titleUrl: "https://arxiv.org/abs/2608.09597",
      image: "assets/lego-generation.png",
      imageAlt: "Multi-view image-to-LEGO research preview",
      authors: "Xilun Chen, Hanwen Wan, <strong>Yusong Zhao</strong>, Zexin Lin, Ruixiang Liao, Xiaoqiang Ji†",
      venue: "AAAI 2027 (accepted) · 13.2% acceptance rate",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2608.09597" }
      ],
      description: "A pose-free framework for reconstructing buildable LEGO models of single objects from multi-view images."
    }
  ],

  education: [
    '<strong>2023.09 - 2027.06 (expected)</strong>, B.Sc. in Statistics, <a href="https://www.cuhk.edu.cn/en">The Chinese University of Hong Kong, Shenzhen</a>.',
    '<strong>2025.09 - 2025.12</strong>, Exchange Program, <a href="https://www.upenn.edu/">University of Pennsylvania</a>.'
  ],

  experience: [
    '<strong>2026.05 - 2026.09</strong>, <strong>AI Engineering Intern</strong>, Model Pre-training Data Team, Huawei ADS BU.<span class="entry-detail">Developed a pretraining data strategy for autonomous driving that used scalable trajectory clustering and data selection to improve long-tail coverage and reduce redundancy across 10 million driving scenes. A model pretrained on half the data matched or exceeded the full-data baseline on 82% of 102 metrics across 21,000 test cases.</span>',
    '<strong>2025.06 - 2025.08</strong>, <strong>Algorithm Engineer</strong>, China Telecom Digital Intelligence.<span class="entry-detail">Constructed a military-domain knowledge graph with named entity recognition and relation extraction, and developed an intelligent hospital call-routing system integrating ASR, RAG agents, pretraining, and SFT.</span>'
  ],

  honors: [
    "<strong>2026</strong>, SDS Capstone 2026 Outstanding Presentation Award (First Prize).",
    "<strong>2024 - 2026</strong>, SDS Programme Dean's List Award.",
    "<strong>2024 - 2025</strong>, SDS USTF Award (Teaching Assistant, Optimization Course)."
  ],

  skills: [
    "<strong>Programming:</strong> Python, Java, C++, R, MATLAB.",
    "<strong>Models:</strong> BERT, T5, Whisper, CLIP, ViT, U-Net, GANs, and related architectures."
  ]
};

const byId = (id) => document.getElementById(id);

function renderSeparatedLinks(links) {
  return links
    .filter((link) => link.label && link.url)
    .map((link) => `<a href="${link.url}">${link.label}</a>`)
    .join('<span class="separator" aria-hidden="true">/</span>');
}

function renderProfile() {
  document.title = siteData.profile.name;
  byId("profile-name").textContent = siteData.profile.name;
  byId("profile-bio").innerHTML = siteData.profile.bio.map((paragraph) => `<p>${paragraph}</p>`).join("");
  byId("profile-links").innerHTML = renderSeparatedLinks(siteData.profile.links);

  const photo = byId("profile-photo");
  photo.src = siteData.profile.photo;
  photo.alt = siteData.profile.photoAlt || siteData.profile.name;
  byId("profile-photo-link").href = siteData.profile.photo;
}

function renderNews() {
  byId("news-list").innerHTML = siteData.news
    .map((item) => `<li><strong>[${item.date}]</strong>&nbsp;&nbsp; ${item.text}</li>`)
    .join("");
}

function renderItems(targetId, items) {
  const target = byId(targetId);

  if (!items.length) {
    target.innerHTML = '<p class="text-section empty-state">Items coming soon.</p>';
    return;
  }

  target.innerHTML = items
    .map(
      (item) => {
        const media = item.image
          ? `<div class="item-media">
              <a href="${item.image}" target="_blank" rel="noreferrer" aria-label="View full-size image for ${item.title}">
                <img src="${item.image}" alt="${item.imageAlt || ""}" loading="lazy">
              </a>
            </div>`
          : "";
        const authors = item.authors ? `${item.authors}<br>` : "";

        return `
        <article class="item${item.image ? "" : " item--text-only"}">
          ${media}
          <div class="item-copy">
            <a href="${item.titleUrl}"><span class="item-title">${item.title}</span></a><br>
            ${authors}
            <em>${item.venue}</em>${item.year ? `, ${item.year}` : ""}<br>
            <div class="item-links">${renderSeparatedLinks(item.links || [])}</div>
            <p>${item.description}</p>
          </div>
        </article>
      `;
      }
    )
    .join("");
}

function renderSimpleList(targetId, items) {
  byId(targetId).innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function renderSite() {
  renderProfile();
  renderNews();
  byId("research-note").textContent = siteData.researchNote;
  renderItems("projects-list", siteData.projects);
  renderItems("research-list", siteData.research);
  renderSimpleList("education-list", siteData.education);
  renderSimpleList("experience-list", siteData.experience);
  renderSimpleList("honors-list", siteData.honors);
  renderSimpleList("skills-list", siteData.skills);
}

renderSite();
