import React, { useState } from 'react'

const HomePage = (props) => {
    const [inputText,setInputText]=useState('')
  return (
    <div>
      <div>
        <center>
        <h1>To do list</h1>
        <div class="input-group" style={{width:"320px"}}>
  <input type="text" class="form-control" placeholder="Username" onChange={(e)=>setInputText(e.target.value)} value={inputText}/>
    <button type="button" class="btn btn-warning" style={{marginLeft:"20px"}}
    
    onClick={()=>{
      props.addTodo(inputText);
      setInputText("")
    }}
    >ADD</button>
</div>
</center>
      </div>
    </div>
  )
}

export default HomePage
