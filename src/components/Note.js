import React, { useContext } from 'react'
import { context } from '../App';

const Note = ({id,title,content,color}) => {
    const {handleRemove} = useContext(context);
  return (
    <div className='note' style={{backgroundColor:`${color}`}}>
        <h2>{title}</h2>
        <hr/>
        <p>{content}</p>
        <div className='toRight'>
        <button onClick={()=>handleRemove(id)}>Remove</button>
        </div>
    </div>  )
}

export default Note