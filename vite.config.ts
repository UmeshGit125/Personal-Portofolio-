import { defineConfig, loadEnv, runnerImport, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { existsSync, readdirSync } from 'node:fs'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import type { ReadableStream as NodeReadableStream } from 'node:stream/web'

// Serves /api/chat during `npm run dev`, using the same handler as the Vercel function
function chatApi(env: Record<string, string>): Plugin {
  return {
    name: 'chat-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        // Without this try/catch, a connection dropped by the visitor or the AI
        // provider is an unhandled error, which shuts down the whole dev server
        try {
          const { handleChat } = await server.ssrLoadModule('/server/chat.ts')
          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)
          const request = new Request('http://localhost/api/chat', {
            method: req.method,
            headers: { 'Content-Type': 'application/json' },
            body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
          })
          const response: Response = await handleChat(request, env, req.socket.remoteAddress)
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          if (response.body) await pipeline(Readable.fromWeb(response.body as NodeReadableStream), res)
          else res.end()
        } catch (err) {
          console.error('[chat] request failed:', (err as Error).message)
          if (res.headersSent) return void res.destroy()
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Something went wrong. Please try again.' }))
        }
      })
    },
  }
}

// Fills %SEO_TITLE%, %SEO_DESCRIPTION% and %SEO_IMAGE_ALT% in index.html from src/data/site.ts
function seoTags(): Plugin {
  const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  return {
    name: 'seo-tags',
    async transformIndexHtml(html) {
      const { module } = await runnerImport<typeof import('./src/data/site')>('./src/data/site.ts')
      const { title, description, imageAlt } = module.seo
      return html
        .replaceAll('%SEO_TITLE%', escape(title))
        .replaceAll('%SEO_DESCRIPTION%', escape(description))
        .replaceAll('%SEO_IMAGE_ALT%', escape(imageAlt))
    },
  }
}

// Lets a photo or render you add to /public replace the built-in artwork
// (see the list at the top of src/data/site.ts)
function publicImages(): Plugin {
  const id = '\0virtual:public-images'
  const formats = ['avif', 'webp', 'png', 'jpg', 'jpeg'] // best first, if there are several
  const hasFormat = (file: string, ext: string) => file.toLowerCase().endsWith('.' + ext)
  const isImage = (file: string) => formats.some((ext) => hasFormat(file, ext))

  // { 'umesh': '/umesh.png', 'projects/souli': '/projects/souli.webp', … }
  const find = () => {
    const files = existsSync('public') ? readdirSync('public', { recursive: true }).map((f) => String(f).replaceAll('\\', '/')) : []
    const images: Record<string, string> = {}
    for (const ext of formats) {
      for (const file of files) if (hasFormat(file, ext)) images[file.slice(0, -ext.length - 1)] ??= '/' + file
    }
    return images
  }

  return {
    name: 'public-images',
    resolveId: (source) => (source === 'virtual:public-images' ? id : undefined),
    load: (moduleId) => (moduleId === id ? `export default ${JSON.stringify(find())}` : undefined),
    // Start fetching the two pictures at the top of the page before the script has run
    transformIndexHtml: {
      order: 'pre',
      handler() {
        const images = find()
        return ['hero-swirl', 'umesh'].map((name) => ({
          tag: 'link',
          attrs: { rel: 'preload', as: 'image', fetchpriority: 'high', ...(images[name] ? { href: images[name] } : { href: `/src/assets/art/${name}.avif`, type: 'image/avif' }) },
        }))
      },
    },
    configureServer(server) {
      const refresh = (file: string) => {
        if (!isImage(file) || !file.startsWith(server.config.publicDir)) return
        const mod = server.moduleGraph.getModuleById(id)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh).on('unlink', refresh)
    },
  }
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), chatApi(loadEnv(mode, process.cwd(), '')), seoTags(), publicImages()],
}))
