import React, { useContext, useEffect, useState } from 'react'
import { context } from '../App'

const Form = () => {
    const [sate,setState] = useState({
        title:"",
        content:"",
        color:""
    })
    const {AddNote} = useContext(context)
    const handeChange = (e) =>{
        setState({...sate,[e.target.name]:e.target.value})
    }
    useEffect(()=>{
        console.log(sate)
    })
  return (
    <form onSubmit={(e)=>{
        e.preventDefault();
        AddNote(sate);
    }}>
        <label>Podaj tytuł: </label> <input type='text' required value={sate.title} name='title' onChange={handeChange}/>
        <label>Podaj zawartość: </label> <input type='text' required value={sate.content} name='content' onChange={handeChange}/>
        <select onChange={handeChange} name='color' required>
            <option value={"red"}>Czerwony</option>
            <option value={"blue"}>Niebieski</option>
            <option value={"green"}>Zielone</option>
        </select>
        <button type='submit'>Dodaj</button>
    </form>
  )
}

export default Form;