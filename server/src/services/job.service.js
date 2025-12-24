// Mock Job Database - 50 diverse tech job listings
const mockJobs = [
    {
        id: "1",
        title: "Senior Full Stack Developer",
        company: "TechCorp Inc.",
        location: "Remote",
        type: "Full-time",
        experience: "Senior",
        skills: ["React", "Node.js", "MongoDB", "AWS", "Docker"],
        salary: "$120k - $160k",
        description: "Build and maintain scalable web applications using modern technologies. Lead technical decisions and mentor junior developers.",
        posted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        url: "https://example.com/jobs/1"
    },
    {
        id: "2",
        title: "Frontend Developer",
        company: "StartupHub",
        location: "New York, NY",
        type: "Full-time",
        experience: "Mid",
        skills: ["React", "TypeScript", "CSS", "Redux", "Jest"],
        salary: "$90k - $120k",
        description: "Create beautiful, responsive user interfaces for our SaaS platform. Work closely with design and product teams.",
        posted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        url: "https://example.com/jobs/2"
    },
    {
        id: "3",
        title: "Backend Engineer",
        company: "DataFlow Systems",
        location: "San Francisco, CA",
        type: "Full-time",
        experience: "Mid",
        skills: ["Python", "Django", "PostgreSQL", "Redis", "Kubernetes"],
        salary: "$110k - $140k",
        description: "Design and implement robust backend services for high-traffic applications. Focus on performance and scalability.",
        posted: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        url: "https://example.com/jobs/3"
    },
    {
        id: "4",
        title: "DevOps Engineer",
        company: "CloudNative Ltd",
        location: "Remote",
        type: "Full-time",
        experience: "Senior",
        skills: ["AWS", "Terraform", "Docker", "Kubernetes", "CI/CD"],
        salary: "$130k - $170k",
        description: "Automate infrastructure and deployment pipelines. Ensure 99.99% uptime for critical services.",
        posted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        url: "https://example.com/jobs/4"
    },
    {
        id: "5",
        title: "Junior React Developer",
        company: "WebWorks Agency",
        location: "Austin, TX",
        type: "Full-time",
        experience: "Entry",
        skills: ["React", "JavaScript", "HTML", "CSS", "Git"],
        salary: "$60k - $80k",
        description: "Learn and grow with our team building client websites and web apps. Great mentorship program.",
        posted: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        url: "https://example.com/jobs/5"
    },
    {
        id: "6",
        title: "Data Scientist",
        company: "AI Innovations",
        location: "Boston, MA",
        type: "Full-time",
        experience: "Mid",
        skills: ["Python", "Machine Learning", "TensorFlow", "Pandas", "SQL"],
        salary: "$100k - $135k",
        description: "Build ML models to solve complex business problems. Work with large datasets and cutting-edge AI.",
        posted: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        url: "https://example.com/jobs/6"
    },
    {
        id: "7",
        title: "Mobile Developer (React Native)",
        company: "AppMakers Co",
        location: "Los Angeles, CA",
        type: "Full-time",
        experience: "Mid",
        skills: ["React Native", "JavaScript", "iOS", "Android", "Firebase"],
        salary: "$95k - $125k",
        description: "Develop cross-platform mobile applications for iOS and Android. Ship features used by millions.",
        posted: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
        url: "https://example.com/jobs/7"
    },
    {
        id: "8",
        title: "UI/UX Designer",
        company: "DesignFirst Studio",
        location: "Remote",
        type: "Contract",
        experience: "Mid",
        skills: ["Figma", "Sketch", "Adobe XD", "User Research", "Prototyping"],
        salary: "$80k - $110k",
        description: "Design intuitive user experiences for web and mobile products. Conduct user research and A/B testing.",
        posted: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
        url: "https://example.com/jobs/8"
    },
    {
        id: "9",
        title: "Product Manager",
        company: "ProductCo",
        location: "Seattle, WA",
        type: "Full-time",
        experience: "Senior",
        skills: ["Product Strategy", "Agile", "SQL", "Analytics", "Roadmapping"],
        salary: "$140k - $180k",
        description: "Own product vision and roadmap. Work with engineering, design, and business stakeholders.",
        posted: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        url: "https://example.com/jobs/9"
    },
    {
        id: "10",
        title: "Machine Learning Engineer",
        company: "DeepTech AI",
        location: "San Francisco, CA",
        type: "Full-time",
        experience: "Senior",
        skills: ["Python", "PyTorch", "TensorFlow", "MLOps", "AWS"],
        salary: "$150k - $200k",
        description: "Build and deploy ML models at scale. Work on NLP, computer vision, and recommendation systems.",
        posted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        url: "https://example.com/jobs/10"
    }
];

// Generate more diverse jobs with India locations
const additionalJobs = [
    // India Jobs - Bangalore
    { id: "11", title: "Senior Full Stack Developer", company: "Flipkart", location: "Bangalore, India", type: "Full-time", experience: "Senior", skills: ["React", "Node.js", "Java", "Microservices", "AWS"], salary: "₹25L - ₹35L", description: "Build scalable e-commerce platforms serving millions of users.", posted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), url: "https://www.naukri.com/job-listings" },
    { id: "12", title: "DevOps Engineer", company: "Amazon India", location: "Bangalore, India", type: "Full-time", experience: "Mid", skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Python"], salary: "₹18L - ₹28L", description: "Automate deployment pipelines for AWS India services.", posted: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), url: "https://www.linkedin.com/jobs" },
    { id: "13", title: "Frontend Developer", company: "Infosys", location: "Bangalore, India", type: "Full-time", experience: "Mid", skills: ["React", "Angular", "TypeScript", "CSS", "Redux"], salary: "₹12L - ₹18L", description: "Develop modern web applications for global clients.", posted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), url: "https://www.naukri.com/job-listings" },
    { id: "14", title: "Data Scientist", company: "Swiggy", location: "Bangalore, India", type: "Full-time", experience: "Mid", skills: ["Python", "Machine Learning", "SQL", "Pandas", "TensorFlow"], salary: "₹15L - ₹25L", description: "Build ML models for food delivery optimization.", posted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), url: "https://www.instahyre.com" },
    { id: "15", title: "React Native Developer", company: "CRED", location: "Bangalore, India", type: "Full-time", experience: "Mid", skills: ["React Native", "JavaScript", "Redux", "iOS", "Android"], salary: "₹18L - ₹28L", description: "Build fintech mobile apps with exceptional UX.", posted: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), url: "https://www.linkedin.com/jobs" },

    // India Jobs - Mumbai/Pune
    { id: "16", title: "Backend Engineer", company: "Tata Consultancy Services", location: "Mumbai, India", type: "Full-time", experience: "Mid", skills: ["Java", "Spring Boot", "PostgreSQL", "Microservices"], salary: "₹10L - ₹16L", description: "Design backend systems for enterprise clients.", posted: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), url: "https://www.naukri.com/job-listings" },
    { id: "17", title: "Machine Learning Engineer", company: "Fractal Analytics", location: "Mumbai, India", type: "Full-time", experience: "Senior", skills: ["Python", "PyTorch", "Deep Learning", "MLOps", "AWS"], salary: "₹25L - ₹40L", description: "Deploy AI solutions for Fortune 500 companies.", posted: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), url: "https://www.linkedin.com/jobs" },
    { id: "18", title: "Full Stack Developer", company: "Tech Mahindra", location: "Pune, India", type: "Full-time", experience: "Mid", skills: ["Angular", "Node.js", "MongoDB", "Docker"], salary: "₹12L - ₹20L", description: "Work on digital transformation projects.", posted: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), url: "https://www.naukri.com/job-listings" },
    { id: "19", title: "UI/UX Designer", company: "Persistent Systems", location: "Pune, India", type: "Full-time", experience: "Mid", skills: ["Figma", "Adobe XD", "Prototyping", "User Research"], salary: "₹8L - ₹14L", description: "Design enterprise software interfaces.", posted: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), url: "https://www.instahyre.com" },

    // India Jobs - Hyderabad/NCR
    { id: "20", title: "Cloud Architect", company: "Microsoft India", location: "Hyderabad, India", type: "Full-time", experience: "Senior", skills: ["Azure", "Cloud Architecture", "Kubernetes", "Terraform"], salary: "₹30L - ₹50L", description: "Design Azure cloud solutions for global customers.", posted: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), url: "https://www.linkedin.com/jobs" },
    { id: "21", title: "Software Engineer", company: "Google India", location: "Gurgaon, India", type: "Full-time", experience: "Senior", skills: ["Java", "Go", "Distributed Systems", "Algorithms"], salary: "₹35L - ₹55L", description: "Build products used by billions globally.", posted: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), url: "https://careers.google.com" },
    { id: "22", title: "Python Developer", company: "OLX India", location: "Gurgaon, India", type: "Full-time", experience: "Mid", skills: ["Python", "Django", "PostgreSQL", "Redis"], salary: "₹12L - ₹18L", description: "Scale classified platform backend.", posted: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), url: "https://www.naukri.com/job-listings" },
    { id: "23", title: "QA Engineer", company: "Zomato", location: "Gurgaon, India", type: "Full-time", experience: "Mid", skills: ["Selenium", "Cypress", "API Testing", "JavaScript"], salary: "₹10L - ₹16L", description: "Ensure quality of food-tech platform.", posted: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000), url: "https://www.instahyre.com" },

    // Remote India Jobs
    { id: "24", title: "Frontend Engineer", company: "Razorpay", location: "Remote, India", type: "Full-time", experience: "Mid", skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"], salary: "₹15L - ₹25L", description: "Build payment gateway dashboards.", posted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), url: "https://www.linkedin.com/jobs" },
    { id: "25", title: "Node.js Developer", company: "Paytm", location: "Remote, India", type: "Full-time", experience: "Mid", skills: ["Node.js", "Express", "MongoDB", "Microservices"], salary: "₹14L - ₹22L", description: "Develop fintech backend services.", posted: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), url: "https://www.naukri.com/job-listings" },

    // Some US/Global Jobs (keeping diversity)
    { id: "26", title: "QA Engineer", company: "TestPro", location: "Remote", type: "Full-time", experience: "Mid", skills: ["Selenium", "JavaScript", "Cypress", "API Testing"], salary: "$80k - $100k", description: "Ensure quality through automated testing.", posted: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000), url: "https://www.indeed.com" },
    { id: "27", title: "Cloud Architect", company: "Enterprise Solutions", location: "Chicago, IL", type: "Full-time", experience: "Senior", skills: ["AWS", "Azure", "GCP", "Microservices", "Security"], salary: "$160k - $210k", description: "Design cloud infrastructure for enterprise clients.", posted: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000), url: "https://www.linkedin.com/jobs" },
    { id: "28", title: "Frontend Intern", company: "Innovation Labs", location: "Remote", type: "Internship", experience: "Entry", skills: ["HTML", "CSS", "JavaScript", "React"], salary: "$20/hr", description: "Summer internship building web interfaces.", posted: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), url: "https://www.indeed.com" },
    { id: "29", title: "Security Engineer", company: "CyberGuard", location: "Washington DC", type: "Full-time", experience: "Senior", skills: ["Security", "Penetration Testing", "Python", "Networking"], salary: "$130k - $170k", description: "Protect infrastructure from cyber threats.", posted: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000), url: "https://www.dice.com" },
    { id: "30", title: "Node.js Developer", company: "BackendPro", location: "Denver, CO", type: "Full-time", experience: "Mid", skills: ["Node.js", "Express", "MongoDB", "GraphQL"], salary: "$95k - $120k", description: "Build scalable APIs and microservices.", posted: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), url: "https://www.indeed.com" },

    // More India Entry-level Jobs
    { id: "31", title: "Junior Frontend Developer", company: "Wipro", location: "Bangalore, India", type: "Full-time", experience: "Entry", skills: ["HTML", "CSS", "JavaScript", "React"], salary: "₹4L - ₹7L", description: "Start your career with a global IT leader.", posted: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), url: "https://www.naukri.com/job-listings" },
    { id: "32", title: "Software Trainee", company: "HCL Technologies", location: "Chennai, India", type: "Full-time", experience: "Entry", skills: ["Java", "Python", "SQL", "Git"], salary: "₹3.5L - ₹5L", description: "Graduate training program with mentorship.", posted: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), url: "https://www.naukri.com/job-listings" },
    { id: "33", title: "Data Analyst", company: "Accenture India", location: "Mumbai, India", type: "Full-time", experience: "Entry", skills: ["SQL", "Excel", "Python", "Tableau"], salary: "₹5L - ₹8L", description: "Analyze business data for insights.", posted: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), url: "https://www.linkedin.com/jobs" }
];

const allJobs = [...mockJobs, ...additionalJobs];

/**
 * Get all jobs
 */
const getAllJobs = () => {
    return allJobs.map(job => ({
        ...job,
        postedDaysAgo: Math.floor((Date.now() - job.posted.getTime()) / (24 * 60 * 60 * 1000))
    }));
};

/**
 * Get job by ID
 */
const getJobById = (id) => {
    const job = allJobs.find(j => j.id === id);
    if (!job) return null;

    return {
        ...job,
        postedDaysAgo: Math.floor((Date.now() - job.posted.getTime()) / (24 * 60 * 60 * 1000))
    };
};

/**
 * Search jobs with filters
 */
const searchJobs = (filters = {}) => {
    let results = [...allJobs];

    // Filter by search query (title or company)
    if (filters.query) {
        const query = filters.query.toLowerCase();
        results = results.filter(job =>
            job.title.toLowerCase().includes(query) ||
            job.company.toLowerCase().includes(query)
        );
    }

    // Filter by location
    if (filters.location) {
        results = results.filter(job =>
            job.location.toLowerCase().includes(filters.location.toLowerCase())
        );
    }

    // Filter by job type
    if (filters.type) {
        results = results.filter(job => job.type === filters.type);
    }

    // Filter by experience level
    if (filters.experience) {
        results = results.filter(job => job.experience === filters.experience);
    }

    // Filter by required skills
    if (filters.skills && filters.skills.length > 0) {
        results = results.filter(job =>
            filters.skills.some(skill =>
                job.skills.some(jobSkill => jobSkill.toLowerCase().includes(skill.toLowerCase()))
            )
        );
    }

    // Add metadata
    return results.map(job => ({
        ...job,
        postedDaysAgo: Math.floor((Date.now() - job.posted.getTime()) / (24 * 60 * 60 * 1000))
    }));
};

module.exports = {
    getAllJobs,
    getJobById,
    searchJobs
};
