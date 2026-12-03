// Local rewrite suggestions; no external AI service or private data sharing.
export { sample } from '../../data/samplePortfolios.js'

export const tones = ['Concise & Punchy', 'Impact & Metrics', 'Friendly & Story-driven']
export function mockRewrite(data, tone, project) {
  if (project) {
    const versions = {
      'Concise & Punchy': `${project.name}. One clear idea, thoughtfully executed. Built with ${project.technology || 'care and curiosity'} to make the everyday feel effortless.`,
      'Impact & Metrics': `${project.name} turns a practical challenge into a focused experience using ${project.technology || 'a thoughtful process'}. My contribution spans planning, execution, and iteration. Key outcome: [add a verified result or metric].`,
      'Friendly & Story-driven': `It started with a simple question: could this feel a little easier? That curiosity became ${project.name}. I brought ${project.technology || 'creative thinking'} together, listened to feedback, and kept refining the details until the experience felt clear, useful, and a little more human.`,
    }
    return versions[tone] || versions[tones[0]]
  }
  const skill = data.skills.split(',').slice(0, 3).join(', ')
  const starts = {
    'Concise & Punchy': `I’m ${data.name}. ${data.title}. I turn good ideas into useful experiences with ${skill}. Clear thinking. Thoughtful details. Work that speaks for itself.`,
    'Impact & Metrics': `I’m ${data.name}, a ${data.title.toLowerCase()} combining ${skill} with a focus on outcomes. I connect creative decisions to clear goals, test what works, and refine the details. A result I’m proud of: [add a verified outcome or metric].`,
    'Friendly & Story-driven': `Hi, I’m ${data.name}! I’ve always been curious about what makes an experience feel right. That curiosity led me to become a ${data.title.toLowerCase()}. These days, I bring ${skill} together to turn “what if?” into something people genuinely enjoy.`,
  }
  return starts[tone] || starts[tones[0]]
}
