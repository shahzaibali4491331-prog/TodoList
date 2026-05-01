import React from 'react'

const ShowToDoList = (props) => {
  return (
    <div>
      <div style={{display:"flex",justifyContent:"center",backgroundColor:'red',}}>
        <span>
           <li style={{border:"1px solid black",margin:"20px",width:'250px'}}>{props.item}</li> 
        </span>
        <span>
            <button type="button" class="btn btn-dark" style={{marginTop:"20px",backgroundColor:"orange"}}
            onClick={()=>{
                props.deleteTask(props.index)
            }}
            >Delete</button>
        </span>
      </div>
    </div>
  )
}

export default ShowToDoList
