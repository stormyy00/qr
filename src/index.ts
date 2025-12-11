import { Hono } from 'hono'
import { KV } from './kv'
import { CONFIG_LINKS } from './config'

const app = new Hono<{ Bindings: CloudflareBindings }>()

app.get('/', async (c) => {
  await KV(c, 'views:home', { log: true })
  return c.html(`
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Jonathan Trujillo — Links</title>

    <style>
      /* Ghibli-inspired night sky gradient */
      body {
        margin: 0;
        padding: 40px 24px;
        font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
        background: radial-gradient(
          circle at 50% 20%,
          #1b263b 0%,
          #0e1828 45%,
          #0a1220 100%
        );
        min-height: 100vh;
        color: #e2e8f0;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        animation: fadeIn 0.7s ease-out;
        background-attachment: fixed;
      }

      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(8px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      .container {
        width: 100%;
        max-width: 480px;
        text-align: center;
      }

      .title {
        font-size: 2rem;
        font-weight: 700;
        margin-bottom: 6px;
        color: #f1f5f9;
        text-shadow: 0 0 12px rgba(147, 197, 253, 0.35);
      }

      .subtitle {
        font-size: 1rem;
        color: #92a5bd;
        opacity: 0.85;
        margin-bottom: 32px;
      }

      .link {
        display: block;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.08);
        padding: 16px 20px;
        margin-bottom: 18px;
        border-radius: 14px;
        text-decoration: none;
        font-size: 1.05rem;
        font-weight: 500;
        color: #dbeafe;
        backdrop-filter: blur(8px);
        transition: all 0.25s ease;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
      }

      .link:hover {
        transform: translateY(-4px);
        background: rgba(255, 255, 255, 0.12);
        border-color: rgba(147, 197, 253, 0.4);
        color: #ffffff;
        box-shadow: 0 6px 20px rgba(30, 60, 110, 0.35);
      }

      .footer {
        font-size: 0.78rem;
        margin-top: 34px;
        color: #64748b;
        opacity: 0.75;
        text-shadow: none;
      }
    </style>
  </head>

  <body>
    <div class="container">
      <div class="title">Jonathan Trujillo</div>
      <div class="subtitle">Full-Stack & AI Engineer</div>

      <a class="link" href="/l">LinkedIn</a>
      <a class="link" href="/g">GitHub</a>
      <a class="link" href="/p">Portfolio</a>

      <div class="footer">
        built with <strong style="color: #DD682A">Hono</strong> + Cloudflare Workers
      </div>
    </div>
  </body>
  </html>
`)
})


CONFIG_LINKS.forEach(({ route, key, url }) => {
  app.get(route, async (c) => {
    await KV(c, key)
    return c.redirect(url)
  })
})

export default app
