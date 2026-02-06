import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
 
      <div>
        <h3>Dashboard Layout</h3>
        <p>
          <span>This layout is specific to the dashboard section of the app.</span>
        </p>
        {children}
      </div>
  )
}

export default Layout