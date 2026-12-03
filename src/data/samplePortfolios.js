// Fictional, editable examples. Published user records remain separate.
import { clone, slugify } from '../lib/portfolio/text.js'

export const sample = {
  name: 'Sara Ahmed',
  title: 'Creative developer & problem solver',
  email: 'sara@example.com',
  slug: 'sara-ahmed',
  about:
    'I turn complex ideas into thoughtful digital experiences. A creative developer with a love for clean code, accessible interfaces, and the little details that make a product feel right.',
  skills: 'React, JavaScript, UI design, Python, Problem solving',
  experience:
    'Frontend Developer · Bright Studio · 2023–present\nBuilding accessible web experiences with a collaborative team of designers and developers.',
  education: 'B.Sc. Computer Science',
  university: 'Cairo University · 2022–2026',
  template: 'Modern',
  color: 'violet',
  sections: { about: true, skills: true, projects: true, experience: true, education: true },
  projects: [
    {
      name: 'Weatherly',
      description:
        'A thoughtfully designed weather app with live forecasts, city search, and a little everyday sunshine.',
      technology: 'React · OpenWeather API',
      demo: 'https://example.com',
      featured: true,
      visual: true,
      score: 98,
    },
    {
      name: 'Focus — task manager',
      description:
        'A simple task manager that helps busy people find a little structure and a lot more focus.',
      technology: 'Python · FastAPI',
      demo: '',
      featured: true,
      visual: true,
      score: 92,
    },
    {
      name: 'Personal brand toolkit',
      description: '',
      technology: 'Figma · Brand strategy',
      demo: '',
      featured: false,
      visual: false,
      score: 78,
    },
  ],
}
export const personas = ['Developer', 'Designer', 'Writer', 'Marketer']
const profiles = {
  Developer: {
    name: 'Sara Ahmed',
    title: 'Frontend developer & thoughtful problem solver',
    about:
      'I build digital experiences that make complex things feel simple. With a background in computer science and a soft spot for thoughtful interfaces, I bring design and code together to help good ideas become useful products.',
    skills: 'React, JavaScript, TypeScript, Accessible UI, CSS, Node.js',
    experience:
      'Frontend Developer · Bright Studio · 2023–present\nPartnering with designers to build accessible, responsive products. Introduced a shared component library and improved the team’s delivery workflow.',
    education: 'B.Sc. Computer Science',
    university: 'Cairo University · 2020–2024',
    projects: [
      [
        'Weatherly — a brighter forecast',
        'A friendly weather experience with city search, real-time forecasts, and accessible data visualization. I owned the frontend from first wireframe to final interaction.',
        'React · OpenWeather API',
        'https://openweathermap.org/',
      ],
      [
        'Focus — make space for deep work',
        'A distraction-free task manager built around a simple idea: fewer tabs, more focus. Includes project boards, keyboard shortcuts, and responsive layouts.',
        'React · Node.js',
        'https://github.com/topics/task-manager',
      ],
      ['A little component library', '', 'TypeScript · Storybook', ''],
    ],
  },
  Designer: {
    name: 'Maya Hassan',
    title: 'UI/UX designer making everyday things better',
    about:
      'I’m a product designer who starts with people, not pixels. I turn research, a healthy dose of curiosity, and plenty of sticky notes into clear, inclusive digital experiences that feel natural from the very first click.',
    skills: 'Figma, User research, Prototyping, Design systems, Visual design, Accessibility',
    experience:
      'Product Designer · Form & Function · 2022–present\nLeading discovery workshops, mapping customer journeys, and designing accessible experiences for early-stage products.\n\nDesign Intern · Studio North · 2021–2022\nSupported research synthesis and mobile interface design.',
    education: 'B.A. Visual Communication',
    university: 'American University in Cairo · 2018–2022',
    projects: [
      [
        'Bloom — a kinder banking app',
        'A mobile banking concept designed around clarity and confidence. Research with first-time account holders informed a simpler onboarding flow and more approachable language.',
        'Research · Figma · Prototyping',
        'https://www.behance.net/search/projects/banking%20ux',
      ],
      [
        'Common Ground design system',
        'A flexible foundation of accessible components, tokens, and guidelines, helping a growing product team design with a shared language.',
        'Design systems · Accessibility',
        'https://www.figma.com/community',
      ],
      ['A more welcoming checkout', '', 'Journey mapping · Interaction design', ''],
    ],
  },
  Writer: {
    name: 'Leila Morgan',
    title: 'Content writer finding the human in every story',
    about:
      'I help thoughtful brands find their voice and say something worth reading. From a first-line hook to a long-form story, I turn complicated subjects into clear, warm writing that respects the reader’s time.',
    skills: 'Copywriting, Editorial strategy, SEO, Brand voice, Interviews, UX writing',
    experience:
      'Content Writer · The Good Edit · 2022–present\nWriting editorial features, customer stories, and website copy for independent brands.\n\nFreelance Writer · 2020–2022\nDeveloped brand voice guides and interview-led stories for creative businesses.',
    education: 'B.A. English Literature',
    university: 'University of Manchester · 2017–2020',
    projects: [
      [
        'The everyday changemakers',
        'An interview-led editorial series about people making small, meaningful changes in their communities. I researched, interviewed, wrote, and edited each story.',
        'Interviews · Editorial · Storytelling',
        'https://medium.com/tag/storytelling',
      ],
      [
        'A voice for The Slow Studio',
        'A complete tone-of-voice guide and website copy for a sustainable design studio. Clear principles, practical examples, and a warmer way to introduce their work.',
        'Brand voice · Website copy',
        'https://www.nngroup.com/articles/tone-of-voice-dimensions/',
      ],
      ['Small words. Better journeys.', '', 'UX writing · Content design', ''],
    ],
  },
  Marketer: {
    name: 'Adam Saleh',
    title: 'Digital marketer connecting good brands with good people',
    about:
      'I bring strategy, storytelling, and a little spreadsheet magic together. I help purpose-led brands understand their audience, test better ideas, and build campaigns with a clear reason behind every decision.',
    skills: 'Content strategy, SEO, Email marketing, Analytics, Campaign planning, A/B testing',
    experience:
      'Growth Marketer · Gather & Grow · 2022–present\nPlanning integrated campaigns, building email journeys, and turning audience insights into practical experiments.\n\nMarketing Associate · Local Collective · 2020–2022\nManaged social content and weekly performance reporting.',
    education: 'B.Sc. Business & Marketing',
    university: 'Ain Shams University · 2016–2020',
    projects: [
      [
        'Good mornings, better emails',
        'A lifecycle email concept for a growing coffee brand, from first hello to a thoughtful re-engagement sequence. Built around audience segments and measurable test hypotheses.',
        'Email strategy · Segmentation',
        'https://reallygoodemails.com/',
      ],
      [
        'A launch with a little more purpose',
        'An integrated launch strategy bringing creator partnerships, search content, and community stories into one coherent campaign.',
        'Campaign planning · Analytics',
        'https://www.thinkwithgoogle.com/',
      ],
      ['Search with a human side', '', 'SEO · Content research', ''],
    ],
  },
}

export function personaProfile(persona = 'Developer') {
  const profile = profiles[persona] || profiles.Developer
  return {
    ...clone(sample),
    ...clone(profile),
    slug: slugify(profile.name),
    email: `${slugify(profile.name)}@example.com`,
    persona,
    canvas: 'cream',
    projects: profile.projects.map(([name, description, technology, demo], index) => ({
      name,
      description,
      technology,
      demo,
      featured: index < 2,
      visual: index < 2,
      score: [98, 91, 76][index],
      stars: [128, 74, 23][index],
      commits: [86, 52, 19][index],
    })),
  }
}

export function exampleProfile(persona = 'Developer') {
  const profile = personaProfile(persona)
  profile.projects = profile.projects.map((project) => ({
    ...project,
    featured: true,
    visual: true,
    description:
      project.description ||
      `A practical exploration of ${project.technology.toLowerCase()}, taking a real-world challenge from early research to a thoughtfully finished experience. The work brings together a clear idea, careful execution, and a focus on the people it serves.`,
    demo: project.demo || 'https://www.behance.net/search/projects/creative%20portfolio',
  }))
  return profile
}

export const samplePortfolios = personas.map((persona) => exampleProfile(persona))
