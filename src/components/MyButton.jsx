function MyButton (props){
    return <button style={{background:props.color,color :"white",padding:"10px 20px",border:"none",borderRadius:"5px"}}>{props.text}</button>
}


export default MyButton;