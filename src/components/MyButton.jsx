function MyButton (props){
    return < button onClick={props.onClick} 
    style={{
        background:props.color,
        color :"#333333",
        padding:"8px 16px",
        fontSize:"14px",
        width:"auto",
        display:"inline-block",
        margin:"5px",
        cursor:"pointer",
        border:"none",borderRadius:"5px"}}>{props.text}</button>
}


export default MyButton;