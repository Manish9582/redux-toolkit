import { NavLink } from 'react-router-dom'

export const Header = () => {
  return (
    <header className="pb-6 bg-white lg:pb-0">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* lg+ */}
        <nav className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex-shrink-0">
            <NavLink href="/" title="" className="flex">
              <strong className='text-2xl text-center'>Redux <br /> Learning</strong>
            </NavLink>
          </div>
          <div className="hidden lg:flex lg:items-center lg:ml-auto lg:space-x-10">

            <NavLink to="/" title="" className="flex">
              <p className="text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"
              >Todo</p>
            </NavLink>

            <NavLink to="/counter" title="" className="flex">
              <p className="text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"
              >Counter</p>
            </NavLink>
            <NavLink to="/theme" title="" className="flex">
              <p className="text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"
              >Theme</p>
            </NavLink>
            <NavLink to="/api-fetch" title="" className="flex">
              <p className="text-base font-medium text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"
              >Api Fetch</p>
            </NavLink>
          </div>
        </nav>
      </div>
    </header>

  )
}
