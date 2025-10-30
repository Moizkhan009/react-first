import React from 'react'

const card = (props) => {
  return (
    <div className='cardParent'>
      <div className='card'>
        <h1>{props.user}</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit dolorum reprehenderit vitae error aspernatur! Laudantium modi, repellat similique quis facere, minus dolorum omnis, esse repudiandae tempore deserunt voluptatum quidem doloremque.</p>
        
      </div>
    </div>
  )
}

export default card
