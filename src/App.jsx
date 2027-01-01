import MyButton from './components/MyButton'
import Counter from './components/Counter' 
import React ,{ useState } from 'react'




function Card(props){
  const [ followed , setFollowed ] = useState(false)
  
  return (
    <div className='card'>
      <img src={props.img} alt="Profile" />
      <h1>{props.name}</h1>
      <p>{props.work}</p>
      <button onClick={()=> setFollowed(!followed)}>{followed ? 'Unfollow' : 'Follow'}</button>

    </div>

  )

}
function App() {  
  return (  
    <div>
     <h1 className='title'>Team Members</h1>
     <hr />

     <div className='Container'>
      <Card img="Zaibi.jpeg" name="Zaibi" work="Web Developer"/>
      <Card img="Zaibi.jpeg" name="Ali" work="Web Designer"/>
      <Card img="Zaibi.jpeg" name="Hassan" work="Software Engineer"/>
    
     </div>
 </div>



  )
}

export default App