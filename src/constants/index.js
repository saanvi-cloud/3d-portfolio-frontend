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
  jobit,
  tripguide,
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
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { technologies, experiences, testimonials, projects };