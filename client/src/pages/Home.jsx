import React from 'react'

function Homepage() {
  return (
    <div className='homepage-container'>
      <div>
        <input type="email" placeholder= "Enter your email" />
        <input type="text" placeholder='Enter the room id' />
        <input type="button" value="Join" />
      </div>
    </div>
  )
}

export default Homepage 
