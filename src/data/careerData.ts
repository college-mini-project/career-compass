export interface Career {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  relatedInterests: string[];
  educationLevels: string[];
  salaryRange: string;
  growthRate: string;
  icon: string;
  resources: {
    name: string;
    url: string;
    type: 'course' | 'video' | 'article';
  }[];
}

export const skillOptions = [
  "Programming",
  "Data Analysis",
  "Design",
  "Communication",
  "Problem Solving",
  "Mathematics",
  "Writing",
  "Leadership",
  "Research",
  "Marketing",
  "Finance",
  "Project Management",
  "Critical Thinking",
  "Creativity",
  "Public Speaking",
];

export const interestOptions = [
  "Technology",
  "Healthcare",
  "Business",
  "Arts & Design",
  "Science",
  "Education",
  "Environment",
  "Finance",
  "Media & Entertainment",
  "Social Services",
  "Engineering",
  "Law",
  "Sports & Fitness",
  "Travel & Hospitality",
  "Research",
];

export const educationLevels = [
  "High School",
  "Diploma",
  "Bachelor's Degree",
  "Master's Degree",
  "PhD",
];

export const careers: Career[] = [
  {
    id: "software-developer",
    title: "Software Developer",
    description: "Design, develop, and maintain software applications. Work with programming languages and frameworks to build solutions.",
    requiredSkills: ["Programming", "Problem Solving", "Critical Thinking"],
    relatedInterests: ["Technology", "Engineering"],
    educationLevels: ["Bachelor's Degree", "Master's Degree"],
    salaryRange: "$70,000 - $150,000",
    growthRate: "25%",
    icon: "💻",
    resources: [
      { name: "freeCodeCamp", url: "https://www.freecodecamp.org", type: "course" },
      { name: "The Odin Project", url: "https://www.theodinproject.com", type: "course" },
      { name: "CS50 by Harvard", url: "https://cs50.harvard.edu", type: "video" },
    ],
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    description: "Analyze complex data to help organizations make better decisions. Use statistics, machine learning, and visualization.",
    requiredSkills: ["Data Analysis", "Programming", "Mathematics", "Problem Solving"],
    relatedInterests: ["Technology", "Science", "Research"],
    educationLevels: ["Bachelor's Degree", "Master's Degree", "PhD"],
    salaryRange: "$85,000 - $165,000",
    growthRate: "36%",
    icon: "📊",
    resources: [
      { name: "Kaggle Learn", url: "https://www.kaggle.com/learn", type: "course" },
      { name: "DataCamp", url: "https://www.datacamp.com", type: "course" },
      { name: "Google Data Analytics", url: "https://grow.google/certificates/data-analytics", type: "course" },
    ],
  },
  {
    id: "ux-designer",
    title: "UX/UI Designer",
    description: "Create user-centered designs for digital products. Focus on user experience, visual design, and interaction patterns.",
    requiredSkills: ["Design", "Creativity", "Communication", "Problem Solving"],
    relatedInterests: ["Arts & Design", "Technology"],
    educationLevels: ["Diploma", "Bachelor's Degree"],
    salaryRange: "$60,000 - $120,000",
    growthRate: "23%",
    icon: "🎨",
    resources: [
      { name: "Google UX Design", url: "https://grow.google/certificates/ux-design", type: "course" },
      { name: "Figma Learn", url: "https://www.figma.com/resources/learn-design", type: "video" },
      { name: "Nielsen Norman Group", url: "https://www.nngroup.com/articles", type: "article" },
    ],
  },
  {
    id: "marketing-manager",
    title: "Marketing Manager",
    description: "Develop and execute marketing strategies to promote products or services. Manage campaigns and analyze market trends.",
    requiredSkills: ["Marketing", "Communication", "Creativity", "Data Analysis"],
    relatedInterests: ["Business", "Media & Entertainment"],
    educationLevels: ["Bachelor's Degree", "Master's Degree"],
    salaryRange: "$65,000 - $140,000",
    growthRate: "10%",
    icon: "📢",
    resources: [
      { name: "HubSpot Academy", url: "https://academy.hubspot.com", type: "course" },
      { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com", type: "course" },
      { name: "Marketing Fundamentals", url: "https://www.coursera.org/learn/marketing", type: "course" },
    ],
  },
  {
    id: "financial-analyst",
    title: "Financial Analyst",
    description: "Analyze financial data and trends to guide business decisions. Create reports and forecasts for organizations.",
    requiredSkills: ["Finance", "Data Analysis", "Mathematics", "Critical Thinking"],
    relatedInterests: ["Finance", "Business"],
    educationLevels: ["Bachelor's Degree", "Master's Degree"],
    salaryRange: "$60,000 - $130,000",
    growthRate: "9%",
    icon: "💰",
    resources: [
      { name: "Khan Academy Finance", url: "https://www.khanacademy.org/economics-finance-domain", type: "video" },
      { name: "Corporate Finance Institute", url: "https://corporatefinanceinstitute.com/resources", type: "course" },
      { name: "Investopedia", url: "https://www.investopedia.com", type: "article" },
    ],
  },
  {
    id: "healthcare-professional",
    title: "Healthcare Professional",
    description: "Provide medical care and support to patients. Work in hospitals, clinics, or research facilities to improve health outcomes.",
    requiredSkills: ["Research", "Communication", "Problem Solving", "Critical Thinking"],
    relatedInterests: ["Healthcare", "Science", "Social Services"],
    educationLevels: ["Bachelor's Degree", "Master's Degree", "PhD"],
    salaryRange: "$50,000 - $200,000",
    growthRate: "15%",
    icon: "🏥",
    resources: [
      { name: "Khan Academy Health", url: "https://www.khanacademy.org/science/health-and-medicine", type: "video" },
      { name: "Coursera Health Courses", url: "https://www.coursera.org/browse/health", type: "course" },
      { name: "WHO Learning", url: "https://www.who.int/publications", type: "article" },
    ],
  },
  {
    id: "project-manager",
    title: "Project Manager",
    description: "Plan, execute, and close projects successfully. Coordinate teams, manage resources, and ensure deadlines are met.",
    requiredSkills: ["Project Management", "Leadership", "Communication", "Problem Solving"],
    relatedInterests: ["Business", "Technology"],
    educationLevels: ["Bachelor's Degree", "Master's Degree"],
    salaryRange: "$70,000 - $140,000",
    growthRate: "11%",
    icon: "📋",
    resources: [
      { name: "Google Project Management", url: "https://grow.google/certificates/project-management", type: "course" },
      { name: "PMI Learning", url: "https://www.pmi.org/learning", type: "course" },
      { name: "Asana Academy", url: "https://academy.asana.com", type: "video" },
    ],
  },
  {
    id: "content-writer",
    title: "Content Writer",
    description: "Create engaging written content for various platforms. Develop articles, blogs, marketing copy, and more.",
    requiredSkills: ["Writing", "Creativity", "Research", "Communication"],
    relatedInterests: ["Media & Entertainment", "Arts & Design", "Education"],
    educationLevels: ["High School", "Diploma", "Bachelor's Degree"],
    salaryRange: "$40,000 - $80,000",
    growthRate: "9%",
    icon: "✍️",
    resources: [
      { name: "Grammarly Blog", url: "https://www.grammarly.com/blog", type: "article" },
      { name: "Copyblogger", url: "https://copyblogger.com", type: "article" },
      { name: "Content Marketing Institute", url: "https://contentmarketinginstitute.com", type: "course" },
    ],
  },
  {
    id: "environmental-scientist",
    title: "Environmental Scientist",
    description: "Study and protect the environment. Conduct research, develop policies, and work on sustainability initiatives.",
    requiredSkills: ["Research", "Data Analysis", "Critical Thinking", "Problem Solving"],
    relatedInterests: ["Environment", "Science", "Research"],
    educationLevels: ["Bachelor's Degree", "Master's Degree", "PhD"],
    salaryRange: "$55,000 - $100,000",
    growthRate: "8%",
    icon: "🌱",
    resources: [
      { name: "Coursera Environmental Science", url: "https://www.coursera.org/courses?query=environmental%20science", type: "course" },
      { name: "EPA Resources", url: "https://www.epa.gov/students", type: "article" },
      { name: "edX Sustainability", url: "https://www.edx.org/learn/sustainability", type: "course" },
    ],
  },
  {
    id: "teacher-educator",
    title: "Teacher / Educator",
    description: "Educate and inspire students at various levels. Develop curriculum, conduct lessons, and assess student progress.",
    requiredSkills: ["Communication", "Leadership", "Creativity", "Public Speaking"],
    relatedInterests: ["Education", "Social Services"],
    educationLevels: ["Bachelor's Degree", "Master's Degree"],
    salaryRange: "$45,000 - $85,000",
    growthRate: "5%",
    icon: "📚",
    resources: [
      { name: "Coursera Teaching", url: "https://www.coursera.org/courses?query=teaching", type: "course" },
      { name: "Edutopia", url: "https://www.edutopia.org", type: "article" },
      { name: "Khan Academy Teaching Tips", url: "https://www.khanacademy.org/coach-res", type: "video" },
    ],
  },
];

export function getCareerRecommendations(
  skills: string[],
  interests: string[],
  education: string
): Career[] {
  const scoredCareers = careers.map((career) => {
    let score = 0;

    // Score based on skills match
    const skillMatches = career.requiredSkills.filter((skill) =>
      skills.includes(skill)
    ).length;
    score += skillMatches * 3;

    // Score based on interests match
    const interestMatches = career.relatedInterests.filter((interest) =>
      interests.includes(interest)
    ).length;
    score += interestMatches * 2;

    // Score based on education match
    if (career.educationLevels.includes(education)) {
      score += 2;
    }

    return { career, score };
  });

  // Sort by score and return top matches
  return scoredCareers
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .map((item) => item.career);
}
