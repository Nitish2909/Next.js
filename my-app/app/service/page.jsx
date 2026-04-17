import Link from 'next/link'
import React from 'react'

const service = () => {
  return (
    <div>
      <h1 className='text-6xl flex justify-center items-center mt-30'>This is a Service Page</h1>

      <Link href="/service/app-dev">APP DEV</Link>
      <p><Link href="/service/web-dev">WEB DEV</Link></p>
    </div>
  )
}

export default service
