import React,{useEffect,useState} from 'react'
import './index.css'

const App=() =>{
  const [data,setData] = useState([])
  const [search,setSearch]= useState('')
  const [debounce,setDebounce]= useState('')

  useEffect (()=>{
    fetch ('https://makeup-api.herokuapp.com/api/v1/products.json')
    .then(res=>res.json())
    .then(d=>setData(d))
  },[])

  useEffect(()=>{
    let timer = setTimeout(()=>{
      setDebounce(search)
    },2000)

    return ()=>{
      clearTimeout(timer)
    }
  },[Search])

  return(
    <div className='App'>
      <h1 className="title">Makeup Products</h1>
      <input placeholder='Search Products' onChange={(e)=>setSearch(e.target.value)}/>
       
       <div className='grid'>
        {data
          .filter((item,index)=>item.name.toLowercase().includes(debounce.toLowerCase))
          .map((item,index)=>{
            return(
              <div className='card' key{item.id}>
              <img src ={item.api_featured_image} alt={item.name}/>
              <div className='card-body'>
                <h3>{item.name}</h3>
                <p className='price'>${item.price}</p>
       </div>
    </div >
            )
          })}
          </div>
          </div>
  )
}