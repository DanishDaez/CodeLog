import { useEffect, useState } from 'react'
import axios from "axios"

import SnippetCard from "./SnippetCard";

export default function Home(){

const [snippet, setSnippet] = useState([])

useEffect(()=>{

    const fetchData = async()=>{
    try{
      const {data} = await axios.get('http://localhost:3000/snippet'
      )
      setSnippet(data)
    } catch(err){
      console.log(err)
    }
  }
  fetchData()
}, [])
    return(
        <div className='grid grid-cols-3 gap-[3rem] p-8 bg-gray-900'>
          {/* {snippet.} */}
            {
                snippet.map((item, index)=>{
                const neatDate = item.createdAt.substring(0, 10)
                return(  
                  <SnippetCard key={index} title={item.title} code={item.snippet} category={item.category} date={neatDate} />
                )})

            }
        </div>
    )

}