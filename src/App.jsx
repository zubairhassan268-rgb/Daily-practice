import MyButton from './components/MyButton'
import Counter from './components/Counter' 
import React ,{ useState } from 'react'

function App(){
  const [ followed , setFollowed ] = useState(false)
  
  return (
    <div>
     <h1 className = 'title'> Team Profile </h1>
     <hr />

  <div className='Container'>
   
    <div className='card'>
      <img src="Zaibi.jpeg" alt="Profile" />
      <h1>ZAIBI</h1>
      <p>Frontend Developer</p>
      <button onClick={()=> setFollowed(!followed)}>{followed ? 'Unfollow' : 'Follow'}</button>


    </div>

    <div className='card'>
      <img src="Zaibi.jpeg" alt="Profile" />
      <h1>ZAIBI2</h1>
      <p>Designer</p>
      <button onClick={()=> setFollowed(!followed)}>{followed ? 'Unfollow' : 'Follow'}</button>


    </div>

    <div className='card'>
      <img src="Zaibi.jpeg" alt="Profile" />
      <h1>ZAIBI3</h1>
      <p>Backend Developer</p>
      <button onClick={()=> setFollowed(!followed)}>{followed ? 'Unfollow' : 'Follow'}</button>


    </div>
 </div>
 </div>



  )
}

export default App