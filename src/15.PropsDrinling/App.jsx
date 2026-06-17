import React from 'react'
import Child1 from './child1'

const App = () => {
  const name = "Dhanush Kumar"

  return (
    <div>
      <Child1 name={name} />
    </div>
  )
}

export default App
