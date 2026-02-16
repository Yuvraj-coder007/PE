import './Event.css'
export default function EventToDo(){
    function handleClick(name){
        alert(`Button clicked by ${name}`);
    }
    function yuvi(className){
        alert(`Your game is ${className}`);
    }
    return(
        <div>
            <h1 className='shu'>Event Class</h1>
            <button onClick={()=>handleClick("KIET")}>check me</button>
            <button onClick={()=>yuvi("Over")}>Click me</button>
        </div>
    )
}