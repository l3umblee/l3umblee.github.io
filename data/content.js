/* =========================================================================
 *  홈페이지 내용은 전부 이 파일 하나에서 관리합니다.
 *  - HTML/CSS를 건드리지 않고 여기 값만 바꾸면 사이트에 반영됩니다.
 *  - 항목을 지우고 싶으면 배열에서 빼면 되고, 섹션 전체를 숨기려면 빈 배열 [] 로 두세요.
 * ========================================================================= */

window.SITE = {
  /* ---------- 기본 정보 ---------- */
  profile: {
    name: "Jae Yun Lee",
    nameKo: "이재윤",
    initials: "JY",
    title: "Ph.D. student in Artificial Intelligence",
    affiliation: { text: "Department of Artificial Intelligence, Sogang University", url: "https://www.sogang.ac.kr/" },
    location: "Seoul, South Korea",
    photo: "",                        // 사진을 assets/img/profile.jpg 에 넣고 "assets/img/profile.jpg" 로 바꾸세요
    bio: [
      "I am a Ph.D. student in Artificial Intelligence at Sogang University, advised by Prof. Sung In Cho. My research focuses on <b>learning with unlabeled data</b>: source-free domain adaptation, semi-supervised learning, and reliable pseudo labeling, with first-author papers at <b>CVPR</b> and <b>NeurIPS</b>.",
      "I also work on <b>autonomous driving perception</b>, including multi-camera 3D object detection and tracking on embedded platforms and sim-to-real lane detection, through industry-sponsored projects. I am currently interested in extending this work to efficient VLM / LLM models.",
    ],
    interests: ["Source-free domain adaptation", "Semi-supervised learning", "Autonomous driving perception", "VLM / LLM quantization"],
    highlightName: "Jae Yun Lee",
  },

  /* ---------- 링크 (없으면 "" 로 두면 버튼이 숨겨짐) ---------- */
  links: {
    cv: "assets/cv/CV_JaeYunLee.pdf",        // cv/cv.html 을 수정한 뒤 PDF로 다시 뽑아 이 경로에 덮어쓰세요
    email: "jerry@sogang.ac.kr",
    scholar: "",                             // Google Scholar 주소가 있으면 입력
    github: "https://github.com/l3umblee",
    linkedin: "",
    orcid: "https://orcid.org/0009-0002-2066-5950",
  },

  /* ---------- 뉴스 (최신순) ---------- */
  news: [
    { date: "Dec 2026", emoji: "🎉", text: "<b>What and When to Align</b> accepted to <b>ICLR 2027</b>." },
    { date: "Dec 2026", emoji: "📄", text: "<b>Beyond Visual Similarity</b> (unsupervised binary hashing) accepted to <b>IEEE Access</b>." },
    { date: "Sep 2026", emoji: "🎓", text: "Started the Ph.D. program in Artificial Intelligence at Sogang University." },
    { date: "Jul 2026", emoji: "📝", text: "Filed a Korean patent application on source-free domain adaptation with pseudo-label refinement." },
    { date: "Jun 2026", emoji: "🎉", text: "<b>Measure the Feature Universe</b> published at <b>CVPR 2026</b>." },
    { date: "Feb 2026", emoji: "🏆", text: "Received the Outstanding Paper Award at the Sogang University Graduate Paper Contest." },
    { date: "Dec 2025", emoji: "✈️", text: "Presented <b>DUET</b> at <b>NeurIPS 2025</b> in San Diego." },
    { date: "Sep 2025", emoji: "🚗", text: "Started an industry project on multi-camera 3D object detection and tracking with Skyautonet." },
    { date: "Jun 2025", emoji: "🎉", text: "<b>Dynamic Pseudo Labeling via Gradient Cutting</b> published at <b>CVPR 2025</b>." },
    { date: "Apr 2025", emoji: "📄", text: "Sim-to-real lane detection paper accepted to <b>IEEE T-ASE</b>." },
  ],
  newsShow: 5,

  /* ---------- 논문 ----------
   * type: "conference" | "journal" | "workshop" | "domestic" | "preprint"
   * 공동1저자는 이름 뒤 *, 교신저자는 †
   */
  publications: [
    {
      title: "What and When to Align: Hierarchy-Decoupled Representation Alignment for Pixel-Space Diffusion",
      authors: "Yun Seo Park, Jae Yun Lee, Hyun Gyu Koo, Ji Min Yang, Sung In Cho†",
      venue: "ICLR 2027", venueFull: "International Conference on Learning Representations",
      year: 2027, type: "conference", status: "", first: false, thumb: "assets/papers/hydra.jpg",
      links: {},
    },
    {
      title: "Measure the Feature Universe: Topology-based Pseudo Labeling and Gravity Consistency for Source-Free Domain Adaptation",
      authors: "Jae Yun Lee*, Hyeok Nam*, Sung In Cho†",
      venue: "CVPR 2026", venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition, pp. 3617–3626",
      year: 2026, type: "conference", status: "", first: true, thumb: "assets/papers/mfu.jpg",
      links: { paper: "https://openaccess.thecvf.com/content/CVPR2026/html/Lee_Measure_The_Feature_Universe_Topology-based_Pseudo_Labeling_and_Gravity_Consistency_CVPR_2026_paper.html" },
    },
    {
      title: "DUET: Dual-Perspective Pseudo Labeling and Uncertainty-aware Exploration & Exploitation Training for Source-Free Domain Adaptation",
      authors: "Jae Yun Lee, JaeHyeon Park, Gyoomin Lee, Bogyeong Kim, Min Hee Cha, Hyeok Nam, Joo Hyeon Jeon, Hyunse Lee, Sung In Cho†",
      venue: "NeurIPS 2025", venueFull: "Advances in Neural Information Processing Systems, San Diego, USA",
      year: 2025, type: "conference", status: "", first: true, thumb: "assets/papers/duet.jpg",
      links: { code: "https://github.com/l3umblee/duet-sfda" },
    },
    {
      title: "Dynamic Pseudo Labeling via Gradient Cutting for High-Low Entropy Exploration",
      authors: "Jae Hyeon Park, Joo Hyeon Jeon, Jae Yun Lee, Sangyeon Ahn, Min Hee Cha, Min Geol Kim, Hyeok Nam, Sung In Cho†",
      venue: "CVPR 2025", venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition, Nashville, USA",
      year: 2025, type: "conference", status: "", first: false, thumb: "assets/papers/dpl.jpg",
      links: { paper: "https://openaccess.thecvf.com/content/CVPR2025/html/Park_Dynamic_Pseudo_Labeling_via_Gradient_Cutting_for_High-Low_Entropy_Exploration_CVPR_2025_paper.html" },
    },
    {
      title: "Beyond Visual Similarity: Language-Grounded Multi-Concept Neighborhoods for Unsupervised Binary Hashing",
      authors: "Gyoomin Lee†, Jae Yun Lee, Min Geol Kim, Jae Hyun Park, Hyeongseob Jo, Yong Seok Oh, Sangyeon Ahn, Jun Young Kim, Sung In Cho",
      venue: "IEEE Access", venueFull: "IEEE Access, vol. 14, 2026",
      year: 2026, type: "journal", status: "", first: false, thumb: "assets/papers/vlbh.jpg",
      links: {},
    },
    {
      title: "Context-Aware Sim-to-Real Unsupervised Domain Adaptation for Lane Detection via Disentangled Feature Alignment",
      authors: "Yeon Jeong Chae, Ji Sun Byun, Yun Hak Lee, Jae Yun Lee, Sang Hoon Han, Joo Hyeon Jeon, Sung In Cho†",
      venue: "IEEE T-ASE", venueFull: "IEEE Transactions on Automation Science and Engineering, vol. 22, 2025",
      year: 2025, type: "journal", status: "", first: false, thumb: "assets/papers/tase.jpg",
      links: { paper: "https://doi.org/10.1109/TASE.2025.3560458" },
    },

    /* 심사 중 논문: 제목이 정해지면 title/authors 를 채우세요 */
    {
      title: "", authors: "",
      venue: "CVPR 2027", venueFull: "IEEE/CVF Conference on Computer Vision and Pattern Recognition",
      year: 2027, type: "preprint", kind: "conference", status: "Under review", first: true, thumb: "",
      links: {},
    },
    {
      title: "", authors: "",
      venue: "Neurocomputing", venueFull: "",
      year: 2026, type: "preprint", status: "Under review", first: false, thumb: "",
      links: {},
    },
    {
      title: "", authors: "",
      venue: "IJCV", venueFull: "International Journal of Computer Vision",
      year: 2026, type: "preprint", status: "Under review", first: true, thumb: "",
      links: {},
    },
  ],

  /* ---------- 학력 ---------- */
  education: [
    { period: "Sep 2026 – Present", title: "Ph.D. in Artificial Intelligence", org: "Sogang University", desc: "Advisor: Prof. Sung In Cho" },
    { period: "Sep 2025 – Aug 2026", title: "M.S. in Artificial Intelligence", org: "Sogang University", desc: "Transferred from Dongguk University" },
    { period: "Sep 2024 – Aug 2025", title: "M.S. in Multimedia Engineering", org: "Dongguk University", desc: "" },
    { period: "Mar 2019 – Aug 2024", title: "B.S. in Multimedia Engineering", org: "Dongguk University", desc: "Highest honors, early graduation" },
  ],

  experience: [],

  /* ---------- 프로젝트 ---------- */
  projects: [
    { period: "2026 – Present", title: "Multimodal Storyverse Creation Platform based on Multi-AI-Agent Collaboration", org: "Korea Creative Content Agency (KOCCA)", role: "Character, scene and appearance consistency metrics for text-to-video generation (Re-ID, CLIP, ArcFace)" },
    { period: "Sep 2025 – Sep 2026", title: "Multi-Camera Object Detection and Tracking (Phase 1–2)", org: "Skyautonet", role: "8-camera parallel detection on NVIDIA Orin (TensorRT), camera–LiDAR auto-calibration, cross-view 3D fusion" },
    { period: "Apr 2021 – Dec 2024", title: "Autonomous Driving Technology Development and Innovation Project", org: "Korean National Police Agency (Korea Road Traffic Authority)", role: "Object, lane and road-marking detection and tracking in dashcam footage for accident analysis" },
  ],

  /* ---------- 조교 (최신순) ---------- */
  teaching: [
    { period: "2026", title: "Introduction to Deep Learning", org: "Teaching Assistant · Sogang University", desc: "" },
    { period: "2026", title: "LG Display AI Project Challenge", org: "Teaching Assistant · LG Display", desc: "" },
    { period: "2025", title: "LG Display AI Project Challenge", org: "Teaching Assistant · LG Display", desc: "Hands-on sessions implementing state-of-the-art deep learning models for computer vision (PyTorch, TensorFlow)" },
    { period: "2025", title: "LX Semicon DSP / Image Processing 2", org: "Teaching Assistant · LX Semicon", desc: "Fundamental and advanced image processing (OpenCV, PyTorch)" },
    { period: "2024", title: "LX Semicon DSP / Image Processing 1", org: "Teaching Assistant · LX Semicon", desc: "Fundamental and advanced image processing (OpenCV, PyTorch)" },
  ],

  /* ---------- 특허 ---------- */
  patents: [
    { year: "2026", title: "Source-free domain adaptation learning apparatus using pseudo-label refinement, and method thereof", org: "KR Patent App. 10-2026-0121285 · S. I. Cho, J. Y. Lee" },
    { year: "2025", title: "Dynamic pseudo labeling method and semi-supervised learning system using the same", org: "KR Patent App. 10-2025-0155363 · S. I. Cho, J. H. Park, J. Y. Lee" },
  ],

  /* ---------- 수상 / 장학 ---------- */
  awards: [
    { year: "2026", title: "Outstanding Paper Award", org: "Sogang University Graduate Paper Contest" },
    { year: "2024", title: "President's Special Award (Grand Prize)", org: "Dongguk University Summer ICP & Capstone Design" },
    { year: "2024", title: "Highest Honors Graduate (Early Graduation)", org: "Dongguk University" },
    { year: "2019–24", title: "Dongguk Talent Development Scholarship (Top-rank ×2, Excellence ×2)", org: "Dongguk University" },
  ],

  service: [
    { year: "2026 –", title: "Journal Reviewer", org: "International Journal of Computer Vision (IJCV)" },
  ],

  lastUpdated: "Jan 2027",
};
