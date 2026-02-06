
import React from 'react'

const response = await fetch('http://localhost:3000/api/books');
if (!response.ok) {
    throw new Error('Failed to fetch books');
}
const books = await response.json();

const  Page = async () => {

    return (
    <main>
        <code>
            { 
                JSON.stringify(books, null, 2)
            }
        </code>
    </main>
  )
}

export default Page