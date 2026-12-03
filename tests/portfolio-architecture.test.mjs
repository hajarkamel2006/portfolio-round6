import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import { samplePortfolios } from '../src/data/samplePortfolios.js'
import { accentColorPalettes, workspaceThemes } from '../src/data/themesAndBackgrounds.js'

const requiredComponents = {
  layout: ['Navbar', 'JourneyStepper', 'BackgroundSwitcher'],
  home: [
    'HeroSection',
    'InteractivePersonaPreview',
    'HowItWorksSection',
    'WhyPortfolioGenieSection',
  ],
  source: ['SourceSelectionView', 'ResumeUploadCard', 'GithubConnectCard', 'PrivacyGuaranteeBox'],
  analysis: ['AnalysisLoadingScreen', 'AnalysisResultsView', 'VisibilityTipsPanel'],
  editor: ['ContentEditorView', 'AiRewriteToolbar', 'SectionVisibilityToggles'],
  publish: ['CustomizePublishView', 'PostPublishSuccessView'],
  portfolio: ['LivePortfolioRenderer', 'ExamplesGalleryModal', 'HistoryDrawerOrView'],
}

test('the requested feature architecture contains real, named component implementations', () => {
  for (const [folder, names] of Object.entries(requiredComponents)) {
    for (const name of names) {
      const file = `src/components/${folder}/${name}.jsx`
      assert.ok(fs.existsSync(file), `${file} must exist`)
      const source = fs.readFileSync(file, 'utf8')
      assert.ok(
        source.includes(`export default function ${name}`),
        `${file} must expose its descriptive component name`,
      )
      assert.ok(!source.includes('export { default }'), `${file} must not be a rename-only shim`)
    }
  }
  assert.ok(
    fs.readFileSync('src/App.jsx', 'utf8').split('\n').length < 130,
    'App remains a small coordinator',
  )
})

test('preset data is centralized and contains complete personas, backgrounds, and accents', () => {
  assert.equal(samplePortfolios.length, 4)
  assert.deepEqual(
    samplePortfolios.map((portfolio) => portfolio.persona),
    ['Developer', 'Designer', 'Writer', 'Marketer'],
  )
  assert.ok(
    samplePortfolios.every(
      (portfolio) =>
        portfolio.projects.length >= 3 &&
        portfolio.projects.every((project) => project.description && project.demo),
    ),
  )
  assert.equal(workspaceThemes.length, 5)
  assert.ok(workspaceThemes.some((theme) => theme.name === 'Crisp Minimal White'))
  assert.equal(accentColorPalettes.length, 4)
  assert.ok(accentColorPalettes.every((palette) => /^#[0-9a-f]{6}$/i.test(palette.hex)))
})

function sourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name)
    return entry.isDirectory() ? sourceFiles(file) : /\.(jsx?|tsx)$/.test(file) ? [file] : []
  })
}

test('every application JSX module parses and all local imports resolve after the moves', () => {
  for (const file of sourceFiles('src').filter((file) => !file.includes('(payload)'))) {
    const source = fs.readFileSync(file, 'utf8')
    const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    assert.equal(ast.parseDiagnostics.length, 0, `Invalid JSX in ${file}`)
    function visit(node) {
      if (
        (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
        node.moduleSpecifier &&
        ts.isStringLiteral(node.moduleSpecifier)
      ) {
        const specifier = node.moduleSpecifier.text
        const target = specifier.startsWith('@/')
          ? `src/${specifier.slice(2)}`
          : specifier.startsWith('.')
            ? path.join(path.dirname(file), specifier)
            : null
        if (target)
          assert.ok(
            ['', '.jsx', '.js', '.tsx', '.ts', '/index.js', '/index.jsx'].some((extension) =>
              fs.existsSync(target + extension),
            ),
            `Missing import ${specifier} in ${file}`,
          )
      }
      ts.forEachChild(node, visit)
    }
    visit(ast)
  }
})

test('navigation and feature components contain no placeholder hash links or login CTA', () => {
  const navbar = fs.readFileSync('src/components/layout/Navbar.jsx', 'utf8')
  assert.ok(!/Log in|onLogin/.test(navbar))
  for (const folder of Object.keys(requiredComponents)) {
    for (const file of sourceFiles(`src/components/${folder}`))
      assert.ok(
        !/href\s*=\s*["']#["']/.test(fs.readFileSync(file, 'utf8')),
        `Dead placeholder in ${file}`,
      )
  }
})
