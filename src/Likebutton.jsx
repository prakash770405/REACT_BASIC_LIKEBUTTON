
export default Likebutton;
import { useState } from "react";

function Likebutton() {
    let [isliked, setIsliked] = useState(true);

    function toggle() {
        if (isliked == true ) {
            setIsliked(false);
        }
        else {
            setIsliked(true);
        }
    }

    return (
        <>
        <h1>Likebutton</h1><br />
        <p> {isliked ? <i style={{ color: "red"}} className="fa-regular fa-heart"></i> : <i style={{ color: "red"}} className="fa-solid fa-heart"></i> } </p>
        <br />
        <p>{isliked.toString()}    </p>
        <button onClick={toggle} >
            click me</button>
        </>
    )
}