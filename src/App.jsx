import MyButton from './MyButton'

function App(){
  
  return (
   <div>
    <h1>My Website</h1>
    <h2>Login your account</h2>
    <MyButton text="Login" color="blue"/>
    <h2>Don't have an account?</h2>
    <MyButton text="Signup" color="green"/>
    <h2>Forgot your password?</h2>
    <MyButton text="Reset Password" color="red"/>

    </div>

  )
}

export default App