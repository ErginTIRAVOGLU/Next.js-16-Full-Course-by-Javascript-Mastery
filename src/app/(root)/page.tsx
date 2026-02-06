import Albums from '@/components/albums'
import Hello from '@/components/hello'
import React from 'react'


const Home = () => {
  console.log('Home page rendered')
  return (
    <div style={{ backgroundColor: "#6e6e6e", padding: "20px" }}>
      <h2>Home Page</h2>
      <p>This is the home page of the app.</p>

      <main>
        <div className='underline'>Welcome to Next.js Home</div>
        <Hello />
        <Albums />
      
      </main>
    </div>
  )
}

export default Home