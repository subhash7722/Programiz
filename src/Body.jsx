import React from 'react'
import { useNavigate }from 'react-router-dom' 
import "./Body.css"

function Body(){
    var Navigate=useNavigate()

    return(
        <div>
            <h1 id='h1'>Learn Programiz For Free</h1>

            <div id='div2'>
            <button onClick={()=>Navigate('/Python')} className='btn1'>Python</button>
            <button onClick={()=>Navigate('/SQL')}className='btn1'>SQL</button>
            <button onClick={()=>Navigate('/R')}className='btn1'>R</button>
            <button onClick={()=>Navigate('/HTML')}className='btn1'>HTML</button>
            <button onClick={()=>Navigate('/CSS')}className='btn1'>CSS</button>
            <button onClick={()=>Navigate('/Javascript')}className='btn1'>JavaScript</button>
        </div>
        <div id='div3'>
            <button onClick={()=>Navigate('/TypeScript')}className='btn2'>TypeScript</button>
            <button onClick={()=>Navigate('/Java')}className='btn2'>Java</button>
            <button onClick={()=>Navigate('/C')}className='btn2'>C</button>
            <button onClick={()=>Navigate('/C++')}className='btn2'>C++</button>
            <button onClick={()=>Navigate('/C#')}className='btn2'>C#</button>
            <button onClick={()=>Navigate('/Go')}className='btn2'>Go</button>
        </div>
        <div id='div4'>
            <button onClick={()=>Navigate('/Kotlin')}className='btn3'>Kotlin</button>
            <button onClick={()=>Navigate('/Swift')}className='btn3'>Swift</button>
            <button onClick={()=>Navigate('/DSA')}className='btn3'>DSA</button>
            <button onClick={()=>Navigate('/NumPY')}className='btn3'>NumPY</button>
            <button onClick={()=>Navigate('/Pandas')}className='btn3'>Pandas</button>
            <button onClick={()=>Navigate('/Rust')}className='btn3'>Rust</button>
        </div>

        <div id='div5'>
            <button onClick={()=>Navigate('/Ruby')}className='btn4'>Ruby</button>
        </div>
            
            
        </div>
    )
}
export default Body