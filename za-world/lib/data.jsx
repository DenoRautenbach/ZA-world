import React from 'react';
import { Code2, Briefcase } from 'lucide-react';

export const CATEGORIES = ["All", "Learnerships", "Bursaries", "Coding Schools", "Jobs", "Skills Programmes", "Learning Paths"];

export const OPPORTUNITIES = [
  {
    id: 1,
    slug: 'wethinkcode-2024',
    title: 'Software Engineering Programme',
    organisation: 'WeThinkCode_',
    category: 'Coding Schools',
    tags: ['IT', 'no-matric-needed', 'stipend', 'full-time'],
    location: 'Cape Town & Johannesburg',
    deadline: 'Rolling',
    description: 'WeThinkCode_ is a tuition-free, 2-year software engineering academy. We train world-class developers. No prior coding experience or matric is required to apply. You simply need to pass our online aptitude tests.',
    requirements: ['South African citizen or permanent resident', 'Age 17–35', 'Must pass online aptitude games', 'Available full-time for 2 years'],
    applyUrl: 'https://apply.wethinkcode.co.za',
    stipend: true,
    featured: true,
  },
  {
    id: 2,
    slug: 'chrysalis-academy-leadership',
    title: '3-Month Youth Development Programme',
    organisation: 'Chrysalis Academy',
    category: 'Skills Programmes',
    tags: ['leadership', 'life-skills', 'residential'],
    location: 'Western Cape',
    deadline: '2026-05-30',
    description: 'A 3-month residential programme focused on physical, mental, and emotional development. Students undergo outdoor training, vocational skill development, and community service. Graduates are often placed in 1-year paid internships.',
    requirements: ['Age 18–25', 'Resident of the Western Cape', 'Unemployed and not in school', 'Pass a physical and medical assessment', 'No criminal record'],
    applyUrl: 'https://chrysalisacademy.org.za',
    stipend: true,
    featured: true,
  },
  {
    id: 3,
    slug: 'harambee-entry-jobs',
    title: 'Entry-Level Job Network',
    organisation: 'Harambee Youth Employment',
    category: 'Jobs',
    tags: ['entry-level', 'networking', 'various-sectors'],
    location: 'National',
    deadline: 'Rolling',
    description: 'Harambee connects young South Africans to entry-level jobs and earning opportunities. By joining the network, you get access to job readiness training, interview prep, and direct connections to employers looking for youth talent.',
    requirements: ['Age 18–34', 'South African ID', 'Currently unemployed'],
    applyUrl: 'https://sayouth.mobi',
    stipend: false,
    featured: true,
  },
  {
    id: 4,
    slug: 'capaciti-ict-learnership',
    title: 'ICT Software Development Learnership',
    organisation: 'CapaCiTi',
    category: 'Learnerships',
    tags: ['IT', 'learnership', 'stipend', 'NQF'],
    location: 'National',
    deadline: '2026-06-15',
    description: 'Launch your tech career with our structured 12-month learnership. You will learn highly sought-after programming languages and get practical workplace experience, all while earning an NQF-accredited qualification and a monthly stipend.',
    requirements: ['Matric certificate', 'Unemployed youth (18-35)', 'South African citizen', 'Basic computer literacy'],
    applyUrl: 'https://capaciti.org.za',
    stipend: true,
    featured: false,
  },
  {
    id: 5,
    slug: 'year-beyond-youth-service',
    title: 'YeBo Youth Service Programme',
    organisation: 'Year Beyond',
    category: 'Skills Programmes',
    tags: ['education', 'social-impact', 'gap-year'],
    location: 'Western Cape & Eastern Cape',
    deadline: '2026-04-30',
    description: 'Year Beyond is a Youth Service partnership offering young people a meaningful gap year volunteering in communities. You will work as an academic or social mentor in schools, gaining valuable work experience and personal development.',
    requirements: ['Age 18-25', 'South African ID', 'Live near a participating school/community', 'Passionate about helping others'],
    applyUrl: 'https://www.yearbeyond.org',
    stipend: true,
    featured: false,
  },
  {
    id: 6,
    slug: 'freecodecamp-online',
    title: 'Full Stack Web Development Certification',
    organisation: 'freeCodeCamp.org',
    category: 'Coding Schools',
    tags: ['self-study', 'remote', 'IT', 'global'],
    location: 'Remote',
    deadline: 'Rolling',
    description: 'Learn to code at your own pace with a completely free, globally recognized curriculum. Build projects for non-profits and earn certifications in HTML/CSS, JavaScript, React, Python, and more. All you need is an internet connection.',
    requirements: ['Access to a computer/smartphone', 'Internet connection', 'Self-motivation'],
    applyUrl: 'https://www.freecodecamp.org',
    stipend: false,
    featured: false,
  },
  {
    id: 7,
    slug: 'umuzi-learnership',
    title: 'Creative & Tech Learnerships',
    organisation: 'Umuzi',
    category: 'Learnerships',
    tags: ['creative', 'IT', 'design', 'stipend'],
    location: 'Johannesburg & Remote',
    deadline: '2026-07-01',
    description: 'Umuzi offers 1-year paid learnerships for high-potential youth in digital disciplines: Data Science, Web Development, UI/UX Design, and Copywriting. You learn on the job by working on real client projects.',
    requirements: ['Must be 18-35 years old', 'South African citizen', 'Pass online assessment'],
    applyUrl: 'https://www.umuzi.org',
    stipend: true,
    featured: true,
  }
];

export const LEARNING_PATHS = [
  {
    id: 1,
    title: "Become a Developer with No Money",
    description: "You don't need university fees to get into tech. Follow these steps to build your skills and get hired.",
    icon: <Code2 className="w-6 h-6 text-[#007A4D]" />,
    steps: [
      { num: 1, title: "Start Free Online", desc: "Spend 2-3 months learning basics on freeCodeCamp.org using a library computer or smartphone.", linkText: "Go to freeCodeCamp", linkUrl: "https://freecodecamp.org" },
      { num: 2, title: "Apply to a Free Bootcamp", desc: "Take the WeThinkCode_ or Umuzi online aptitude tests. If accepted, you learn for free and get a stipend.", linkText: "View Coding Schools", linkUrl: "/opportunities" },
      { num: 3, title: "Build a Portfolio", desc: "Build simple websites for local businesses in your township for free or small fees to prove your skills." },
      { num: 4, title: "Join Harambee or OfferZen", desc: "Use youth job networks to find your first entry-level junior role.", linkText: "Join Harambee", linkUrl: "https://sayouth.mobi" }
    ]
  },
  {
    id: 2,
    title: "Get into Business Without Matric",
    description: "A matric certificate isn't the only way to build a successful career or business.",
    icon: <Briefcase className="w-6 h-6 text-[#FFB612]" />,
    steps: [
      { num: 1, title: "Join a Leadership Programme", desc: "Apply to Chrysalis Academy or Year Beyond to build soft skills, discipline, and workplace readiness.", linkText: "View Skills Programmes", linkUrl: "/opportunities" },
      { num: 2, title: "Develop a Hustle", desc: "Identify a problem in your community and start a small service or product business (e.g. cleaning, tutoring, selling)." },
      { num: 3, title: "Get Support from SEDA", desc: "Visit your local Small Enterprise Development Agency (SEDA) branch for free business training and registration help.", linkText: "Find SEDA", linkUrl: "http://www.seda.org.za" },
      { num: 4, title: "Apply for Micro-Funding", desc: "Look out for NYDA (National Youth Development Agency) grants for young entrepreneurs." }
    ]
  }
];
