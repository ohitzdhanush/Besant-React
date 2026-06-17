// import React, {  useCallback, useState } from 'react'
// import Child from './child'

// const App = () => {
// 	const[add,setAdd] = useState(0)

// 	const increment = () => {
// 		setAdd(add+1)
// 	}


// 	const learning = useCallback(()=>{
// 		console.log("i am learning react");
// 	},[])

	

//   return (
// 	<div>
// 	<h1>{add}</h1>
// 	<button onClick={increment}>Increment</button>
// 	<Child learning={learning}/>
// 	</div>
//   )
// }

// export default App
import React,{useReducer} from 'react'

const App = () => {
	const initialState = 0
	function reducer(state,action){
		switch (action) {
			case "increment":
				return state+1

			case "decrement":
				return state-1	
				
		
			default:
				return state;
		}
	}
	const [state, dispatch] = useReducer(reducer, initialState);
  return (
	<div>
	<h1>{state}</h1>
	<button onClick={()=>dispatch("increment")}>Increment</button>
	<button onClick={()=>dispatch("decrement")}>Decrement</button>
	</div>
  )
}

export default App;