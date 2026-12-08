// ─────────────────────────────────────────────────────────────
// ALL site content lives in this file.
// To update your portfolio, edit the values below — no need to
// touch any component code. Search for "TODO" to find placeholders.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Dhanashree Phalak',
  initials: 'DP',
  title: 'Frontend & Full Stack Developer',
  tagline:
    'I build fast, accessible, and thoughtfully designed web apps — from pixel-perfect UIs to the APIs behind them.',
  bio: [
    'I’m a web developer with 7 years of experience turning ideas into reliable, user-friendly products. I specialize in React and Angular on the frontend and enjoy working across the full stack to ship features end to end.',
    'I care about clean, maintainable code, performance, and accessibility, and I love collaborating with designers and product teams to build interfaces people actually enjoy using.',
  ],
  location: 'Piscataway, NJ',
  // Put your photo at public/profile.jpg — a fallback shows if it's missing.
  photo: '/profile.jpg',
  // Put your résumé at public/resume.pdf
  resume: '/resume.pdf',
}

export const links = {
  email: 'dvphalak@gmail.com',
  github: 'https://github.com/Dvp24',
  linkedin: 'https://www.linkedin.com/in/dphalak',
}

// Skills are grouped into categories. Add, remove or rename freely.
// TODO: review this list — remove anything you wouldn't want to be asked about in an interview.
export const skills = [
  {
    category: 'Frontend',
    items: [
      'React',
      'Angular',
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Sass / SCSS',
      'Redux',
      'Responsive Design',
      'Web Accessibility (WCAG)',
    ],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'SQL'],
  },
  {
    category: 'Tools & Practices',
    items: ['Git', 'GitHub', 'Vite', 'Webpack', 'Jest', 'Figma', 'Agile / Scrum'],
  },
  {
    category: 'AI-Assisted Development',
    items: ['Claude Code'],
  },
]

// Projects shown as cards.
// Screenshot: save it as public/projects/<image>.png (a fallback shows if it's missing).
// Leave `live` as an empty string to hide the "Live Demo" button.
export const projects = [
  {
    title: 'TODO: Project One',
    description: 'TODO: add description — what it does, the problem it solves, and your role.',
    tech: ['React', 'CSS'],
    image: '/projects/project-one.png',
    github: 'https://github.com/Dvp24', // TODO: link to the repo
    live: '', // TODO: add live demo URL (optional)
  },
  {
    title: 'TODO: Project Two',
    description: 'TODO: add description — what it does, the problem it solves, and your role.',
    tech: ['Angular', 'TypeScript'],
    image: '/projects/project-two.png',
    github: 'https://github.com/Dvp24', // TODO: link to the repo
    live: '', // TODO: add live demo URL (optional)
  },
  {
    title: 'TODO: Project Three',
    description: 'TODO: add description — what it does, the problem it solves, and your role.',
    tech: ['Node.js', 'Express', 'React'],
    image: '/projects/project-three.png',
    github: 'https://github.com/Dvp24', // TODO: link to the repo
    live: '', // TODO: add live demo URL (optional)
  },
]

export const contact = {
  heading: 'Let’s work together',
  message:
    'I’m currently open to Frontend, JavaScript, and Full Stack Developer roles. Whether you have a position in mind or just want to connect, my inbox is always open.',
}
