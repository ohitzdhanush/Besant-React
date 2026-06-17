import React,{useId} from 'react'

const App = () => {
	const id1 = useId()
  return (
	<div id={id1}>App</div>
  )
}

export default App