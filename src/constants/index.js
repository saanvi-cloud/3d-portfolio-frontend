import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  html,
  css,
  reactjs,
  tailwind,
  nodejs,
  mongodb,
  git,
  python,
  mysql,
  docker,
  meta,
  book,
  degree,
  internship,
  macbook,
  movieApp,
  drugRecommender,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

// const services = [
//   {
//     title: "constants/index.js",
//     icon: web,
//   },
//   {
//     title: "constants/index.js",
//     icon: mobile,
//   },
//   {
//     title: "constants/index.js",
//     icon: backend,
//   },
//   {
//     title: "constants/index.js",
//     icon: creator,
//   },
// ];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "python",
    icon: python,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Pre University Course",
    company_name: "Sri Kumaran Children's Home Composite Junior College, Padmanabhanagar",
    icon: book,
    iconBg: "#383E56",
    date: "2019 - 2021",
    points: [
      "Subjects studied Physics, Chemistry, Maths, Electronics, French",
      "Percentage: 65.17%",
    ],
  },
  {
    title: "Bachelor of Engineering",
    company_name: "Jyothy Institute of Technology",
    icon: degree,
    iconBg: "#E6DEDD",
    date: "2021 - 2025",
    points: [
      "Studied Artificial Inteliigence and Machine Learning",
      "CGPA: 7.65",
    ],
  },
  {
    title: "Web Developer Intern",
    company_name: "Basava Pracheena Vaidya Anveshana Private Limited",
    icon: internship,
    iconBg: "#383E56",
    date: "September 2024 - Jan 2025",
    points: [
      "Designed and developed responsive WordPress-based landing pages, improving user engagement metrics", 
      "Collaborated with cross-functional teams to deliver integrated visual and ML enhancement solutions"
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "MacBook Pro Landing Page Clone",
    description:
      "A visually rich, interactive web experience replicating Apple's premium product page, featuring cinematic scroll animations, 3D MacBook models, and immersive UI/UX transitions, offering a high-performance and modern frontend experience.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "threejs",
        color: "green-text-gradient",
      },
      {
        name: "gsap",
        color: "pink-text-gradient",
      }, 
      {
        name: "tailwind",
        color: "blue-text-gradient",
      },
      {
        name: "zustand",
        color: "green-text-gradient",
      },
    ],
    image: macbook,
    source_code_link: "https://github.com/",
  },
  {
    name: "Movie Search App",
    description:
      "A fast and responsive movie discovery platform that allows users to search, explore, and browse popular movies in real time using the TMDB API, featuring debounced search, dynamic UI updates, and seamless user experience.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "tmdb-api",
        color: "pink-text-gradient",
      },
      {
        name: "tailwind",
        color: "blue-text-gradient",
      },
      {
        name: "api-integration",
        color: "green-text-gradient",
      },
    ],
    image: movieApp,
    source_code_link: "https://github.com/",
  },
  {
    name: "Drug Recommendation System (NLP)",
    description:
      "An intelligent medical decision-support web application that analyzes user-provided symptoms and recommends relevant diseases along with treatment suggestions using semantic similarity and NLP-based embeddings, enabling accurate and context-aware recommendations.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "flask",
        color: "green-text-gradient",
      },
      {
        name: "python",
        color: "pink-text-gradient",
      },
      {
        name: "nlp",
        color: "blue-text-gradient",
      },
      {
        name: "sentence-transformers",
        color: "green-text-gradient",
      },
    ],
    image: drugRecommender,
    source_code_link: "https://github.com/",
  },
];

export { technologies, experiences, testimonials, projects };