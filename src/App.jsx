import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout'
import Contact from './pages/Contact'
import Editions from './pages/Editions'
import Home from './pages/Home'
import Media from './pages/Media'
import News from './pages/News'
import Story from './pages/Story'
import Worlds from './pages/Worlds'

function App() {
  const location = useLocation()

  return (
    <SiteLayout>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<Story />} />
          <Route path="/worlds" element={<Worlds />} />
          <Route path="/media" element={<Media />} />
          <Route path="/editions" element={<Editions />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AnimatePresence>
    </SiteLayout>
  )
}

export default App
