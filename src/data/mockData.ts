export type Stream = 'Science' | 'Commerce' | 'Arts' | 'Technology' | 'Creativity';

export interface Question {
  id: number;
  text: string;
  options: {
    text: string;
    category: Stream;
  }[];
}

export const ASSESSMENT_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "What kind of projects do you enjoy most?",
    options: [
      { text: "Conducting laboratory experiments", category: "Science" },
      { text: "Managing a small mock business", category: "Commerce" },
      { text: "Writing stories or analyzing history", category: "Arts" },
      { text: "Building a mobile app or website", category: "Technology" },
      { text: "Designing posters or digital art", category: "Creativity" },
    ]
  },
  {
    id: 2,
    text: "Which of these subjects fascinates you during school?",
    options: [
      { text: "Laws of Physics and Biology", category: "Science" },
      { text: "Economics and Accountancy", category: "Commerce" },
      { text: "Literature and Social Studies", category: "Arts" },
      { text: "Computer Science and Logic", category: "Technology" },
      { text: "Visual Arts and Music", category: "Creativity" },
    ]
  },
  {
    id: 3,
    text: "On a free weekend, you would rather:",
    options: [
      { text: "Visit a science museum", category: "Science" },
      { text: "Read about the stock market", category: "Commerce" },
      { text: "Visit an ancient historical site", category: "Arts" },
      { text: "Play around with new software", category: "Technology" },
      { text: "Sketch or paint something new", category: "Creativity" },
    ]
  },
  {
    id: 4,
    text: "How do you prefer to solve problems?",
    options: [
      { text: "Using systematic scientific methods", category: "Science" },
      { text: "Analyzing financial feasibility", category: "Commerce" },
      { text: "Understanding human emotions/behavior", category: "Arts" },
      { text: "Writing a script to automate it", category: "Technology" },
      { text: "Thinking of an out-of-the-box design", category: "Creativity" },
    ]
  },
  {
    id: 5,
    text: "If you were to write a book, it would be about:",
    options: [
      { text: "A breakthrough in medicine", category: "Science" },
      { text: "How to build a billion-dollar company", category: "Commerce" },
      { text: "The biography of a world leader", category: "Arts" },
      { text: "The future of Artificial Intelligence", category: "Technology" },
      { text: "A collection of poetry or photography", category: "Creativity" },
    ]
  },
  {
    id: 6,
    text: "Which of these icons inspires you most?",
    options: [
      { text: "Marie Curie", category: "Science" },
      { text: "Warren Buffett", category: "Commerce" },
      { text: "Shashi Tharoor", category: "Arts" },
      { text: "Elon Musk (SpaceX/Tesla)", category: "Technology" },
      { text: "Leonardo da Vinci", category: "Creativity" },
    ]
  },
  {
    id: 7,
    text: "What do you notice first about a new gadget?",
    options: [
      { text: "The hardware specifications", category: "Science" },
      { text: "The price and market position", category: "Commerce" },
      { text: "The cultural impact it has", category: "Arts" },
      { text: "The software features and UI", category: "Technology" },
      { text: "The aesthetic design and colors", category: "Creativity" },
    ]
  },
  {
    id: 8,
    text: "In a team, you are usually the one who:",
    options: [
      { text: "Ensures the data is accurate", category: "Science" },
      { text: "Keeps track of the budget", category: "Commerce" },
      { text: "Writes the final report/presentation", category: "Arts" },
      { text: "Handles the technical setup", category: "Technology" },
      { text: "Makes the slides look visually stunning", category: "Creativity" },
    ]
  },
  {
    id: 9,
    text: "Your dream workspace would have:",
    options: [
      { text: "A high-end laboratory", category: "Science" },
      { text: "A sleek office in a financial hub", category: "Commerce" },
      { text: "A quiet library full of books", category: "Arts" },
      { text: "Multiple monitors and powerful PCs", category: "Technology" },
      { text: "An open studio with lots of light", category: "Creativity" },
    ]
  },
  {
    id: 10,
    text: "What's your favorite way to spend $1000?",
    options: [
      { text: "Buying a high-quality microscope", category: "Science" },
      { text: "Investing in stocks or a startup", category: "Commerce" },
      { text: "Traveling to see historical ruins", category: "Arts" },
      { text: "Purchasing a new graphics card", category: "Technology" },
      { text: "Buying premium art supplies", category: "Creativity" },
    ]
  },
  {
    id: 11,
    text: "When watching a movie, you focus on:",
    options: [
      { text: "The scientific accuracy of the plot", category: "Science" },
      { text: "The business deals and power moves", category: "Commerce" },
      { text: "The dialogue and character development", category: "Arts" },
      { text: "The special effects and CGI tech", category: "Technology" },
      { text: "The cinematography and color palette", category: "Creativity" },
    ]
  },
  {
    id: 12,
    text: "Choose a project for a school exhibition:",
    options: [
      { text: "A model showing how energy works", category: "Science" },
      { text: "A business plan for a new cafe", category: "Commerce" },
      { text: "A documentary on local heritage", category: "Arts" },
      { text: "A robot controlled by a smartphone", category: "Technology" },
      { text: "A large-scale mural or sculpture", category: "Creativity" },
    ]
  }
];

export const COLLEGE_ASSESSMENT_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "How do you prefer to spend your professional hours?",
    options: [
      { text: "Solving complex technical problems", category: "Technology" },
      { text: "Leading teams and making decisions", category: "Commerce" },
      { text: "Creating visual or written content", category: "Creativity" },
      { text: "Helping people through counseling", category: "Arts" },
      { text: "Researching and experiments", category: "Science" },
    ]
  },
  {
    id: 2,
    text: "What is your primary driver for success?",
    options: [
      { text: "Innovation and building new tech", category: "Technology" },
      { text: "Financial growth and market leadership", category: "Commerce" },
      { text: "Aesthetic perfection and impact", category: "Creativity" },
      { text: "Social change and justice", category: "Arts" },
      { text: "Scientific discovery and truth", category: "Science" },
    ]
  },
  {
    id: 3,
    text: "Which work environment suits you best?",
    options: [
      { text: "A high-growth tech startup", category: "Technology" },
      { text: "A structured corporate headquarters", category: "Commerce" },
      { text: "A vibrant creative agency", category: "Creativity" },
      { text: "An NGOs or public service office", category: "Arts" },
      { text: "A research university or private lab", category: "Science" },
    ]
  }
];

export const COLLEGE_PATHS = [
  { id: 'job', title: 'Corporate Career', description: 'Enter the industry immediately with a focus on specialized roles.', icon: 'Briefcase' },
  { id: 'studies', title: 'Higher Education', description: 'Pursue Masters or PhD to deepen expertise and research.', icon: 'GraduationCap' },
  { id: 'startup', title: 'Entrepreneurship', description: 'Build your own venture and solve market gaps.', icon: 'Rocket' },
  { id: 'govt', title: 'Government Service', description: 'Serve the nation through administrative or technical exams.', icon: 'ShieldCheck' }
];

export const SKILL_MATRICES: Record<string, { skills: string[]; description: string }> = {
  Technology: {
    skills: ["Full Stack Dev", "Cloud Architecture", "Data Analytics", "System Design"],
    description: "Focus on building scalable digital infrastructure and innovative software solutions."
  },
  Commerce: {
    skills: ["Strategic Planning", "Financial Modeling", "Negotiation", "Project Management"],
    description: "Drive business growth through analytical decision making and leadership."
  },
  Creativity: {
    skills: ["Visual Brand Identity", "User Experience (UX)", "Content Strategy", "Digital Storytelling"],
    description: "Shape the visual and conceptual landscape of brands and media."
  },
  Arts: {
    skills: ["Public Relations", "Human Psychology", "Policy Analysis", "Social Research"],
    description: "Impact society through understanding human behavior and community building."
  },
  Science: {
    skills: ["Research Methodology", "Statistical Analysis", "Advanced Mathematics", "Lab Techniques"],
    description: "Push the boundaries of human knowledge through rigorous investigation."
  }
};

export const STREAM_DATA = {
  Science: {
    subjects: ["Physics", "Chemistry", "Biology", "Mathematics"],
    careers: ["Doctor", "Research Scientist", "Aerospace Engineer", "Biotechnologist"],
    test: [
      { q: "What is the unit of Force?", options: ["Newton", "Joule", "Pascal", "Watt"], correct: "Newton" },
      { q: "Process by which plants make food?", options: ["Respiration", "Photosynthesis", "Transpiration", "Digestion"], correct: "Photosynthesis" }
    ]
  },
  Commerce: {
    subjects: ["Accountancy", "Business Studies", "Economics", "Entrepreneurship"],
    careers: ["Chartered Accountant", "Investment Banker", "Marketing Manager", "Entrepreneur"],
    test: [
      { q: "What is GDP?", options: ["Gross Domestic Product", "General Data Plan", "Gross Delivery Price", "Global Data Product"], correct: "Gross Domestic Product" },
      { q: "The left side of a T-Account is?", options: ["Credit", "Assets", "Debit", "Liability"], correct: "Debit" }
    ]
  },
  Arts: {
    subjects: ["History", "Political Science", "Psychology", "Sociology"],
    careers: ["Psychologist", "Historian", "Journalist", "Civil Servant"],
    test: [
      { q: "Who is known as the Father of History?", options: ["Aristotle", "Herodotus", "Plato", "Socrates"], correct: "Herodotus" },
      { q: "Study of the human mind is called?", options: ["Biology", "Geology", "Psychology", "Sociology"], correct: "Psychology" }
    ]
  },
  Technology: {
    subjects: ["Computer Science", "Information Tech", "Data Science", "Web Development"],
    careers: ["Software Engineer", "Data Scientist", "Cybersecurity Expert", "AI Engineer"],
    test: [
      { q: "What does HTML stand for?", options: ["Higher Text Multi Language", "Hyper Text Markup Language", "Hyper Tool Multi Language", "Hard Text Mini Language"], correct: "Hyper Text Markup Language" },
      { q: "Which is a programming language?", options: ["Snake", "Python", "Lizard", "Eagle"], correct: "Python" }
    ]
  },
  Creativity: {
    subjects: ["Fine Arts", "Graphic Design", "Animation", "Film Making"],
    careers: ["Fashion Designer", "Animator", "Art Director", "Film Director"],
    test: [
      { q: "Primary colors are:", options: ["Red, Blue, Yellow", "Green, Orange, Purple", "Black, White, Gray", "Pink, Teal, Brown"], correct: "Red, Blue, Yellow" },
      { q: "Which tool is used for vector design?", options: ["Word", "Excel", "Illustrator", "Notepad"], correct: "Illustrator" }
    ]
  }
};
