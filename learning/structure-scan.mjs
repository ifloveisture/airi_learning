/**
 * Stage 结构探针（服务 learning 写路径前校对）。
 *
 * - 只读仓源码；只写入 `learning/_data/structure-latest.json`
 * - 骨架 + vite 双源 + 配置与磁盘差集；不是全仓目录树
 * - 可选 `--check-docs`：从 learning 下 Markdown 抽出 apps/packages/... 路径做存在性抽检
 *
 * 用法（仓根或本文件所在目录）：
 *   node learning/structure-scan.mjs
 *   node learning/structure-scan.mjs --check-docs
 */

import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'

import { fileURLToPath } from 'node:url'

const learningDir = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(learningDir, '..')
const outDir = path.join(learningDir, '_data')
const outFile = path.join(outDir, 'structure-latest.json')

const checkDocs = process.argv.includes('--check-docs')

const STAGE_APPS = [
  {
    id: 'stage-web',
    appRoot: 'apps/stage-web',
    srcRoot: 'apps/stage-web/src',
    pagesRel: 'pages',
    layoutsRel: 'layouts',
    viteConfig: 'apps/stage-web/vite.config.ts',
  },
  {
    id: 'stage-pocket',
    appRoot: 'apps/stage-pocket',
    srcRoot: 'apps/stage-pocket/src',
    pagesRel: 'pages',
    layoutsRel: 'layouts',
    viteConfig: 'apps/stage-pocket/vite.config.ts',
  },
  {
    id: 'stage-tamagotchi',
    appRoot: 'apps/stage-tamagotchi',
    srcRoot: 'apps/stage-tamagotchi/src/renderer',
    pagesRel: 'pages',
    layoutsRel: 'layouts',
    viteConfig: 'apps/stage-tamagotchi/electron.vite.config.ts',
  },
]

const STAGE_PACKAGES = [
  { id: 'stage-pages', root: 'packages/stage-pages', pagesRel: 'src/pages', layoutsRel: null },
  { id: 'stage-layouts', root: 'packages/stage-layouts', pagesRel: null, layoutsRel: 'src/layouts' },
  { id: 'stage-ui', root: 'packages/stage-ui', pagesRel: null, layoutsRel: null },
  { id: 'stage-shared', root: 'packages/stage-shared', pagesRel: null, layoutsRel: null },
]

function toPosix(p) {
  return p.replace(/\\/g, '/')
}

function abs(...parts) {
  return path.join(repoRoot, ...parts)
}

function exists(relPosix) {
  return fs.existsSync(abs(...relPosix.split('/')))
}

function isDir(relPosix) {
  const p = abs(...relPosix.split('/'))
  try {
    return fs.statSync(p).isDirectory()
  }
  catch {
    return false
  }
}

function listTopEntries(relPosix, { max = 24 } = {}) {
  const p = abs(...relPosix.split('/'))
  if (!fs.existsSync(p) || !fs.statSync(p).isDirectory())
    return []
  const names = fs.readdirSync(p, { withFileTypes: true })
    .map((e) => {
      if (e.name === 'components')
        return null
      return e.isDirectory() ? `${e.name}/` : e.name
    })
    .filter(Boolean)
    .sort()
  return names.slice(0, max)
}

/**
 * Parse resolve(...'a', 'b') / join chains from vite config text into posix repo-relative guesses.
 * Handles: resolve(import.meta.dirname, 'src', 'pages')
 *          resolve(import.meta.dirname, '..', '..', 'packages', 'stage-pages', 'src', 'pages')
 *          resolve(import.meta.dirname, 'src', 'renderer', 'layouts')
 */
function extractResolveChains(text) {
  const chains = []
  const re = /resolve\(\s*import\.meta\.dirname\s*((?:,\s*['"][^'"]+['"]\s*)+)\)/g
  let m
  while ((m = re.exec(text)) !== null) {
    const parts = [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map(x => x[1])
    chains.push(parts)
  }
  return chains
}

function resolveFromAppConfig(appRootPosix, parts) {
  // import.meta.dirname ≈ config file directory = appRoot for vite at apps/x, or apps/x for electron.vite at apps/x
  let cur = abs(...appRootPosix.split('/'))
  for (const part of parts) {
    cur = path.resolve(cur, part)
  }
  return toPosix(path.relative(repoRoot, cur))
}

function parseViteFolders(app) {
  const configRel = app.viteConfig
  if (!exists(configRel)) {
    return {
      configRel,
      configExists: false,
      routesFolder: [],
      layoutsDirs: [],
      routesFolderMissingOnDisk: [],
      layoutsDirsMissingOnDisk: [],
    }
  }

  const text = fs.readFileSync(abs(...configRel.split('/')), 'utf8')

  function blockPaths(blockName) {
    const blockRe = new RegExp(`${blockName}\\s*:\\s*\\[([\\s\\S]*?)\\]`, 'm')
    const bm = text.match(blockRe)
    if (!bm)
      return []
    const block = bm[1]
    const paths = []
    // object form: src: resolve(...)
    for (const sm of block.matchAll(/src\s*:\s*(resolve\(\s*import\.meta\.dirname\s*(?:,\s*['"][^'"]+['"]\s*)+\))/g)) {
      const parts = [...sm[1].matchAll(/['"]([^'"]+)['"]/g)].map(x => x[1])
      paths.push(resolveFromAppConfig(app.appRoot, parts))
    }
    // bare resolve(...) not already captured as src:
    for (const parts of extractResolveChains(block)) {
      const rel = resolveFromAppConfig(app.appRoot, parts)
      if (!paths.includes(rel))
        paths.push(rel)
    }
    return paths
  }

  const routesFolder = blockPaths('routesFolder')
  const layoutsDirs = blockPaths('layoutsDirs')

  return {
    configRel,
    configExists: true,
    routesFolder,
    layoutsDirs,
    routesFolderMissingOnDisk: routesFolder.filter(p => !isDir(p)),
    layoutsDirsMissingOnDisk: layoutsDirs.filter(p => !isDir(p)),
  }
}

function probeApp(app) {
  const pagesPath = toPosix(path.posix.join(app.srcRoot.replace(/\\/g, '/'), app.pagesRel))
  const layoutsPath = toPosix(path.posix.join(app.srcRoot.replace(/\\/g, '/'), app.layoutsRel))
  const vite = parseViteFolders(app)

  return {
    id: app.id,
    appRoot: app.appRoot,
    appRootExists: isDir(app.appRoot),
    srcRoot: app.srcRoot,
    srcPages: {
      path: pagesPath,
      exists: isDir(pagesPath),
      sample: listTopEntries(pagesPath),
    },
    srcLayouts: {
      path: layoutsPath,
      exists: isDir(layoutsPath),
      sample: listTopEntries(layoutsPath),
    },
    vite,
  }
}

function probePackage(pkg) {
  const hasPackageJson = exists(`${pkg.root}/package.json`)
  const out = {
    id: pkg.id,
    root: pkg.root,
    rootExists: isDir(pkg.root),
    hasPackageJson,
  }
  if (pkg.pagesRel) {
    const p = `${pkg.root}/${pkg.pagesRel}`
    out.srcPages = { path: p, exists: isDir(p), sample: listTopEntries(p, { max: 16 }) }
  }
  if (pkg.layoutsRel) {
    const p = `${pkg.root}/${pkg.layoutsRel}`
    out.srcLayouts = { path: p, exists: isDir(p), sample: listTopEntries(p, { max: 16 }) }
  }
  return out
}

function collectDocPathCitations() {
  const hits = []
  const pathRe = /`(?:apps|packages|services|plugins|integrations|engines|server)\/[^`\s]+`/g

  function walk(dir) {
    let ents
    try {
      ents = fs.readdirSync(dir, { withFileTypes: true })
    }
    catch {
      return
    }
    for (const e of ents) {
      if (e.name === 'node_modules' || e.name === '_data')
        continue
      const full = path.join(dir, e.name)
      if (e.isDirectory()) {
        walk(full)
        continue
      }
      if (!e.name.endsWith('.md'))
        continue
      let text
      try {
        text = fs.readFileSync(full, 'utf8')
      }
      catch {
        continue
      }
      const relDoc = toPosix(path.relative(repoRoot, full))
      let m
      pathRe.lastIndex = 0
      while ((m = pathRe.exec(text)) !== null) {
        const cited = m[0].slice(1, -1).replace(/\\/g, '/')
        // trim trailing punctuation leftovers already outside backticks
        const clean = cited.replace(/\/+$/, '')
        hits.push({ doc: relDoc, path: clean })
      }
    }
  }

  walk(learningDir)
  return hits
}

function checkDocsAgainstDisk(citations) {
  const missing = []
  const seen = new Set()
  for (const { doc, path: cited } of citations) {
    const key = `${doc}::${cited}`
    if (seen.has(key))
      continue
    seen.add(key)
    // skip globs / placeholders
    if (cited.includes('*') || cited.includes('...') || cited.includes('<') || cited.includes('{'))
      continue
    const diskPath = abs(...cited.split('/'))
    if (!fs.existsSync(diskPath)) {
      missing.push({ doc, path: cited })
    }
  }
  return missing
}

function main() {
  const apps = STAGE_APPS.map(probeApp)
  const packages = STAGE_PACKAGES.map(probePackage)

  const configVsDisk = []
  for (const a of apps) {
    for (const p of a.vite.layoutsDirsMissingOnDisk || []) {
      configVsDisk.push({ app: a.id, kind: 'layoutsDirs', path: p, note: 'listed in vite config but missing on disk' })
    }
    for (const p of a.vite.routesFolderMissingOnDisk || []) {
      configVsDisk.push({ app: a.id, kind: 'routesFolder', path: p, note: 'listed in vite config but missing on disk' })
    }
  }

  const payload = {
    meta: {
      scannedAt: new Date().toISOString(),
      repoRoot: '.',
      purpose: 'learning path existence + vite dual-source vs disk; not a full tree dump',
      usage: [
        'node learning/structure-scan.mjs',
        'node learning/structure-scan.mjs --check-docs',
      ],
    },
    apps: Object.fromEntries(apps.map(a => [a.id, a])),
    packages: Object.fromEntries(packages.map(p => [p.id, p])),
    configVsDisk,
  }

  if (checkDocs) {
    const citations = collectDocPathCitations()
    const missing = checkDocsAgainstDisk(citations)
    payload.docPathCheck = {
      citationCount: citations.length,
      missingOnDiskCount: missing.length,
      missingOnDisk: missing.slice(0, 200),
    }
  }

  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(outFile, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')

  console.info(JSON.stringify({
    ok: true,
    outFile: toPosix(path.relative(repoRoot, outFile)),
    scannedAt: payload.meta.scannedAt,
    configVsDisk,
    apps: apps.map(a => ({
      id: a.id,
      pages: a.srcPages.exists,
      layouts: a.srcLayouts.exists,
      layoutsDirsMissing: a.vite.layoutsDirsMissingOnDisk,
    })),
    docPathCheck: payload.docPathCheck
      ? {
          citationCount: payload.docPathCheck.citationCount,
          missingOnDiskCount: payload.docPathCheck.missingOnDiskCount,
          missingSample: payload.docPathCheck.missingOnDisk.slice(0, 15),
        }
      : undefined,
  }, null, 2))
}

main()
