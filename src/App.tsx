import { BrowserRouter } from 'react-router-dom'
import { basename } from './lib/basename'
import { AppRoutes } from './routes'

/** useTransitions={false}: pažymėti atsakymai ir filtrai adresą keičia iš karto, žymeklis nemirkteli atgal. */
export default function App() {
  return (
    <BrowserRouter basename={basename} useTransitions={false}>
      <AppRoutes />
    </BrowserRouter>
  )
}
