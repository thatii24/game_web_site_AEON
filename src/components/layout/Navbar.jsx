import { motion } from 'framer-motion'
import { NavLink, useLocation } from 'react-router-dom'
import { navItems } from '../../data/content'

function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const desktopNavItems = navItems.filter((item) => item.name !== 'News')

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex w-full max-w-[1920px] items-center justify-between px-4 py-5 md:px-8 2xl:px-10">
        <NavLink
          to="/"
          className="flex items-center gap-3 text-lg tracking-[0.4em] text-white md:text-xl"
        >
          <span className="text-sm font-bold tracking-normal">#</span>
          <span className="font-krona">AEON</span>
        </NavLink>
        <nav className="hidden items-center gap-9 md:flex">
          {desktopNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className="group relative font-display text-[9px] uppercase tracking-[0.24em] text-slate-200 transition-colors hover:text-white"
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  <motion.span
                    className="absolute -bottom-1 left-0 h-px bg-cyanGlow"
                    initial={{ width: 0 }}
                    animate={{ width: isActive ? '100%' : 0 }}
                    transition={{ duration: 0.25 }}
                  />
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-cyanGlow transition-all duration-300 group-hover:w-full" />
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 font-display text-xs tracking-[0.2em] text-cyan-100 md:flex">
          <img
            src="/assets/shadow-logo.png"
            alt="Shadow logo"
            className="h-6 w-auto object-contain"
          />
          SHADOW
        </div>
      </div>
      <nav
        className={`mx-auto flex w-full max-w-[1920px] gap-4 overflow-x-auto px-4 pb-3 md:hidden ${
          isHome ? 'bg-transparent' : ''
        }`}
      >
        {navItems.map((item) => (
          <NavLink
            key={`mobile-${item.path}`}
            to={item.path}
            className={({ isActive }) =>
              `whitespace-nowrap rounded border px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.2em] ${
                isActive
                  ? 'border-cyan-200/60 bg-cyan-300/15 text-cyan-100'
                  : 'border-white/20 bg-slate-950/40 text-slate-100'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
