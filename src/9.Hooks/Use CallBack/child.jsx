import React from 'react'

const Child = ({learning}) => {
	console.log("i am child Component");
	
  return (
	<div>Child</div>
  )
}

export default React.memo(Child)