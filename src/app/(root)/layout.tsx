import React from 'react'

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div style={{backgroundColor:"#c9c9c9"}}>
         (Root) Navbar
        <h3>Root Layout</h3>
        <div>{children}</div>
        <p>(Root)Footer</p>
    </div>
  )
}

export default Layout