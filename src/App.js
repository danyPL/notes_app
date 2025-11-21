import logo from './logo.svg';
import './App.css';
import { createContext, useEffect, useState } from 'react';
import Form from './components/Form';
import Note from './components/Note';

const base_notes = [
  {
    id:0,
    title:"Test",
    content:"Testowy",
    color:"red"
  }
]
export const context = createContext(null);
function App() {
  const [notes,setNotes] = useState(base_notes);
useEffect(()=>{
    const saved = JSON.parse(localStorage.getItem("notes"));
    if (saved) setNotes(saved);
    else setNotes(base_notes)
}, []);

  const AddNote = (note) =>{
    console.log(note);
    note = {
      id: notes.length + 1,
      ...note
    }
    setNotes([...notes,note])
    localStorage.setItem("notes",JSON.stringify(notes))
  }
  const handleRemove = (id) =>{
    setNotes(notes.filter(e=>e.id !== id))
    localStorage.setItem("notes",JSON.stringify(notes))
  }
  return (
    <div className="App">
      <context.Provider value={{AddNote,notes,handleRemove}}>
      <Form/>
      <div style={{display:"flex", flexWrap:"wrap",gap:"15px",marginTop:"15px"}}>
      {
        notes.map(({id,title,content,color})=>(
          <Note key={id} id={id} title={title} color={color} content={content}/>
        ))
      }
      </div>
      </context.Provider>
    </div>
  );
}

export default App;
