import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'

function SiteLayout({ children }) {
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="relative">
      {!isHome && <div className="site-bg" />}
      <Navbar />
      <main
        className={
          isHome
            ? 'w-full pt-0'
            : 'mx-auto w-full max-w-[1760px] px-4 pb-16 pt-24 md:px-8 md:pt-28 2xl:px-12'
        }
      >
        {children}
      </main>
    </div>
  )
}

export default SiteLayout
