'use client'

import Markdown from "react-markdown"
import { useState } from "react"

export default function Home() {

  const [question, setQuestoin] = useState('')
  const [answer,setAnswer] = useState('')

   const askQuestion = async() => {
    console.log(question)
    const response = await fetch('/api/askQuestion',{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({question})
    })

    const data = await response.json()
    setAnswer(data.response)
   }
  return(
    <div style={{
      height: '1vh',
      padding: '20px',
      margin: '20px'
    }}>
      <div>
       <h1><i>MY-CODING-AGENT</i></h1>
      </div>

      <div style={{
        paddingTop: '20px',
        height: '500px'
      }}>
        <Markdown>{answer}</Markdown>

      </div>

      <div>
      
      <textarea placeholder="Ask your question" style={{
        width : '600px',
        minHeight: '50px',
        maxHeight: '200px',
        resize: 'none',
        padding: '10px',
        margin: '10px'
      }}
      value={question}
      onChange={(e)=>{
        setQuestoin(e.target.value)

        e.target.style.height = 'auto'
        e.target.style.height =`${e.target.scrollHeight}px`
      }}
      ></textarea>
      <button onClick={askQuestion}>Ask Question</button>
      </div>
    </div>
  )
}