// Seed Data for the Alumni Mentorship Platform

const DEFAULT_MENTORS = [
  {
    id: "m1",
    name: "Alex Rivera",
    title: "Senior Staff Software Engineer",
    company: "Google",
    domain: "Software Engineering",
    experience: 8,
    bio: "Passionate about building scalable distributed systems and mentoring the next generation of engineers. Specializes in Go, Kubernetes, and System Design. Ex-Amazon, Ex-Startup Founder.",
    skills: ["System Design", "Go", "Cloud Architecture", "Career Planning"],
    availability: ["Monday 3:00 PM - 5:00 PM", "Wednesday 4:00 PM - 6:00 PM"],
    rating: 4.9,
    reviewsCount: 24,
    avatarColor: "#4f46e5" // Indigo
  },
  {
    id: "m2",
    name: "Sarah Chen",
    title: "Director of Product Management",
    company: "Netflix",
    domain: "Product Management",
    experience: 10,
    bio: "Product leader specializing in growth, experimentation platforms, and personalization algorithms. Helping students transition from technical roles to product leadership.",
    skills: ["Product Strategy", "Growth Hacking", "A/B Testing", "Interview Prep"],
    availability: ["Tuesday 9:00 AM - 11:00 AM", "Thursday 2:00 PM - 4:00 PM"],
    rating: 4.8,
    reviewsCount: 18,
    avatarColor: "#ec4899" // Pink
  },
  {
    id: "m3",
    name: "Dr. David Kim",
    title: "Lead AI Research Scientist",
    company: "OpenAI",
    domain: "Data Science & AI",
    experience: 6,
    bio: "Researcher working on large language models and reinforcement learning. Glad to chat about ML research careers, PhD options, and deep learning architectures.",
    skills: ["Deep Learning", "NLP", "Python", "Research Methodology"],
    availability: ["Friday 1:00 PM - 3:00 PM", "Saturday 10:00 AM - 12:00 PM"],
    rating: 5.0,
    reviewsCount: 32,
    avatarColor: "#10b981" // Emerald
  },
  {
    id: "m4",
    name: "Elena Rostova",
    title: "Senior Management Consultant",
    company: "McKinsey & Company",
    domain: "Management Consulting",
    experience: 5,
    bio: "Helping businesses solve their most complex strategic challenges. Happy to guide students through case interviews, mental models, and consulting recruitment strategies.",
    skills: ["Case Interviews", "Market Entry", "Financial Modeling", "Resume Review"],
    availability: ["Wednesday 10:00 AM - 12:00 PM", "Friday 9:00 AM - 11:00 AM"],
    rating: 4.7,
    reviewsCount: 15,
    avatarColor: "#f59e0b" // Amber
  }
];

const DEFAULT_POSTS = [
  {
    id: "p1",
    title: "How to prepare for System Design interviews at Big Tech?",
    content: "Hi everyone! I have a Staff Engineer interview coming up in a month. I am comfortable with coding and algorithms, but system design feels very open-ended. What resources do you recommend? Should I focus more on high-level database selection, API design, or specific trade-offs like latency vs consistency?",
    category: "Interview Prep",
    author: "Rohan Gupta",
    authorRole: "Student",
    createdAt: "2026-07-05T10:30:00Z",
    upvotes: 12,
    upvotedByUser: false,
    comments: [
      {
        id: "c1",
        author: "Alex Rivera",
        authorRole: "Alumni (Mentor)",
        content: "Hey Rohan! I'd recommend starting with 'Designing Data-Intensive Applications' by Martin Kleppmann to get your fundamentals right. In the interview, the key is structured thinking. Never jump directly into databases. Start with gathering requirements (Scale, QPS, Storage volume), then draw a high-level diagram, and then drill down into bottleneck analysis. Trade-offs are where you earn maximum points!",
        createdAt: "2026-07-05T14:22:00Z"
      },
      {
        id: "c2",
        author: "Simran Kaur",
        authorRole: "Student",
        content: "Alex's advice is gold. I also found ByteByteGo and System Design Primer (on GitHub) very useful for visualizing standard architectures like tinyurl or web crawlers.",
        createdAt: "2026-07-05T16:45:00Z"
      }
    ]
  },
  {
    id: "p2",
    title: "Transitioning from Software Engineer to Product Manager: My Journey",
    content: "I spent 4 years as a frontend engineer before transitioning to a PM role. If you are looking to make a similar pivot, here are my top 3 tips:\n1. Focus on the 'Why' instead of the 'How'. As engineers, we love solving problems. As PMs, we must ensure we are solving the right problems.\n2. Shadow PMs at your current company. Offer to help them write PRDs or analyze data.\n3. Learn to communicate business metrics (LTV, CAC, Retention) to stakeholders.\nHappy to answer any questions in this thread!",
    category: "Career Advice",
    author: "Sarah Chen",
    authorRole: "Alumni (Mentor)",
    createdAt: "2026-07-04T08:15:00Z",
    upvotes: 28,
    upvotedByUser: false,
    comments: [
      {
        id: "c3",
        author: "Amit Patel",
        authorRole: "Student",
        content: "This is extremely helpful, Sarah! Did you pursue an MBA to make the transition, or did you do it internally at your company? I'm currently debating if business school is necessary for this pivot.",
        createdAt: "2026-07-04T11:30:00Z"
      },
      {
        id: "c4",
        author: "Sarah Chen",
        authorRole: "Alumni (Mentor)",
        content: "Great question, Amit. I did an internal transition! An MBA can be helpful for networking and recruiting, but it is not necessary. Internal transition is often the easiest path because you already have trust and domain context at your current company.",
        createdAt: "2026-07-04T13:05:00Z"
      }
    ]
  },
  {
    id: "p3",
    title: "Is it worth learning Rust in 2026 for Web Development?",
    content: "With web frameworks like Axum and Actix getting popular, and WASM expanding rapidly, I'm curious if learning Rust is a good investment for web developers compared to sticking with TS/Node or Go. What are your thoughts on job demand versus developer experience?",
    category: "Tech Stack",
    author: "Vikram Malhotra",
    authorRole: "Student",
    createdAt: "2026-07-03T15:20:00Z",
    upvotes: 7,
    upvotedByUser: false,
    comments: []
  }
];

const DEFAULT_BOOKINGS = [
  {
    id: "b1",
    mentorId: "m1",
    mentorName: "Alex Rivera",
    studentName: "Devansh Sharma",
    studentEmail: "devansh.s@example.com",
    sessionDate: "2026-07-10",
    sessionTime: "Monday 3:00 PM - 5:00 PM",
    message: "I want to get my resume reviewed for backend roles and discuss system design preparation.",
    status: "Approved",
    createdAt: "2026-07-06T09:00:00Z"
  },
  {
    id: "b2",
    mentorId: "m2",
    mentorName: "Sarah Chen",
    studentName: "Priyanka Sen",
    studentEmail: "priyanka.sen@example.com",
    sessionDate: "2026-07-09",
    sessionTime: "Thursday 2:00 PM - 4:00 PM",
    message: "Hi Sarah! I am a frontend developer looking to learn how product managers measure feature success. Would love to chat about transition tips.",
    status: "Pending",
    createdAt: "2026-07-06T14:35:00Z"
  }
];
