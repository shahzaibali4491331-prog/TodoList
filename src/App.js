import logo from './logo.svg';
import './App.css';
import HomePage from './components/HomePage';
import { useState } from 'react';
import ShowToDoList from './components/ShowToDoList';


function App() {
  const [listtodo,setListtodo]=useState([]);

  const addTodo=(inputText)=>{
    if(inputText !=="")
    setListtodo([...listtodo,inputText])
    
  }

const deleteTask=(key)=>{
  let xyz=[...listtodo];
  xyz.splice(key,1);
  setListtodo([...xyz])
}


  return (
    <div className="App" style={{backgroundColor:"red",height:"600px"}}>
    <HomePage addTodo={addTodo}/>
    {/* <ShowToDoList /> */}
    {listtodo.map((item,index)=>{
      return(
        <>
        <ShowToDoList item={item} index={index} deleteTask={deleteTask}/>
        </>
      )
    })}
    </div>
  );
}

export default App;


// function addTodo(){
//   const [first,setFirst]=useState([]);
//   const addTodo=()=>{
//     setListtodo([...setListtodo,inputText])

//   }
//   const deleteTask=(key)=>{
//     let xxx=[...listtodo];
//     xxx.splice(key,1);
//     setListtodo([...xxx])
//   }

//   {listtodo.map(()=>{})}
// }







