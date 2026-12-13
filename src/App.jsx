import { Routes, Route } from 'react-router-dom'
import TransitionRouter from './lib/TransitionRouter'
import { LangProvider } from './lib/i18n'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Industries from './pages/Industries'
import WhyChooseUs from './pages/WhyChooseUs'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import FAQ from './pages/FAQ'
import NotFound from './pages/NotFound'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="industries" element={<Industries />} />
        <Route path="why-choose-us" element={<WhyChooseUs />} />
        <Route path="careers" element={<Careers />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  // The single-file preview build (npm run build:preview) keeps the address bar unchanged.
  return (
    <LangProvider>
      <TransitionRouter memory={import.meta.env.MODE === 'preview'}>
        <AppRoutes />
      </TransitionRouter>
    </LangProvider>
  )
}
