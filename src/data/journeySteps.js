export const journeySteps = [
  ['home', 'Home'],
  ['source', 'Source'],
  ['analysis', 'Analysis'],
  ['content', 'Editor'],
  ['customize', 'Publish'],
  ['share', 'Live & Share'],
]

export const allowedViews = [...journeySteps.map(([key]) => key), 'examples', 'history']
