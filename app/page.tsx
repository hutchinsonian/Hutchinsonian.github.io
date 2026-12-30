import DemoGallery from "./demo-gallery";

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


const publicationOrder = [
  "prophrl", "a2world", "uniugg", "fdm", "mola", "4d-vla", "spar", "wovogen",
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

function venueLabel(venue: string) {
  const conference = venue.match(/\((AAAI|ECCV|ICLR|ICML|NeurIPS)\)/)?.[1];
  const year = venue.match(/20\d{2}$/)?.[0] ?? "";
  if (!conference) return `arXiv preprint, ${year}`;
  return `${conference} ${year}${venue.includes("Datasets and Benchmarks") ? " · Datasets and Benchmarks" : ""}`;
}

const demos = [
  { image: "g1-home.webp", video: "g1-home.mp4", title: "Household tasks in one run" },
  { image: "bags.jpg", video: "bags.mp4", title: "Carrying a bag to a shelf" },
  { image: "pillow.webp", video: "pillow.mp4", title: "Picking up a fallen pillow" },
  { image: "towel.jpg", video: "towel.mp4", title: "Putting towels in a basket" },
];

export default function Home() {
  return (
    <main id="top">
      <header id="about">
        <div className="identity">
          <h1>Jiahui Zhang <span lang="zh-Hans">张家辉</span></h1>
          <nav aria-label="Contact and profiles">
            <a href="mailto:jiahzhang23@m.fudan.edu.cn">jiahzhang23@m.fudan.edu.cn</a>
            <a href="https://scholar.google.com/citations?user=yv0iFsIAAAAJ" target="_blank" rel="noreferrer">Google Scholar</a>
            <a href="https://github.com/hutchinsonian" target="_blank" rel="noreferrer">GitHub</a>
          </nav>
        </div>
        <img
          className="portrait"
          src="/jiahui-zhang.webp"
          width="768"
          height="1024"
          alt="Jiahui Zhang seated in a garden"
          fetchPriority="high"
        />
        <div className="bio">
          <p>
            I’m Jiahui Zhang, a PhD student at Fudan University’s School of Data
            Science in Shanghai. I received my bachelor’s degree from Central
            South University and have interned at <a href="#huawei">HUAWEI</a> and <a href="#phymi">PHYMI</a>.
          </p>
          <p id="research">
            I work on <strong>open-world embodied intelligence, robotic foundation
            models, and robot data scaling</strong>. My recent work on <a href="#openhumaniom">OpenHumaniom</a> focuses
            on learning transferable skills from human and robot demonstrations.
            I’ve also worked on spatial understanding with vision-language models
            and unified 3D understanding and generation.
          </p>
          <p>
            I expect to graduate in <strong>June 2028</strong> and am interested in
            research internships in embodied foundation model pretraining and
            general-purpose physical agents. Please feel free to reach out!
          </p>
        </div>
      </header>

      <section id="blogs" aria-labelledby="reports-title">
        <h2 id="reports-title">Technical Reports &amp; Blogs</h2>
        <article id="openhumaniom" aria-labelledby="openhumaniom-title">
          <a className="report-teaser" href="https://logosintelligence.ai/research/openhumaniom/" target="_blank" rel="noreferrer" aria-label="Read the OpenHumaniom technical report">
            <img src="/openhumaniom/overview.jpg" width="1920" height="1080" alt="OpenHumaniom humanoid and robot manipulation demonstrations" />
          </a>
          <div className="report-copy">
            <h3 id="openhumaniom-title"><a href="https://logosintelligence.ai/research/openhumaniom/" target="_blank" rel="noreferrer">OpenHumaniom: A Foundation Model for Humanoids and Beyond</a></h3>
            <p className="resources">
              <em>Logos Intelligence Lab, 2026</em>
              <a href="https://logosintelligence.ai/research/openhumaniom/" target="_blank" rel="noreferrer">Report</a>
              <a href="https://github.com/LogosIntelligenceLab/OpenHumaniom" target="_blank" rel="noreferrer">Code &amp; models</a>
              <a href="https://github.com/LogosIntelligenceLab/Humaniom-Motion" target="_blank" rel="noreferrer">Humaniom-Motion</a>
            </p>
            <p>
              A cross-embodiment foundation model that unifies visual-language
              understanding with joint video and action prediction, learning
              whole-body movement and dexterous manipulation from human and robot demonstrations.
            </p>
            <p>
              We used over <strong>150,000 hours</strong> of human and robot data
              across four pretraining stages, covering more than <strong>100 robot embodiments</strong>.
              I led the unified model pretraining project, with hands-on work
              across data pipelines, training, and real-robot deployment.
            </p>
          </div>
        </article>
        <h3 className="demo-heading">Unitree G1 demonstrations</h3>
        <DemoGallery demos={demos} />
      </section>

      <section id="publications" aria-labelledby="publications-title">
        <h2 id="publications-title">Publications</h2>
        <p className="note">* Equal contribution. My name is shown in bold.</p>
        {publicationOrder.map((id) => {
          const publication = publications.find((paper) => paper.id === id)!;
          const project = publication.links.find((link) => link.label === "project")?.href ?? publication.links[0].href;
          return (
            <article id={publication.id} key={publication.id} className="publication">
              <a className="pub-teaser" href={project} target="_blank" rel="noreferrer" aria-label={`Open the ${publication.name} project page`}>
                <img src={`/papers/${publication.id}/poster.webp`} alt={publication.mediaAlt} width="1400" height="850" loading="lazy" decoding="async" />
              </a>
              <div className="publication-copy">
                <h3><a href={project} target="_blank" rel="noreferrer">{publication.title}</a></h3>
                <p className="authors">{renderAuthors(publication.authors)}</p>
                <p className="resources">
                  <em><abbr title={publication.venue}>{venueLabel(publication.venue)}</abbr></em>
                  {publication.links.map((link) => (
                    <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                      {link.label === "paper" ? "Paper" : "Project"}
                    </a>
                  ))}
                </p>
                <ul className="pub-keywords" aria-label={`${publication.name} research keywords`}>
                  {publication.keywords.map((keyword) => <li key={keyword}>{keyword}</li>)}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      <section id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <article className="experience-entry" id="phymi">
          <div className="experience-meta">
            <span className="company">PHYMI</span>
            <p>Mar. 2026 – Sep. 2026</p>
            <p>Shenzhen, China</p>
          </div>
          <div>
            <h3>Research Intern · Embodied Foundation Models</h3>
            <p>Core contributor to World Action model development and pretraining with multi-source, cross-embodiment data, including robot manipulation, human hand motion, and UMI demonstrations.</p>
            <p>Investigated the characteristics and role of human data in embodied model pretraining, including egocentric video and hand motion, with a focus on how human and robot demonstrations complement each other to support cross-embodiment skill transfer.</p>
            <p>Responsible for model fine-tuning, inference deployment, and real-robot debugging on the company’s robot platform.</p>
          </div>
        </article>
        <article className="experience-entry" id="huawei">
          <div className="experience-meta">
            <a className="company" href="https://www.huawei.com/" target="_blank" rel="noreferrer">HUAWEI</a>
            <p>Sep. 2024 – Jun. 2025</p>
            <p>Shanghai, China</p>
          </div>
          <div>
            <h3>Research Intern · Multimodal &amp; Robot Learning</h3>
            <p>Led the 3D spatial understanding component of a unified understanding-and-generation model, integrating spatial perception and reasoning into VLMs while contributing to 3D generation.</p>
            <p>Responsible for end-to-end model training and inference for 4D-VLA, including spatiotemporal RGB-D representations and cross-scene calibration.</p>
          </div>
        </article>
      </section>

      <footer><a href="#top">Back to top</a></footer>
    </main>
  );
}
