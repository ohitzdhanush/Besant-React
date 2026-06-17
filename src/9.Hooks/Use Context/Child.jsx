import React, { useContext } from 'react'
import {Data1} from '../../App'

const ChildC = () => {
	const {name,age} = useContext(Data1)
  return (
	<div>
	<h1>My name is {name} and my age is {age} </h1>
	</div>
  )
}

export default ChildC;