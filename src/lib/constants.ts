export type TeamMember = {
  id: string;
  name: string;
  title: string;
  role: string;
  image: string;
  bio: string | string[];
  expertise: string[];
  achievements: string[];
  linkedin?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  title: string;
  school: string;
  image?: string;
  rating: number;
  quote: string;
  linkedin?: string;
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "robbie-galoso",
    name: "Robbie Galoso",
    title: "Founder",
    role: "Founder",
    image: "/images/about/IC/IC_CEO_Robbie.png",
    bio: "Visionary leader driving company growth, business strategy, and long-term client partnerships.",
    expertise: ["Strategic leadership", "Business development", "Organizational growth"],
    achievements: ["Innovation", "Entrepreneurship", "Team building"],
    linkedin: "https://www.linkedin.com/in/robbie-galoso-9913389/",
  },
  {
    id: "christine-valencia",
    name: "Christine Valencia",
    title: "Head of Recruitment and Talent Acquisition",
    role: "Head of Recruitment and Talent Acquisition",
    image: "/images/about/IC/IC_Recruitment_Christine.jpg",
    bio: "HR business partner and recruiter focused on strategic talent acquisition and strong business partnerships.",
    expertise: ["HR business partnering", "Strategic recruitment", "Stakeholder management"],
    achievements: ["Talent strategy", "Employer branding", "Workforce planning"],
    linkedin: "https://www.linkedin.com/",
  },
  {
    id: "duane-vargas",
    name: "Duane Vargas",
    title: "Head of AI Operations",
    role: "Head of AI Operations",
    image: "/images/about/IC/IC_Recruiter_Duane.jpg",
    bio: "Recruiter specializing in identifying strong talent and aligning HR strategies with business needs.",
    expertise: ["Talent acquisition", "HR business partnering", "Recruitment strategy"],
    achievements: ["Strategic HR", "Talent development", "Organizational development"],
    linkedin: "https://www.linkedin.com/",
  },
  {
    id: "cita-ignacio",
    name: "Cita Ignacio",
    title: "Client & Sales Manager",
    role: "Client & Sales Manager",
    image: "/images/about/cita-ignacio.jpg",
    bio: "Client and sales manager.",
    expertise: [],
    achievements: [],
  },
  {
    id: "eliza-mae-perez",
    name: "Eliza Mae F. Perez",
    title: "Bookkeeper",
    role: "Bookkeeper",
    image: "/images/about/IC/IC_Bookkeeper_Eliza.png",
    bio: "Detail-oriented bookkeeper focused on accurate financial records, clean reporting, and reliable accounting support.",
    expertise: ["Financial record keeping", "Accounts reconciliation", "Compliance support"],
    achievements: ["Financial analysis", "Process improvement", "Accounting software"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "cherry-reyes",
    name: "Cherry Reyes",
    title: "Chief of Staff",
    school: "Romega Solutions",
    image: "/images/about/Cherry.jpg",
    rating: 5,
    quote:
      "Serving as Chief of Staff at Romega has been one of the most meaningful chapters of my professional journey. Romega is more than an organization, it is a place where people are encouraged to bring their best selves to work, where ideas are heard and where meaningful contributions are recognized.",
  },
  {
    id: "rob-belarmino",
    name: "Rob Belarmino",
    title: "Former Intern",
    school: "University of the Philippines",
    image: "/images/about/Rob.webp",
    rating: 4,
    quote:
      "As a freshman, my first internship at Romega turned daunting expectations into a supportive, skill-building experience that grew my confidence and gratitude.",
    linkedin: "https://www.linkedin.com/in/rob-belarmino/",
  },
  {
    id: "gerard-palma",
    name: "Gerard Palma",
    title: "Account Executive Intern",
    school: "University of the Philippines",
    image: "/images/about/PALMA.webp",
    rating: 5,
    quote:
      "As an Account Executive Intern, I learned how to build client relationships and strengthen my communication skills.",
    linkedin: "https://www.linkedin.com/in/gerard-francis-palma-32639a212/",
  },
  {
    id: "eiran-penaflor",
    name: "Eiran John Peñaflor",
    title: "Account Executive Intern",
    school: "University of the Philippines",
    image: "/images/about/Peñaflor.webp",
    rating: 5,
    quote:
      "My internship as an Account Executive helped me grow in client engagement, adaptability, and teamwork.",
    linkedin: "https://www.linkedin.com/in/eiran-john-pe%C3%B1aflor-aa48332bb/",
  },
  {
    id: "katrina-ignacio",
    name: "Katrina Ignacio",
    title: "Account Executive Intern",
    school: "Bulacan State University",
    image: "/images/about/Katrina.webp",
    rating: 5,
    quote:
      "Romega was the first company that gave me a chance to experience the corporate world. I walked in with nothing but curiosity and determination.",
    linkedin: "https://www.linkedin.com/in/katrina-ignacio/",
  },
  {
    id: "edmayelle-alforja",
    name: "Edmayelle Alforja",
    title: "Market Intelligence Intern",
    school: "University of Sto. Tomas",
    image: "/images/about/Edmayelle.jpg",
    rating: 5,
    quote:
      "My internship at Romega Solutions deepened my understanding of semiconductors through real-world analytics, while the collaborative culture strengthened my skills in research and strategic thinking.",
    linkedin: "https://www.linkedin.com/in/edmayelle-alforja/",
  },
  {
    id: "lyle-paraboles",
    name: "Lyle Joseph P. Paraboles",
    title: "Former Human Resources Intern",
    school: "University of Sto. Tomas",
    image: "/images/about/Lyle.jpg",
    rating: 5,
    quote:
      "My time at Romega Solutions gave me meaningful, hands-on experience in technical recruitment and market research while sharpening both my analytical thinking and attention to detail.",
    linkedin: "https://www.linkedin.com/",
  },
  {
    id: "mark-siazon-former-product-designer",
    name: "Mark Siazon",
    title: "Former Product Designer",
    school: "Romega Solutions",
    image: "/images/about/IC/IC_UI_UX_Designer_Mark.png",
    rating: 5,
    quote:
      "Grateful to Romega Solutions for the opportunity to grow from a UI/UX Design Intern to a UI/UX Designer, and ultimately a Product Designer. Thank you for the trust, mentorship, and unforgettable experience. Wishing the team continued success.",
    linkedin: "https://www.linkedin.com/in/mark-siazon/",
  },
  {
    id: "ken-patrick-garcia-former-full-stack-ai-engineer",
    name: "Ken Patrick Garcia",
    title: "Former Full Stack AI Engineer",
    school: "Romega Solutions",
    image: "/images/about/IC/IC_Web_Developer_Ken.jpg",
    rating: 5,
    quote:
      "Romega Solutions gave me valuable insight into how technology and business come together. I'm thankful for the experience and the opportunity to grow as a Full Stack AI Engineer",
    linkedin: "https://www.linkedin.com/",
  },
];
