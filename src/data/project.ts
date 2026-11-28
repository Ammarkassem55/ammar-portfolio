import type { Project } from "@/types/projects";

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce",
    description:
      "A responsive e-commerce application featuring authentication, product browsing, product details, cart and wishlist management, with API integration.",
    image: "/images/projects/ecart.jpg",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Axios",
      "Formik",
      "Yup",
    ],
    githubUrl: "https://github.com/Ammarkassem55/E-Commerce",
    liveUrl: "https://e-commerce-three-orcin-24.vercel.app",
    featured: true,
  },
  {
    id: 2,
    title: "Modern Admin Dashboard",
    description:
      "A modern admin dashboard featuring authentication, CRUD operations, dark mode, charts, pagination, filtering, and responsive layouts.",
    image: "/images/projects/dashboard.png",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Formik"],
    githubUrl: "https://github.com/Ammarkassem55/Modern-Dashboard",
    liveUrl: "https://modern-dashboard-eta.vercel.app",
    featured: true,
  },
  {
    id: 3,
    title: "Home Nursing Website",
    description:
      "A responsive website built for a home nursing care provider, featuring service listings, provider information, form validation, and WhatsApp booking.",
    image: "/images/projects/nursing.jpg",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "React Router",
      "Formik",
      "Yup",
    ],
    githubUrl: "https://github.com/Ammarkassem55/home-nursing",
    liveUrl: "https://home-nursing-red.vercel.app",
    featured: true,
  },
  {
    id: 4,
    title: "Online Pharmacy",
    description:
      "An online pharmacy application with user authentication, protected routes, medicine browsing, product details, and shopping cart functionality.",
    image: "/images/projects/pharmacy.jpg",
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Axios",
      "Formik",
      "Yup",
    ],
    githubUrl: "https://github.com/Ammarkassem55/Online-Pharmacy",
    liveUrl: "https://online-pharmacy-rose.vercel.app",
  },
];
