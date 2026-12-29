import PageOutline from "./page-outline";
import PublicationMedia from "./publication-media";

const publications = [
  {
    id: "a2world",
    name: "A2World",
    summary:
      "One dynamics prior for long-horizon world simulation and video-action policy learning.",
    keywords: ["World Models", "Video-Action Policies", "Robot Pretraining"],
    mediaAlt: "A2World action-conditioned world modeling and robot policy framework",
    category: "robotics",
    firstRelease: "2026-06",
    title: "Learning Transferable Dynamics Priors from Action to World Modeling",
    authors:
      "Ze Huang*, Jiahui Zhang*, Hairuo Liu, Chenxi Zhang, Ran Cheng, Li Zhang",
    venue: "European Conference on Computer Vision (ECCV), 2026",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2606.29501" },
      {
        label: "project",
        href: "https://logosintelligencelab.github.io/A2World/",
      },
    ],
  },
  {
    id: "uniugg",
    name: "UniUGG",
    summary:
      "A shared geometric-semantic representation for spatial understanding and novel-view generation.",
    keywords: ["3D Understanding", "Novel-View Generation", "Multimodal Models"],
    mediaAlt: "UniUGG unifies 3D understanding and generation with geometric-semantic features",
    category: "spatial-understanding",
    firstRelease: "2025-08",
    title:
      "UniUGG: Unified 3D Understanding and Generation via Geometric-Semantic Encoding",
    authors:
      "Yueming Xu*, Jiahui Zhang*, Ze Huang*, Yurui Chen, Yanpeng Zhou, Zhenyu Chen, Yu-Jie Yuan, Pengxiang Xia, Guowei Huang, Xinyue Cai, Zhongang Qi, Xingyue Quan, Jianye Hao, Hang Xu, Li Zhang",
    venue:
      "International Conference on Learning Representations (ICLR), 2026",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2508.11952" },
      { label: "project", href: "https://logosintelligencelab.github.io/UniUGG/" },
    ],
  },
  {
    id: "prophrl",
    name: "ProphRL",
    summary:
      "Improve robot action policies through reinforcement learning inside an action-conditioned world model.",
    keywords: ["World Models", "Reinforcement Learning", "Policy Post-Training"],
    mediaAlt: "ProphRL world-model simulation and reinforcement learning for robot policies",
    category: "robotics",
    firstRelease: "2025-11",
    title: "Reinforcing Action Policies by Prophesying",
    authors: "Jiahui Zhang*, Ze Huang*, Chun Gu, Zipei Ma, Li Zhang",
    venue: "AAAI Conference on Artificial Intelligence (AAAI), 2027",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2511.20633" },
      {
        label: "project",
        href: "https://logosintelligencelab.github.io/ProphRL/",
      },
    ],
  },
  {
    id: "4d-vla",
    name: "4D-VLA",
    summary:
      "Depth, visual history, and cross-scene calibration give action policies a consistent spatial frame.",
    keywords: ["Vision-Language-Action", "Spatial Reasoning", "RGB-D"],
    mediaAlt: "4D-VLA uses depth and temporal observations for calibrated robot action prediction",
    category: "robotics",
    firstRelease: "2025-06",
    title:
      "4D-VLA: Spatiotemporal Vision-Language-Action Pretraining with Cross-Scene Calibration",
    authors:
      "Jiahui Zhang*, Yurui Chen*, Yueming Xu, Ze Huang, Yanpeng Zhou, Yu-Jie Yuan, Xinyue Cai, Guowei Huang, Xingyue Quan, Hang Xu, Li Zhang",
    venue: "Advances in Neural Information Processing Systems (NeurIPS), 2025",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2506.22242" },
      { label: "project", href: "https://github.com/LogosRoboticsGroup/4D-VLA" },
    ],
  },
  {
    id: "spar",
    name: "SPAR",
    summary:
      "Seven million spatial question-answer pairs and a benchmark for perceiving and reasoning in 3D.",
    keywords: ["Spatial Reasoning", "SPAR-7M", "Vision-Language Models"],
    mediaAlt: "SPAR dataset and benchmark with spatial perception and reasoning examples",
    category: "spatial-understanding",
    firstRelease: "2025-03",
    title:
      "From Flatland to Space: Teaching Vision-Language Models to Perceive and Reason in 3D",
    authors:
      "Jiahui Zhang*, Yurui Chen*, Yanpeng Zhou, Yueming Xu, Ze Huang, Jilin Mei, Junhui Chen, Yu-Jie Yuan, Xinyue Cai, Guowei Huang, Xingyue Quan, Hang Xu, Li Zhang",
    venue:
      "Advances in Neural Information Processing Systems (NeurIPS), Datasets and Benchmarks Track, 2025",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2503.22976" },
      {
        label: "project",
        href: "https://logosintelligencelab.github.io/SPAR/",
      },
    ],
  },
  {
    id: "fdm",
    name: "FDM",
    summary:
      "Learn from future-state prediction during training and execute actions directly at inference.",
    keywords: ["Robot Foundation Models", "Future Supervision", "Action Prediction"],
    mediaAlt: "Forward Dynamics Models action-to-future training architecture",
    category: "robotics",
    firstRelease: "2026-10",
    title: "Forward Dynamics Models",
    authors:
      "Zipei Ma, Junzhe Jiang, Jiahui Zhang, Juntong Zhang, Chun Gu, Bozhou Zhang, Jiankang Deng, Xiatian Zhu, Li Zhang",
    venue: "arXiv preprint arXiv:2610.13117, 2026",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2610.13117" },
      {
        label: "project",
        href: "https://logosintelligencelab.github.io/FDM/",
      },
    ],
  },
  {
    id: "mola",
    name: "MoLA",
    summary:
      "Turn imagined future videos into executable robot controls through a mixture of latent actions.",
    keywords: ["Latent Actions", "Inverse Dynamics", "Video-to-Action"],
    mediaAlt: "MoLA extracts latent action representations from imagined future videos",
    category: "robotics",
    firstRelease: "2026-05",
    title:
      "From Imagined Futures to Executable Actions: Mixture of Latent Actions for Robot Manipulation",
    authors:
      "Yajie Li, Bozhou Zhang, Chun Gu, Zipei Ma, Jiahui Zhang, Jiankang Deng, Xiatian Zhu, Li Zhang",
    venue: "International Conference on Machine Learning (ICML), 2026",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2605.12167" },
      {
        label: "project",
        href: "https://logosintelligencelab.github.io/MoLA/",
      },
    ],
  },
  {
    id: "wovogen",
    name: "WoVoGen",
    summary:
      "Generate controllable, spatially consistent driving videos across multiple camera views.",
    keywords: ["Driving Simulation", "Video Generation", "4D World Volumes"],
    mediaAlt: "WoVoGen generates consistent driving scenes across multiple camera views",
    category: "driving-generation",
    firstRelease: "2023-12",
    title:
      "WoVoGen: World Volume-Aware Diffusion for Controllable Multi-Camera Driving Scene Generation",
    authors: "Jiachen Lu, Ze Huang, Zeyu Yang, Jiahui Zhang, Li Zhang",
    venue: "European Conference on Computer Vision (ECCV), 2024",
    links: [
      { label: "paper", href: "https://arxiv.org/abs/2312.02934" },
      { label: "project", href: "https://github.com/LogosIntelligenceLab/WoVoGen" },
    ],
  },
];

const publicationGroups = [
  { id: "robotics", title: "Robotics", outlineLabel: "Robotics" },
  {
    id: "spatial-understanding",
    title: "Spatial Understanding with Multimodal Large Models",
    outlineLabel: "Multimodal spatial understanding",
  },
  {
    id: "driving-generation",
    title: "Autonomous Driving and Generation",
    outlineLabel: "Driving & generation",
  },
].map((group) => ({
  ...group,
  publications: publications
    .filter((publication) => publication.category === group.id)
    .sort((a, b) => b.firstRelease.localeCompare(a.firstRelease)),
}));

const outlineSections = [
  { id: "top", label: "Overview" },
  { id: "research", label: "Research" },
  {
    id: "publications",
    label: "Publications",
    children: publicationGroups.map((group) => ({
      id: `publications-${group.id}`,
      label: group.outlineLabel,
    })),
  },
  { id: "blogs", label: "Blogs" },
];

function renderAuthors(authors: string) {
  return authors.split(/(Jiahui Zhang\*?)/g).map((part, index) =>
    part.startsWith("Jiahui Zhang") ? (
      <strong key={`${part}-${index}`}>{part}</strong>
    ) : (
      part
    ),
  );
}

export default function Home() {
  return (
    <div className="site-layout">
      <PageOutline sections={outlineSections} />
      <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Back to top">
          JZ
        </a>
        <nav aria-label="Primary navigation">
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#blogs">Blogs</a>
        </nav>
      </header>

      <article id="top">
        <section className="intro" aria-labelledby="intro-title">
          <div className="intro-copy">
            <h1 id="intro-title">I’m Jiahui Zhang.</h1>
            <p className="lead">
              I am currently a Ph.D. student at Fudan University, advised by{" "}
              <a
                href="https://lzrobots.github.io/"
                target="_blank"
                rel="noreferrer"
              >
                Prof. Li Zhang
              </a>
              .
            </p>
            <p>
              Before joining Fudan, I completed my undergraduate studies at
              Central South University.
            </p>
            <p>
              Please feel free to reach out. I would be delighted to connect,
              exchange ideas, and explore potential collaborations.
            </p>
          </div>

          <figure className="portrait-wrap">
            <img
              className="portrait"
              src="/jiahui-zhang.webp"
              alt="Jiahui Zhang seated in a garden"
            />
          </figure>
        </section>

        <section className="details" aria-labelledby="details-title">
          <h2 id="details-title">More information</h2>
          <ul className="link-list">
            <li>
              <span>Email</span>
              <span className="email-text">
                jiahzhang23 (at) m (dot) fudan (dot) edu (dot) cn
              </span>
            </li>
            <li>
              <span>Scholar</span>
              <a
                href="https://scholar.google.com/citations?hl=zh-CN&view_op=list_works&gmla=AO4B3js9ymliBvBNPutudO-IXVVcYnl77Hchyi57AQTqYxAsM5-PHmehmiNGCpfjQv7MmqDXkuisf-Z1pikXQ-qFjpM&user=yv0iFsIAAAAJ"
                target="_blank"
                rel="noreferrer"
              >
                Google Scholar
              </a>
            </li>
          </ul>
        </section>

        <section id="research" aria-labelledby="research-title">
          <h2 id="research-title">Research</h2>
          <ul className="research-topics" aria-label="Research topics">
            <li>Open-world Embodied Intelligence</li>
            <li>Robotic Foundation Models</li>
            <li>Robot Data Scaling</li>
          </ul>
          <div className="prose">
            <p>
              My research focuses on building general-purpose robotic systems
              for the open world. I study how scalable model training and
              large, diverse robot datasets can enable agents to acquire
              transferable skills and generalize across tasks, environments,
              and embodiments.
            </p>
          </div>
        </section>

        <section id="publications" aria-labelledby="publications-title">
          <div className="publications-heading">
            <h2 id="publications-title">Publications</h2>
            <p className="contribution-note">* Equal contribution.</p>
          </div>
          <div className="publication-groups">
            {publicationGroups.map((group) => (
              <section
                className="publication-group"
                id={`publications-${group.id}`}
                aria-labelledby={`publications-${group.id}-title`}
                key={group.id}
              >
                <div className="publication-group-header">
                  <h3 id={`publications-${group.id}-title`}>{group.title}</h3>
                  <span className="publication-count">
                    {group.publications.length}{" "}
                    {group.publications.length === 1 ? "paper" : "papers"}
                  </span>
                </div>
                <ol className="publication-list">
                  {group.publications.map((publication) => {
                    const isCoFirstAuthor = publication.authors.includes("Jiahui Zhang*");

                    return (
                    <li
                      className={isCoFirstAuthor ? "publication publication-cofirst" : "publication"}
                      key={publication.id}
                    >
                      <PublicationMedia
                        name={publication.name}
                        poster={`/papers/${publication.id}/poster.webp`}
                        href={publication.links.find((link) => link.label === "project")?.href ?? publication.links[0].href}
                        alt={publication.mediaAlt}
                      />
                      <div className="paper-content">
                      <p className="venue">
                        {publication.venue}
                        {isCoFirstAuthor && <span className="cofirst-label">Co-first author</span>}
                      </p>
                      <h4 className="paper-title">
                        <a href={publication.links.find((link) => link.label === "project")?.href ?? publication.links[0].href} target="_blank" rel="noreferrer">
                          {publication.title}
                        </a>
                      </h4>
                      <p className="paper-authors">{renderAuthors(publication.authors)}</p>
                      <p className="paper-summary">{publication.summary}</p>
                      <ul className="paper-keywords" aria-label={`${publication.name} research keywords`}>
                        {publication.keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}
                      </ul>
                      <p className="paper-links">
                        {publication.links.map((link) => (
                          <a
                            href={link.href}
                            key={link.label}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {link.label === "paper" ? "Paper" : "Project"}
                          </a>
                        ))}
                      </p>
                      </div>
                    </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </div>
        </section>

        <section id="blogs" aria-labelledby="blogs-title">
          <h2 id="blogs-title">Blogs</h2>
          <h3 className="paper-title">
            <a
              href="https://logosintelligence.ai/research/openhumaniom/"
              target="_blank"
              rel="noreferrer"
            >
              OpenHumaniom: A Foundation Model for Humanoids and Beyond
            </a>
          </h3>
          <p>
            Learning whole-body movement and dexterous manipulation from human
            and robot demonstrations through cross-embodiment pretraining.
          </p>
          <p className="paper-links">
            <a
              href="https://logosintelligence.ai/research/openhumaniom/"
              target="_blank"
              rel="noreferrer"
            >
              Blog
            </a>
            <a
              href="https://github.com/LogosIntelligenceLab/OpenHumaniom"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </p>
        </section>
      </article>

      <footer>
        <p>© 2026 Jiahui Zhang</p>
        <a href="#top">Back to top</a>
      </footer>
      </main>
    </div>
  );
}
