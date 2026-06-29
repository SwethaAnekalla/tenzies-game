function Die(props){
const styles={
    backgroundColor:props.isHeld ? "#59E391" : "white"
}
    return(
        <button style={styles} onClick={props.hold} className="button1">{props.value}</button>
    )
}
export default Die;