import React from 'react'
import './SearchSection.modules.css'

export default function SearchSection() {
  return (
    <div className='search'>
        <input type='search' placeholder='Search articles by date or theme...' />
        <button>Go</button>
    </div>
  )
}
