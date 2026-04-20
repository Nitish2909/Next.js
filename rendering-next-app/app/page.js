import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
    <div>
      <h1 className='text-4xl flex items-center m-10'>Home Page</h1>
      
      <Link href='/about'>About</Link>
    </div>
  )
}

export default page
