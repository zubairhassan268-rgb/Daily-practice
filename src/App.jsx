import MyButton from './components/MyButton'
import Counter from './components/Counter' 
import React ,{ useState } from 'react'




function Card(props){
  const [ followed , setFollowed ] = useState(false)
  const [ count , setCount ] = useState(99)
  const handleFollow = () => {
    if(followed==false){
      setFollowed(true)
      setCount(count+1)
    }
    else{
      setFollowed(false)
      setCount(count-1)
    }
  }
  
  return (
    <div className='card'>
      <img src={props.img} alt="Profile" />
      <h1>{props.name}</h1>
      <p>{props.work}</p>
      <button onClick={handleFollow}>
        {followed ? 'Unfollow' : 'Follow'}
      </button>
      <p>Followers: {count}</p>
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