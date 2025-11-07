import React from 'react'
import{ BrowserRouter,Routes,Route}from 'react-router-dom'
import Nav from './Nav'
import Body from './Body'
import C from './C'
import Python from './Python'
import SQL from './SQL'
import R from './R'
import DSA from './DSA'
import Cc from './Cc'
import Ccc from './C++'
import CSS from './CSS'
import Go from './Go'
import HTML from './HTML'
import Java from './Java'
import JavaScript from './Javascript'
import Kotlin from './Kotlin'
import NumPY from './NumPY'
import Pandas from './Pandas'
import Rudy from './Rudy'
import Rust from './Rust'
import Swift from './Swift'
import TypeScript from './Typescript'

function App(){
  return(
    <div>
      <Nav/>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Body/>}/>
        <Route path='/Python'element={<Python/>}/>
        <Route path='/SQL'element={<SQL/>}/>
        <Route path='/R'element={<R/>}/>
        <Route path='/DSA'element={<DSA/>}/>
        <Route path='/C'element={<C/>}/>
        <Route path='/C#'element={<Cc/>}/>
        <Route path='/C++'element={<Ccc/>}/>
        <Route path='/CSS'element={<CSS/>}/>
        <Route path='/Go'element={<Go/>}/>
        <Route path='/HTML'element={<HTML/>}/>
        <Route path='/Java'element={<Java/>}/>
        <Route path='/Javascript'element={<JavaScript/>}/>
        <Route path='/Kotlin'element={<Kotlin/>}/>
        <Route path='/NumPY'element={<NumPY/>}/>
        <Route path='/Pandas'element={<Pandas/>}/>
        <Route path='/Rudy'element={<Rudy/>}/>
        <Route path='/Rust'element={<Rust/>}/>
        <Route path='/Swift'element={<Swift/>}/>
        <Route path='/Typescript'element={<TypeScript/>}/>
        
      </Routes>
      </BrowserRouter>
      
    </div>
  )
}
export default App