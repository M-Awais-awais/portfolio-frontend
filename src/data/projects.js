// Step 1: Import images
import Amazone from "../assets/images/Amazone.PNG";
import Dishes from "../assets/images/Dishes.png";
import Dashboard from "../assets/images/dashboardClone.png";
import Slate from "../assets/images/slate.png";
import Draz from "../assets/images/Draz.png";
import Burger from "../assets/images/BurgerMehfil.png"; // Ensure filename matches exact case!
import Scientific from "../assets/images/Scientific.png";
// Step 2: Define project array
const projects = [
    {
    id: 1,
    title: "Burger Mehfil full responsive website",
    image: Burger,
    tech: ["HTML", "CSS", "React.js", "Bootstrap 5"],
    github: "https://github.com/M-Awais-awais/Burger-Mehfil",
    live: "https://burger-mehfil-fastfood.vercel.app/",
    description:
      "Built a fully responsive restaurant ordering website with a dynamic shopping cart, checkout flow, product search, and quantity controls.",
  },
  {
    id: 2,
    title: "scientific-calculator",
    image: Scientific,
    tech: ["HTML", "CSS", "React.js", "Twailwind css"],
    github: "https://github.com/M-Awais-awais/scientific-calculator",
    live: "https://scientific-calculator-aw.vercel.app/",
    description:
      "A responsive Scientific Calculator developed using React.js with support for basic arithmetic, scientific functions, expression evaluation, and calculation history.",
  },
  {
    id: 3,
    title: "DRAZ E-commerce Website Clone",
    image: Draz,
    tech: ["HTML", "CSS", "JavaScript", "Bootstrap 5"],
    github: "https://github.com/M-Awais-awais/DRAZ",
    live: "https://m-awais-awais.github.io/DRAZ/",
    description:
      "A fully responsive Daraz e-commerce website clone built using HTML, CSS, and Bootstrap 5. Designed to replicate the core layout and user interface of a modern online shopping platform.",
  },
 
  {
    id: 4,
    title: "Community Hub",
    image: Dashboard,
    tech: ["HTML", "CSS"],
    github: "https://github.com/M-Awais-awais/community-dashboard-clone",
    live: "https://m-awais-awais.github.io/community-dashboard-clone/",
    description:
      "A modern community dashboard UI clone built using HTML5, CSS3, and Font Awesome. Includes a left sidebar navigation menu, a center content section for featured communities, and a right sidebar displaying notifications, profile information, and activity.",
  },
  {
    id: 5,
    title: "SaaS Product Landing Page",
    image: Slate,
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/M-Awais-awais/slateui-landing-page",
    live: "https://m-awais-awais.github.io/slateui-landing-page/",
    description:
      "A clean and modern landing page website built using HTML5, CSS3, and JavaScript. Inspired by modern SaaS product showcase websites, featuring a hero banner, features, video presentation, partners section, and pricing plans.",
  },
  
   {
    id: 6,
    title: "Amazon Website Clone",
    image: Amazone,
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/M-Awais-awais/amazon-clone-html-css",
    live: "https://m-awais-awais.github.io/amazon-clone-html-css/",
    description:
      "A responsive Amazon website clone built with HTML, CSS, and JavaScript. It features a homepage with a header, search bar, product categories, and a grid of products. The design is inspired by the original Amazon layout, providing a familiar user experience.",
  },

];

export default projects;