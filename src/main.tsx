import { StrictMode } from 'react'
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
if (root.hasChildNodes() && !window.location.search) hydrateRoot(root, app)
else createRoot(root).render(app)
