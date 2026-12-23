const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
const Profile = require('./models/Profile');
const Project = require('./models/Project');

const FORCE = process.argv.includes('--force');

const profile = {
  key: 'main',
  name: 'Sanjay Kushwaha',
  role: 'Data Science Enthusiast',
  typed: ['Data Analyst', 'Python Developer', 'Excel & Power BI Builder', 'Full-Stack Developer', 'AI / ML Learner'],
  headline: 'Turning raw data into clear decisions, one dataset at a time.',
  subHeadline: 'BCA graduate learning Data Science, AI & Machine Learning. I clean data, build dashboards in Excel, Python, Power BI and Tableau, and ship full-stack web apps.',
  about: 'BCA graduate and current student at Red & White Institute, based in Surat, Gujarat.\nI am learning Data Science, AI & Machine Learning, with a background in full-stack web development. I like projects where messy data turns into charts and decisions people can actually use.',
  photo: '/uploads/sanjay-photo.jpg',
  resume: '',
  availability: 'Open to collaboration',
  email: 'kushwahasanjay1026@gmail.com',
  phone: '', whatsapp: '',
  location: 'Surat, Gujarat, India',
  education: 'BCA Graduate · Red & White Institute',
  githubUsername: 'codewithsanju-ai',
  github: 'https://github.com/codewithsanju-ai',
  linkedin: 'https://www.linkedin.com/in/kushwaha-sanjay/',
  instagram: '',
  stats: [
    { label: 'GitHub projects', value: 3, suffix: '+' },
    { label: 'Tools & languages', value: 20, suffix: '+' },
    { label: 'Domains I work in', value: 5, suffix: '' },
    { label: 'Always learning', value: 100, suffix: '%' },
  ],
  // Levels sirf andaza hain. Admin > Profile me apne hisaab se badal lo.
  skills: [
    { name: 'Python', level: 80, group: 'Data & Analysis' },
    { name: 'Pandas', level: 78, group: 'Data & Analysis' },
    { name: 'NumPy', level: 72, group: 'Data & Analysis' },
    { name: 'Excel', level: 82, group: 'Data & Analysis' },
    { name: 'Matplotlib / Seaborn', level: 74, group: 'Visualization' },
    { name: 'Power BI', level: 70, group: 'Visualization' },
    { name: 'Tableau', level: 65, group: 'Visualization' },
    { name: 'SQL', level: 75, group: 'Databases' },
    { name: 'MongoDB', level: 72, group: 'Databases' },
    { name: 'PostgreSQL', level: 65, group: 'Databases' },
    { name: 'React', level: 75, group: 'Web Development' },
    { name: 'Node.js / Express', level: 72, group: 'Web Development' },
    { name: 'JavaScript', level: 76, group: 'Web Development' },
    { name: 'HTML / CSS', level: 85, group: 'Web Development' },
    { name: 'C / C++', level: 65, group: 'Programming' },
    { name: 'PHP', level: 60, group: 'Web Development' },
  ],
  timeline: [
    { tag: 'Foundation', title: 'BCA & programming basics', text: 'Learned C, C++, SQL and core computer science, then graduated with a BCA.' },
    { tag: 'Build', title: 'Full-stack web development', text: 'Built web apps with HTML, CSS, JavaScript, React, Node.js, Express, PHP and MongoDB.' },
    { tag: 'Analyse', title: 'Data analysis & visualization', text: 'Moved into Pandas, NumPy, Matplotlib, Seaborn, Excel, Power BI and Tableau, and shipped projects on GitHub.' },
    { tag: 'Now', title: 'AI / ML & Data Science', text: 'Studying at Red & White Institute and learning machine learning to turn analysis into predictions.' },
  ],
};

const projects = [
  {
    title: 'World Happiness Analysis', category: 'Python', featured: true, order: 1,
    summary: 'Happiness scores explored against economic, social, health and freedom indicators across countries.',
    description: 'Exploratory data analysis of the World Happiness data. Looks at how GDP, social support, health, freedom and other indicators relate to happiness scores across countries, with charts that make the patterns easy to read.',
    tags: ['Python', 'Pandas', 'Seaborn'], metric: 'EDA', metricLabel: 'country-level insights',
    githubUrl: 'https://github.com/codewithsanju-ai/world_happiness_analysis',
  },
  {
    title: 'Pandas Visualizer', category: 'Python', featured: true, order: 2,
    summary: 'Menu-driven sales data analysis: cleaning, statistics, pivot tables and charts.',
    description: 'A menu-driven Python app that walks through sales data analysis: data cleaning, summary statistics, pivot tables and chart generation with Matplotlib.',
    tags: ['Python', 'Pandas', 'Matplotlib'], metric: 'CLI', metricLabel: 'sales analysis tool',
    githubUrl: 'https://github.com/codewithsanju-ai/pandas-visualizer',
  },
  {
    title: 'NumPy Analyzer', category: 'Python', featured: false, order: 3,
    summary: 'Interactive command-line app for practicing NumPy array operations.',
    description: 'An interactive command-line application for practicing NumPy array operations, built while learning the foundations of numerical computing in Python.',
    tags: ['Python', 'NumPy'], metric: 'CLI', metricLabel: 'array practice app',
    githubUrl: 'https://github.com/codewithsanju-ai/Analyzer-project-numpy',
  },
];

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio');
    const email = (process.env.ADMIN_EMAIL || 'admin@portfolio.com').toLowerCase();
    const password = process.env.ADMIN_PASSWORD || 'Admin@12345';
    if (!(await Admin.findOne({ email }))) {
      await Admin.create({ name: 'Admin', email, password: await bcrypt.hash(password, 10) });
      console.log('Admin ban gaya:', email);
    } else console.log('Admin pehle se hai:', email);

    if (FORCE) { await Profile.deleteMany({}); await Project.deleteMany({}); }
    if (!(await Profile.findOne({ key: 'main' }))) { await Profile.create(profile); console.log('Profile bhar diya'); }
    else console.log('Profile pehle se hai (badalne ke liye: npm run seed:force)');
    if ((await Project.countDocuments()) === 0) {
      for (const p of projects) await Project.create({ ...p, slug: slugify(p.title) });
      console.log('Sample projects bhar diye');
    } else console.log('Projects pehle se hain');
    console.log('Database:', mongoose.connection.name);
  } catch (e) { console.error('Seed fail:', e.message); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
