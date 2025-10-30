import React from 'react'
import Card from './components/Card'
import Navbar from './components/navbar'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Card  user = "Moiz"/>
      <Card  user = "Faisal"/>
      <Card  user = "Jamal"/>

    </div>
  )
}

export default App
