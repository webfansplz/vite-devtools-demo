import './style.css'

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="shell">
    <section class="card">
      <p class="eyebrow">Vite DevTools Demo</p>
      <h1>Embedded DevTools is configured in this repo.</h1>
      <p class="body">
        Run <code>pnpm build</code> once, then <code>pnpm dev</code>, open the app,
        and inspect the floating DevTools panel injected by <code>@vitejs/devtools</code>.
      </p>
    </section>
  </main>
`
