import { startTransition, StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Paruoštas HTML „pažadinamas“. Jei adrese yra filtras ar užklausos pasirinkimai (?…),
// paruoštas HTML jų nežino, todėl puslapis atvaizduojamas iš naujo.
// startTransition: „žadinama“ mažomis dalimis, todėl telefone puslapis tuo metu reaguoja į paspaudimus.
if (root.hasChildNodes() && !window.location.search) startTransition(() => void hydrateRoot(root, app))
else createRoot(root).render(app)
