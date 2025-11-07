import React from 'react'
import "./Nav.css"
function Nav(){
    return(
        <div id='class'>
            <h1 style={{marginRight:'150px'}} ><b>Programiz</b></h1>
            <h3 className='h3'>Tutorials</h3>
            <h3 className='h3'>Examples</h3>
            <h3 className='h3'>Courses</h3>
            <label htmlFor="">🔍</label>
            <input placeholder='search' type="text" />
            <button  id='Login'>Login to pro</button>
        </div>
    )
}
export default Nav