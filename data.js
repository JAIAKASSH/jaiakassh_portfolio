/* ==========================================================================
   PORTFOLIO CONTENT CONFIG — Single source of truth for S.B. Jai Akassh
   Keep it curated, authentic, and easy to update.
   After saving a real photo under assets/..., flip `available: true`.
   ========================================================================== */
window.PORTFOLIO_DATA = {
  profile: {
    name: 'S.B. Jai Akassh',
    shortName: 'Jai Akassh',
    monogram: 'JA',
    tagline: 'Computer Science Engineer | AI & Automation | Full-Stack Development | Community Builder',
    location: 'Tiruvannamalai, Tamil Nadu',
    institution: 'SKP Engineering College',
    email: 'sbjaiakassh05@gmail.com',
    resumeUrl: 'assets/SB-Jai-Akassh-Resume.pdf',
    social: {
      linkedin: 'https://www.linkedin.com/in/jaiakassh-s-b-a4aab72ab',
      github: 'https://github.com/JAIAKASSH'
    }
  },

  /* ------------------------------------------------------------------------
     01 — MY STORY (Concise, human 6-part journey beyond academics)
     ------------------------------------------------------------------------ */
  story: [
    {
      step: '01',
      label: 'Software & Code',
      title: 'Drawn to building things that actually work.',
      body: 'What started as curiosity for programming quickly became a habit of turning concepts into functional software instead of leaving ideas on paper.'
    },
    {
      step: '02',
      label: 'Multiple Applications',
      title: 'Learning by shipping across different stacks.',
      body: 'From ML deployments and browser games to campus web platforms and embedded systems, each project taught me something a textbook never covers.'
    },
    {
      step: '03',
      label: 'AI & Automation',
      title: 'Curious about intelligent, practical tools.',
      body: 'I enjoy exploring machine learning, automation, and emerging AI tools—especially where they remove friction from everyday workflows.'
    },
    {
      step: '04',
      label: 'Events & Conferences',
      title: 'Putting work in front of real audiences.',
      body: 'Participating in technical events, hackathons, and conferences taught me how to think clearly, build under constraints, and communicate ideas well.'
    },
    {
      step: '05',
      label: 'Teams & Communities',
      title: 'Taking ownership beyond my own code.',
      body: 'Leading a student cloud community as SKPEC’s first AWS Cloud Club Captain and coordinating teammates during my Cybernaut internship pushed me to grow as a leader.'
    },
    {
      step: '06',
      label: 'Always Learning',
      title: 'Interested in products, startups & what comes next.',
      body: 'I’m drawn to entrepreneurship and continuous learning—staying open to unfamiliar tools, tougher problems, and opportunities outside my comfort zone.'
    }
  ],

  /* ------------------------------------------------------------------------
     02 — SELECTED PROJECTS (Curated 4 flagship + expandable 2 more)
     Strictly verified details only. Zero fabricated features or metrics.
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: 'glucoguide',
      featured: true,
      num: '01',
      title: 'GlucoGuide',
      subtitle: 'ML-Based Web Demonstration',
      category: 'AI & Machine Learning',
      summary: 'A machine learning project deployed as a live interactive web demonstration.',
      role: 'Developer',
      description: 'GlucoGuide brings a machine learning workflow into the browser as an accessible deployed demonstration.',
      verifiedTech: ['Machine Learning', 'Web Deployment'],
      liveUrl: 'https://jaiakassh.github.io/ml_deployment/',
      repoUrl: '',
      image: { src: 'assets/projects/project-glucoguide.jpg', available: true, ratio: '16:10' },
      visualType: 'ml'
    },
    {
      id: 'transitiq',
      featured: true,
      num: '02',
      title: 'TRANSITIQ',
      subtitle: 'Transport Web Application',
      category: 'Full-Stack Development',
      summary: 'A transport-related web application built to streamline campus transport coordination and scheduling.',
      role: 'Developer',
      description: 'TRANSITIQ is deployed online as a practical transport web application designed around real scheduling workflows.',
      verifiedTech: ['React.js', 'FastAPI', 'Tailwind CSS'],
      liveUrl: 'https://transitiq-mgr-off-campus.onrender.com/',
      repoUrl: '',
      image: { src: 'assets/projects/project-transitiq.jpg', available: true, ratio: '16:10' },
      visualType: 'route'
    },
    {
      id: 'glitchbird',
      featured: true,
      num: '03',
      title: 'Glitch Bird',
      subtitle: 'Interactive Browser Game',
      category: 'Web Application',
      summary: 'An interactive browser-based game built with Canvas rendering and a modern React/Next.js stack.',
      role: 'Developer',
      description: 'Combines real-time HTML5 Canvas gameplay inside Next.js and React with Node.js API support.',
      verifiedTech: ['Next.js', 'React', 'Canvas API', 'Node.js API'],
      liveUrl: 'https://glitchbirdkiro.vercel.app/',
      repoUrl: '',
      image: { src: 'assets/projects/project-glitchbird.jpg', available: true, ratio: '16:10' },
      visualType: 'game'
    },
    {
      id: 'gradely',
      featured: true,
      num: '04',
      title: 'Gradely',
      subtitle: 'Student Performance Reporting',
      category: 'Web Application',
      summary: 'A student performance reporting platform tailored around Anna University R2021 academic requirements.',
      role: 'Developer',
      description: 'Built to make academic performance reporting clearer for the Anna University R2021 structure.',
      verifiedTech: ['Web Application', 'Anna University R2021'],
      liveUrl: 'https://gradely-tau.vercel.app/',
      repoUrl: '',
      image: { src: 'assets/projects/project-gradely.jpg', available: true, ratio: '16:10' },
      visualType: 'report'
    },
    // Expandable additional deployed work (AWS SCD kept at very last)
    {
      id: 'blood-donation',
      featured: false,
      num: '05',
      title: 'Blood Donation Camp',
      subtitle: 'Community Platform',
      category: 'Web Application',
      summary: 'A web platform developed to support blood donation camp-related activities.',
      role: 'Developer',
      description: 'A straightforward, deployed web hub supporting a community blood donation camp.',
      verifiedTech: ['Web Application'],
      liveUrl: 'https://blooddonationcamptn.vercel.app/',
      repoUrl: '',
      image: { src: 'assets/projects/project-blooddonation.jpg', available: true, ratio: '16:10' },
      visualType: 'community'
    },
    {
      id: 'aws-scd-skpec',
      featured: false,
      num: '06',
      title: 'AWS Student Community Day – SKPEC',
      subtitle: 'Community Event Website',
      category: 'Cloud & AWS',
      summary: 'The official website built for the inaugural AWS student community event at SKP Engineering College.',
      role: 'AWS Cloud Club Captain & Developer',
      description: 'Created as the central web presence for AWS Student Community Day – SKPEC, supporting event awareness and student participation.',
      verifiedTech: ['Web Application', 'AWS Community Event'],
      liveUrl: 'https://aws-scd-skpec-lyrlssn5q-jaiakasshs-projects.vercel.app/',
      repoUrl: '',
      image: { src: 'assets/projects/project-aws-scd.jpg', available: true, ratio: '16:10' },
      visualType: 'cloud'
    }
  ],

  // Internship builds shown in Cybernaut Tech Trio section (opens clean drawer)
  internshipBuilds: [
    {
      id: 'sentiment-analyzer',
      num: 'INT 01',
      title: 'Product Sentiment Analyzer & Review Dashboard',
      subtitle: 'Cybernaut Tech Trio Internship',
      category: 'AI / Full-Stack',
      summary: 'Developed as part of the three-month Cybernaut Tech Trio project internship.',
      role: 'Team Lead & Contributor',
      description: 'Built during the Cybernaut Tech Trio internship while leading project coordination and team development activities.',
      verifiedTech: ['Sentiment Analysis', 'Review Dashboard'],
      liveUrl: '',
      repoUrl: '',
      image: { src: 'assets/projects/project-sentiment.png', available: false, ratio: '16:10' }
    },
    {
      id: 'online-bookstore',
      num: 'INT 02',
      title: 'Online Book Store Website',
      subtitle: 'Django + Gemini-Powered Summaries',
      category: 'Full-Stack / AI',
      summary: 'An online book store web application developed using Django with Gemini-powered book summaries.',
      role: 'Team Lead & Contributor',
      description: 'Developed collaboratively during the Cybernaut Tech Trio internship, combining Django with Gemini-powered book summaries.',
      verifiedTech: ['Django', 'Gemini-Powered Book Summaries'],
      liveUrl: '',
      repoUrl: '',
      image: { src: 'assets/projects/project-bookstore.png', available: false, ratio: '16:10' }
    }
  ],

  /* ------------------------------------------------------------------------
     03 — ACHIEVEMENTS MEDIA (STRICT: 1 single photo for ITEF, ZERO certificates)
     ------------------------------------------------------------------------ */
  achievements: {
    itefPhoto: {
      id: 'itef-main',
      title: 'ITEF PDCE International Conference – 2025',
      meta: 'Chennai Trade Centre · 12–13 September 2025',
      caption: 'First Prize & ₹1,20,000 cash award at ITEF PDCE International Conference 2025, inaugurated by the Tamil Nadu Chief Minister and Deputy Chief Minister.',
      src: 'assets/achievements/itef-award.jpg',
      ratio: '16:10',
      categoryLabel: 'ITEF PDCE 2025',
      available: true
    },
    otherPhotos: [
      {
        id: 'ach-mostrax',
        title: "MOSTRAX '26 Technical Symposium",
        meta: 'University College of Engineering, Arni',
        caption: "Receiving recognition on stage at MOSTRAX '26, Department of ECE.",
        src: 'assets/achievements/recognition-01.jpg',
        ratio: '16:10',
        categoryLabel: 'Symposium',
        available: true
      },
      {
        id: 'ach-hackathon',
        title: 'Department-Level Hackathon',
        meta: 'SKP Engineering College',
        caption: 'Awarded on stage alongside faculty and teammates at the department-level hackathon.',
        src: 'assets/achievements/dept. lvl hackathon.jpeg',
        ratio: '16:10',
        categoryLabel: 'Hackathon',
        available: true
      },
      {
        id: 'ach-stage-talk',
        title: 'Technical Presentation — From Failure to Innovation',
        meta: 'Presenting AVEM-DL & Engineering Lessons',
        caption: 'Sharing real project journeys and technical lessons live on stage.',
        src: 'assets/achievements/1.jpeg',
        ratio: '16:10',
        categoryLabel: 'Presentation',
        available: true
      },
      {
        id: 'ach-codeathon',
        title: 'SKP Codeathon',
        meta: 'SKP Group of Institutions',
        caption: 'Recognition during the SKP Codeathon coding marathon.',
        src: 'assets/achievements/11.jpeg',
        ratio: '16:10',
        categoryLabel: 'Codeathon',
        available: true
      }
    ]
  },

  /* ------------------------------------------------------------------------
     04 — AWS LEADERSHIP JOURNEY & 3 CURATED PHOTOS
     ------------------------------------------------------------------------ */
  awsTimeline: [
    {
      period: 'NOV 2025',
      title: 'First AWS Cloud Club Captain — SKPEC',
      text: 'Appointed as the first AWS Cloud Club Captain at SKP Engineering College, starting the campus cloud initiative.'
    },
    {
      period: '2025–2026',
      title: '6 Sponsored Events · Zero Entry Fee',
      text: 'Conducted 6 events (webinars, Cloud Quest, guest lectures, Student Community Day, FusionX 24-hour hackathon) through sponsorships—collecting ₹0 from participants while providing welcome kits, refreshments, food, and participation certificates.'
    },
    {
      period: '2026',
      title: 'AWS Student Community Day – Tiruvannamalai',
      text: 'Coordinated the inaugural event and served as a speaker, bringing students together around practical cloud skills.'
    }
  ],

  awsPhotos: [
    {
      id: 'aws-core-1',
      title: 'AWS Core Team — SKPEC',
      meta: 'Core Team',
      caption: 'Core team of the AWS Cloud Club at SKP Engineering College.',
      src: 'assets/leadership/aws-core-1.jpg',
      ratio: '16:9',
      categoryLabel: 'Core Team',
      available: true
    },
    {
      id: 'aws-core-2',
      title: 'AWS Core Team Session',
      meta: 'Cloud Computing with AWS',
      caption: 'Leading a Cloud Computing with AWS session alongside the core team.',
      src: 'assets/leadership/aws-core-2.jpg',
      ratio: '16:9',
      categoryLabel: 'Core Team',
      available: true
    },
    {
      id: 'aws-stage',
      title: 'Addressing the Audience — AWS Student Community Day',
      meta: 'Tiruvannamalai 2026',
      caption: 'Speaking on stage to a full auditorium during AWS Student Community Day – Tiruvannamalai 2026.',
      src: 'assets/leadership/aws.jpeg',
      ratio: '16:10',
      categoryLabel: 'Stage',
      available: true
    },
    {
      id: 'aws-team',
      title: 'AWS Student Builder Group Team',
      meta: 'SKP Engineering College',
      caption: 'Organizing team on stage at SKP Engineering College.',
      src: 'assets/leadership/aws team.jpeg',
      ratio: '16:10',
      categoryLabel: 'Team',
      available: true
    },
    {
      id: 'aws-community',
      title: 'Inaugural Ceremony — AWS SCD Tiruvannamalai',
      meta: 'Community Leadership',
      caption: 'Inaugural lamp-lighting at AWS Student Community Day – Tiruvannamalai 2026.',
      src: 'assets/leadership/aws1.jpeg',
      ratio: '16:10',
      categoryLabel: 'Ceremony',
      available: true
    },
    {
      id: 'aws-participants-1',
      title: 'AWS Event Participants — Auditorium',
      meta: 'Student Community',
      caption: 'Students participating in the AWS community event.',
      src: 'assets/leadership/aws-participants-1.jpg',
      ratio: '16:10',
      categoryLabel: 'Participants',
      available: true
    },
    {
      id: 'aws-participants-2',
      title: 'AWS Event Participants — Registration & Gathering',
      meta: 'Student Community',
      caption: 'Participants arriving and engaging at the AWS community event.',
      src: 'assets/leadership/aws-participants-2.jpg',
      ratio: '16:10',
      categoryLabel: 'Participants',
      available: true
    }
  ],

  ace26Photo: {
    id: 'ace26-main',
    title: "ACE'26 — Department-Level Inauguration",
    meta: 'President · SKP Engineering College',
    caption: "Serving as President of ACE'26, the department-level inauguration event at SKP Engineering College.",
    src: 'assets/leadership/ace26-president.jpg',
    ratio: '16:10',
    categoryLabel: "ACE'26",
    available: true
  },

  /* ------------------------------------------------------------------------
     06 — BEYOND TECHNOLOGY (Interactive interests explorer — human & honest)
     ------------------------------------------------------------------------ */
  interests: [
    {
      id: 'new-tech',
      label: 'New Technologies',
      title: 'Exploring unfamiliar tools before they feel comfortable.',
      desc: 'I enjoy picking up new frameworks, hardware modules, and workflows simply to understand how they work in practice.'
    },
    {
      id: 'ai-agents',
      label: 'AI & AI Agents',
      title: 'Curious about AI agents and intelligent workflows.',
      desc: 'Interested in how modern AI tools and automation go beyond simple prompts to assist real problem solving.'
    },
    {
      id: 'apps',
      label: 'Practical Apps',
      title: 'Turning rough ideas into usable applications.',
      desc: 'Building things people can open, click, and actually use matters far more to me than keeping projects confined to slides.'
    },
    {
      id: 'cloud',
      label: 'Cloud Computing',
      title: 'Learning dependable cloud foundations.',
      desc: 'Exploring AWS and cloud architecture alongside my community leadership work at SKPEC.'
    },
    {
      id: 'entrepreneurship',
      label: 'Entrepreneurship',
      title: 'Thinking like a builder who cares about real needs.',
      desc: 'Drawn to startup thinking—identifying real friction, shaping practical solutions, and experimenting with product ideas.'
    },
    {
      id: 'research',
      label: 'Research & Innovation',
      title: 'Asking deeper technical questions.',
      desc: 'Open to experimentation, technical exploration, and meaningful research conversations.'
    },
    {
      id: 'leadership',
      label: 'Communication & Leadership',
      title: 'Growing beyond solo coding.',
      desc: 'Working with teams, speaking on stage, and leading a student community constantly push me to communicate more clearly.'
    }
  ],

  /* ------------------------------------------------------------------------
     07 — MY TECHNICAL TOOLKIT (Honest, zero fake percentages)
     ------------------------------------------------------------------------ */
  skills: [
    {
      group: 'Programming',
      note: 'Core languages used across projects & coursework',
      items: ['Python', 'JavaScript', 'Java', 'C', 'C++']
    },
    {
      group: 'Web Development',
      note: 'Building full-stack & responsive web applications',
      items: ['React', 'Node.js', 'FastAPI', 'Flask', 'Django', 'Tailwind CSS', 'Vite']
    },
    {
      group: 'AI & Machine Learning',
      note: 'Familiar with applied ML & AI-assisted workflows',
      items: ['Machine Learning fundamentals', 'OpenCV', 'Face recognition', 'NLP basics', 'Prompt engineering', 'AI-assisted development']
    },
    {
      group: 'Cloud',
      note: 'Familiar with core AWS services',
      items: ['AWS EC2', 'IAM', 'S3']
    },
    {
      group: 'Tools',
      note: 'Daily environment, AI coding tools & design platforms',
      items: ['Git', 'GitHub', 'VS Code', 'Antigravity', 'REA', 'OpenCode', 'Hugging Face', 'Claude', 'Gemini', 'Kiro', 'Figma']
    }
  ],

  /* ------------------------------------------------------------------------
     08 — SELECTIVE PHOTO GALLERY (6 meaningful moments, ZERO certificates)
     ------------------------------------------------------------------------ */
  gallery: [
    {
      id: 'gal-itef',
      title: 'ITEF PDCE International Conference 2025',
      meta: 'Award Recognition · Chennai Trade Centre',
      caption: 'First Prize & ₹1,20,000 cash award at ITEF PDCE International Conference 2025.',
      src: 'assets/achievements/itef-award.jpg',
      ratio: '16:10',
      size: 'wide',
      categoryLabel: 'Award',
      available: true
    },
    {
      id: 'gal-aws-stage',
      title: 'Stage Speaking Moment',
      meta: 'AWS Student Community Day · 2026',
      caption: 'Speaking during the inaugural AWS Student Community Day – Tiruvannamalai 2026.',
      src: 'assets/leadership/aws.jpeg',
      ratio: '16:10',
      size: 'normal',
      categoryLabel: 'Stage',
      available: true
    },
    {
      id: 'gal-aws-team',
      title: 'AWS Community Team',
      meta: 'SKP Engineering College',
      caption: 'Team photograph from building the AWS student community at SKPEC.',
      src: 'assets/leadership/aws team.jpeg',
      ratio: '4:3',
      size: 'normal',
      categoryLabel: 'Team',
      available: true
    },
    {
      id: 'gal-conf',
      title: 'Technical Stage Presentation',
      meta: 'From Failure to Innovation',
      caption: 'Presenting technical work and project lessons on stage.',
      src: 'assets/achievements/1.jpeg',
      ratio: '4:3',
      size: 'normal',
      categoryLabel: 'Conference',
      available: true
    },
    {
      id: 'gal-journey-1',
      title: 'Mock Interview Stage Session',
      meta: 'Communication & Practice',
      caption: 'Stage interaction and interview practice session.',
      src: 'assets/personal/journey-01.jpg',
      ratio: '16:10',
      size: 'normal',
      categoryLabel: 'Event',
      available: true
    },
    {
      id: 'gal-journey-2',
      title: 'Faculty & Peers Moment',
      meta: 'SKP Engineering College',
      caption: 'With mentors and fellow students on campus.',
      src: 'assets/personal/journey-02.jpg',
      ratio: '16:10',
      size: 'normal',
      categoryLabel: 'Campus',
      available: true
    },
    {
      id: 'gal-journey-3',
      title: 'SKPEC Stage Group Moment',
      meta: 'SKP Engineering College',
      caption: 'On stage with teammates and faculty at SKP Engineering College.',
      src: 'assets/personal/journey-03.jpg',
      ratio: '16:10',
      size: 'normal',
      categoryLabel: 'Stage',
      available: true
    },
    {
      id: 'gal-journey-4',
      title: 'Campus Community & Faculty',
      meta: 'SKP Engineering College',
      caption: 'Student community and faculty gathered on campus.',
      src: 'assets/personal/journey-04.jpg',
      ratio: '16:10',
      size: 'normal',
      categoryLabel: 'Community',
      available: true
    },
    {
      id: 'gal-journey-5',
      title: 'National Conference — Arunai Engineering College',
      meta: 'Innovision 25',
      caption: 'Conference recognition on stage at Arunai Engineering College.',
      src: 'assets/personal/journey-05.jpg',
      ratio: '16:10',
      size: 'normal',
      categoryLabel: 'Conference',
      available: true
    }
  ]
};
