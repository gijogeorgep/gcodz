// Technical Skills (grouped by domain)
export const SK_GROUPS = [
  {
    title: 'Frontend & UI',
    items: [
      'React.js',
      'Next.js',
      'JavaScript (ES6+)',
      'TypeScript',
      'Tailwind CSS',
      'Shadcn UI',
      'Redux',
      'Zustand',
      'Figma (UI/UX)',
      'Framer Motion',
      'GSAP'
    ]
  },
  {
    title: 'Backend & Databases',
    items: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'SQL',
      'Firebase',
      'RESTful APIs',
      'JWT Auth'
    ]
  },
  {
    title: 'Integrations & Deployment',
    items: [
      'Payment Gateways (Razorpay / Cashfree)',
      'Cloudinary',
      'Nodemailer',
      'Git & GitHub',
      'Vercel',
      'SEO Optimization'
    ]
  }
];

export const SK = SK_GROUPS.flatMap((g) => g.items);

export const BR = [
  ['Frontend & Next.js', 95],
  ['Backend & REST APIs', 90],
  ['MongoDB & Databases', 88],
  ['UI/UX & Tailwind CSS', 92]
];

// Freelance & Development Services
export const SERVICES = [
  {
    num: '01',
    title: 'Business, Portfolio & Custom Websites',
    desc: 'Any website built around your exact needs — business & company sites, personal portfolios, landing pages, coaching centres, and NGO platforms, fast and SEO-ready.',
    tags: ['Business Sites', 'Portfolios', 'Landing Pages', 'SEO Ready']
  },
  {
    num: '02',
    title: 'Custom Web Apps & SaaS / LMS',
    desc: 'End-to-end MERN & Next.js web applications with role-based dashboards, secure authentication, admin panels, and scalable RESTful APIs.',
    tags: ['MERN Stack', 'Next.js', 'Admin Panels', 'JWT Auth']
  },
  {
    num: '03',
    title: 'E-Commerce & Booking Systems',
    desc: 'Online stores, rental platforms, and course portals integrated with Razorpay, Cashfree, Cloudinary media, and automated email alerts.',
    tags: ['E-Commerce', 'Razorpay', 'Cashfree', 'Cloudinary']
  },
  {
    num: '04',
    title: 'UI/UX Design & Website Revamps',
    desc: 'Modern interactive interfaces crafted in Figma and built with Tailwind CSS, Framer Motion, and GSAP to upgrade slow or outdated websites.',
    tags: ['Figma', 'Tailwind CSS', 'Framer Motion', 'Redesign']
  }
];

export const CUSTOM_INDUSTRIES = [
  'Hospital & Clinic Booking',
  'Hotel & Resort Management',
  'Restaurant QR Menu & Ordering',
  'Real Estate Portals',
  'Inventory & Billing / POS',
  'School & College ERP',
  'Gym, Salon & Event Booking',
  'Custom API & Admin Dashboards'
];

// Projects data:
// [title, subtitle, description, tags, hue1, hue2, features, liveStatus, images, liveUrl]
export const PR = [
  [
    'Synapse Edu Hub',
    'LMS Platform',
    'Full-stack learning management system engineered with MongoDB, Express.js, React.js, Node.js, and Tailwind CSS. Built secure role-based access control for educators and learners alongside an administrative management dashboard, integrated payment gateway for course purchases, and lesson tracking to monitor student progress.',
    ['MERN Stack', 'Node.js', 'React.js', 'Tailwind', 'MongoDB'],
    260,
    300,
    [
      'Secure role-based access control (RBAC) for educators, learners, and administrators',
      'Administrative management dashboard for curriculum, enrollments, and user oversight',
      'Integrated payment gateway functionality for secure course purchases and transactions',
      'Lesson tracking features to monitor student progress, milestones, and course completion',
      'Crafted an intuitive, responsive user interface ensuring optimized content navigation'
    ],
    'Live',
    [
      { src: '/projects/synapse_homepage.png', caption: 'Public Platform & Course Catalog' },
      { src: '/projects/synapse-dashboard.png', caption: 'Student Portal Dashboard & Classrooms' }
    ],
    'https://www.synapseeduhub.com/'
  ],
  [
    'Rentey',
    'Creator & Equipment Rental Platform',
    'Developed a creator and equipment rental platform enabling seamless gear rentals and peer collaboration. Implemented role-based access control for four distinct user roles: Seller (item management), Buyer (rentals), Creators (freelancers), and Admin (platform oversight). Integrated Cloudinary for media, Nodemailer for alerts, and Razorpay for payments.',
    ['React.js', 'Node.js', 'Razorpay', 'Cloudinary', 'Figma'],
    180,
    220,
    [
      'Role-based access control for four distinct user roles: Seller, Buyer, Creator, and Admin',
      'Integrated Razorpay for secure checkout, rental transactions, and deposit management',
      'Integrated Cloudinary for image asset management and Nodemailer for email notifications',
      'Designed end-to-end UI/UX mockups and interactive wireframes using Figma'
    ],
    'Live',
    null,
    'https://rentey.in/'
  ],
  [
    'MarryMitra',
    'Matrimonial Platform',
    'Built a full-stack matrimonial platform with Next.js, Node.js, Express.js, and MongoDB. Implemented secure authentication and role-based access control for users and admins, profile management, partner search with advanced filters, Cashfree Payment Gateway for paid subscriptions, Cloudinary uploads, and Nodemailer email alerts.',
    ['Next.js', 'MongoDB', 'Cashfree', 'Tailwind CSS', 'REST APIs'],
    330,
    270,
    [
      'Advanced partner search engine with multi-parameter filtering and compatibility attributes',
      'Integrated Cashfree Payment Gateway for recurring and tiered paid membership subscriptions',
      'Added Cloudinary for secure user photo uploads and Nodemailer for automated email notifications',
      'Designed a responsive, SEO-friendly UI using Next.js, React, and Tailwind CSS'
    ],
    'Live',
    [
      { src: '/projects/marrymitra_homepage.png', caption: 'Matrimonial Platform Homepage' }
    ],
    'https://marrymitra.com/'
  ],
  [
    'CV Craft',
    'Resume Builder Application',
    'Full-stack resume builder application using Next.js, React.js, Node.js, Express.js, and MongoDB. Used Next.js and React.js for a fast, SEO-optimized frontend, RESTful backend services, user authentication, and real-time resume customization, preview, and generation.',
    ['Next.js', 'React.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
    280,
    160,
    [
      'Real-time live resume customization, styling preview, and export rendering engine',
      'Next.js and React.js architecture ensuring fast load times and SEO optimization',
      'Developed backend RESTful services using Node.js, Express.js, and MongoDB',
      'Implemented secure user authentication with saved draft management and Tailwind styling'
    ],
    'Live',
    [
      { src: '/projects/cvcrat_homepage.png', caption: 'CV Craft Resume Builder Homepage' }
    ],
    'http://cvcraft.in/'
  ],
  [
    'Esta Connect',
    'CRM Application',
    'Built a full-stack CRM using the MERN stack with role-based access control and RESTful APIs for lead management. Designed a responsive UI with React.js and Tailwind CSS for streamlined customer lifecycle handling.',
    ['MERN Stack', 'React.js', 'Tailwind CSS', 'REST APIs', 'Express.js'],
    220,
    290,
    [
      'End-to-end lead management pipeline with stage tracking and conversion metrics',
      'Role-based access control tailored for sales reps, managers, and system administrators',
      'High-throughput RESTful APIs connecting frontend state with MongoDB records',
      'Intuitive, modern administrative dashboard designed with React.js and Tailwind CSS'
    ],
    'Live',
    null,
    'https://estaconnect.in/'
  ],
  [
    'Vayika Book',
    'Digital Reading & Literature Platform',
    'Engineered a digital literature platform enabling users to browse and read books online. Crafted an intuitive user interface for streamlined content navigation and access, delivering an optimized reading experience across all devices.',
    ['React.js', 'Tailwind CSS', 'JavaScript', 'REST APIs'],
    150,
    210,
    [
      'Fluid digital book reader with adjustable typography and reading preferences',
      'Streamlined content catalog navigation, categorization, and full-text search',
      'Optimized responsiveness and performance for seamless desktop and mobile reading',
      'Modular React component hierarchy designed for rapid asset loading and offline caching'
    ],
    'Live',
    [
      { src: '/projects/vayika_homepage.jpg', caption: 'Home & Digital Reading Showcase' },
      { src: '/projects/vayika-catalog.jpg', caption: 'Interactive Books & E-Books Catalog' }
    ],
    'https://vayikabooks.com/'
  ],
  [
    'Mahila Vikas Samaj',
    'NGO Community Platform',
    'Developed a responsive website for an NGO focused on women empowerment and community development using React.js and modern web technologies to amplify social outreach.',
    ['React.js', 'Tailwind CSS', 'Web Tech', 'Community UI'],
    340,
    40,
    [
      'Showcases community development programs, educational drives, and empowerment workshops',
      'Mobile-first responsive design ensuring accessible browsing across all demographics',
      'Interactive media galleries, announcement boards, and social contribution portals',
      'Engineered with modern React.js best practices for rapid page loading and accessibility'
    ],
    'Live',
    [
      { src: '/projects/mahilavikas_homepage.png', caption: 'Mahila Vikas Samaj Homepage' }
    ],
    'https://www.mahilavikassamaj.org/'
  ],
  [
    'Taskin',
    'Project Management Application',
    'Built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with Zustand for efficient global state management. Implemented user authentication and role-based access control, collaborating with team members using Git and GitHub workflows.',
    ['MERN Stack', 'Zustand', 'Express.js', 'MongoDB', 'Git'],
    200,
    260,
    [
      'Engineered global client-side state management using Zustand for fast, reactive UI updates',
      'Implemented JWT-based authentication and role-based access control across project boards',
      'Designed dynamic task workflows, status tracking, and sprint collaboration tools',
      'Collaborated within an agile team adhering to Git and GitHub best practices'
    ],
    'Internal',
    null,
    null
  ],
  [
    'AI Traffic & Drowsiness Alert',
    'AI & Computer Vision System',
    'Built using Artificial Intelligence and Machine Learning techniques. Recognizes traffic signs from uploaded images and predicts their meanings using a trained model, paired with a driver drowsiness detection system to enhance road safety.',
    ['Machine Learning', 'Computer Vision', 'Python', 'AI', 'Deep Learning'],
    30,
    320,
    [
      'Trained deep learning classification model for accurate traffic sign recognition',
      'Computer vision algorithms analyzing facial landmarks to alert on driver drowsiness',
      'Interactive testing interface to upload street images and receive instant predictions',
      'Source code and model evaluation benchmarks published on GitHub'
    ],
    'GitHub',
    null,
    null
  ],
  [
    'Crescent Study Centre',
    'Coaching & Academic Centre Website',
    'Responsive website developed for Crescent Study Centre (in collaboration with Synapse Edu Hub), showcasing entrance exam coaching programs, compact batch mentorship, campus details, and student inquiry workflows.',
    ['React.js', 'Tailwind CSS', 'Responsive UI', 'Education'],
    195,
    255,
    [
      'Showcases academic coaching programs, entrance preparation tracks, and batch details',
      'Mobile-first responsive layout designed for students and parents on any device',
      'Streamlined inquiry and campus contact pathways for Crescent Study Centre, Mavoor',
      'Fast-loading modern React.js frontend with clean visual hierarchy'
    ],
    'Live',
    [
      { src: '/projects/crescent_homepage.png', caption: 'Crescent Study Centre Homepage' }
    ],
    'https://crescent.synapseeduhub.com/'
  ],
  [
    'MySteel India',
    'Materials & Scrap Trading Platform',
    'Industrial scrap trading platform connecting scrap suppliers with industries for bulk trading of steel, iron, copper, aluminum, and plastic scrap, featuring logistics tracking and dynamic pricing modules.',
    ['React.js', 'Node.js', 'MongoDB', 'Logistics', 'Tailwind CSS'],
    210,
    45,
    [
      'Connects certified scrap suppliers with industrial manufacturers for bulk commodities',
      'Dynamic pricing estimation modules based on global scrap metal indices and grade',
      'Integrated logistics tracking system for consignment dispatch and arrival verification',
      'Responsive full-stack dashboard designed for high-volume order management'
    ],
    'Live',
    [
      { src: '/projects/mysteel_homepage.png', caption: 'MySteel India Platform Homepage' }
    ],
    'https://mysteelindia.in/'
  ]
];

// Experience & Education Timeline
export const TL = [
  [
    2026,
    'MERN Stack Developer — ESTA ENTERPRISES PVT LTD',
    'Developing scalable full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Building responsive, modern user interfaces using React.js and Tailwind CSS. Designing, creating, and integrating secure RESTful APIs. Managing version control with Git, database operations in MongoDB, and application deployment workflows.',
    'Nov 2025 – Present'
  ],
  [
    2025,
    'MERN Stack Developer Intern — Acodez IT Solutions',
    'Built full-stack web features using the MERN stack (MongoDB, Express.js, React.js, Node.js). Created and integrated RESTful APIs. Utilized Git for version control, managed MongoDB databases, and deployed applications while collaborating in an agile team to meet project goals.',
    'Jan 2025 – Aug 2025'
  ],
  [
    2024,
    'Diploma in MERN Stack Development — Aviv Digital, Calicut',
    'Intensive professional diploma in MERN Stack Development. Mastered end-to-end full-stack web development, RESTful API architecture, React, Node.js, Express, MongoDB, and production deployment standards.',
    '2024'
  ],
  [
    2021,
    'B.Sc. Computer Applications (Triple Main) — Sacred Heart College, Kochi',
    'Undergraduate degree in Computer Applications at Sacred Heart College, Thevara, Kochi. Core coursework in software development, database management systems, algorithms, object-oriented programming, and web technologies.',
    '2021 – 2024'
  ]
];

// Certifications & Courses
export const CERTS = [
  {
    title: 'Machine Learning & Artificial Intelligence',
    issuer: 'Rever Tech',
    desc: 'Deep learning, computer vision, data modeling, and neural network applications.'
  },
  {
    title: 'Data Science Specialization',
    issuer: 'SkillVertex',
    desc: 'Data analysis, statistical modeling, data visualization, and predictive analytics.'
  },
  {
    title: 'UI/UX Design',
    issuer: 'Zoople Technologies',
    desc: 'User research, wireframing, component design systems, and prototyping in Figma.'
  }
];

// Achievements & Extra
export const ACHIEVEMENTS = [
  {
    badge: 'NSS Volunteer',
    org: 'Sacred Heart College',
    desc: 'Served as an active NSS Volunteer during college, participating in community service and social outreach programs.'
  },
  {
    badge: 'Languages',
    org: 'Proficiency',
    desc: 'Malayalam (Native Proficiency), English (Intermediate Professional Proficiency).'
  }
];

// Client Testimonials
export const TESTIMONIALS = [
  {
    name: 'Adithya R. Nair',
    role: 'Associate Program Coordinator',
    company: 'Mahila Vikas Samaj',
    quote:
      'We had an excellent experience working with gcodz for the development of the Mahila Vikas Samaj website. Their team was highly professional, responsive, and committed to delivering quality work. The website was developed with great attention to detail, and they were always available to address our requirements and suggestions. I highly recommend gcodz to anyone looking for reliable and high-quality web development services.',
    image: '/Review/adithya.jpeg'
  },
  {
    name: 'Amith Girish',
    role: 'CEO & Founder',
    company: 'Synapse Edu Hub',
    quote:
      'gcodz delivered a modern, intuitive, and high-performing e-learning platform that aligned perfectly with our vision. From planning to execution, the project was handled with professionalism, technical expertise, and attention to detail. The final platform exceeded our expectations in both design and functionality. We would confidently recommend gcodz for anyone seeking reliable and high-quality web development services.',
    image: '/Review/amith.jpeg'
  },
  {
    name: 'Muhammed Fasir',
    role: 'Founder',
    company: 'My Steel India',
    quote:
      'I had my website created by Gcodz for my steel and scrap brand, and I am extremely satisfied with their work. The final website was even better than I expected. Their team maintained smooth and professional communication throughout the entire process and delivered the project on time as promised. I truly appreciate their dedication, quality of work, and commitment to customer satisfaction. Highly recommended for anyone looking for professional website development services',
    image: '/Review/fazir.jpeg'
  },
  {
    name: 'Ashin Girish',
    role: 'Faculty Member',
    company: 'Synapse Edu Hub',
    quote:
      'We had an excellent experience working with gcodz for the development of the Mahila Vikas Samaj website. Their team was highly professional, responsive, and committed to delivering quality work. The website was developed with great attention to detail, and they were always available to address our requirements and suggestions.',
    image: '/Review/ashin.jpeg'
  }
];

// Social links
export const SO = [
  { name: 'IG', label: 'Instagram', url: 'https://instagram.com/g_co_dz' },
  { name: 'WA', label: 'WhatsApp', url: 'https://wa.me/919778230292' },
  { name: 'LI', label: 'LinkedIn', url: 'https://www.linkedin.com/in/gijo-george-p/' },
  { name: 'GH', label: 'GitHub', url: 'https://github.com' },
  { name: 'EM', label: 'Email', url: 'mailto:gijo@gcodz.in' }
];

export const PROFILE = {
  name: 'GIJO GEORGE P',
  brand: 'GCODZ',
  title: 'Full Stack Developer | UI Designer',
  email: 'gijo@gcodz.in',
  phone: '+91 97782 30292',
  whatsapp: 'https://wa.me/919778230292',
  instagram: 'https://instagram.com/g_co_dz',
  location: 'Kozhikode, Kerala, India',
  address: 'Punnakkal (H), Ruby Villa, Pipeline Road, Mavoor P.O. 673661, Kozhikode, Kerala'
};
