import React from 'react'

const UserDetails = async ({params}: {params: Promise<{id: string}>}) => {
    const {id} = await params;
    console.log('User ID:', id);

  return (
    <div>UserDetails for User ID: {id}</div>
  )
}

export default UserDetails