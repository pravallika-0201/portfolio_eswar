import React,{useEffect} from 'react'
import axios from 'axios'

const AxiosDemo = () => {
    useEffect(()=>{
        axios.get('https://jsonplaceholder.typicode.com/users').then(
            response=>console.log(response.data)
        )
    },[])
  return (
    <div>
      
    </div>
  )
}

export default AxiosDemo
