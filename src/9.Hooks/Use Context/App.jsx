import React,{createContext} from 'react'
import ChildC from './hooks/useContext/ChildC'



const Data1 = createContext()

const App = () => {
	const name = "Shashank Gowda"
	const age = 26;

  return (
	<div>
	<Data1.Provider value={{name,age}}>
	<ChildC/>
	</Data1.Provider>
	</div>
  )
}

export {Data1}
export default App