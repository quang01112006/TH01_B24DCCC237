import { useState } from "react";
export default function Posts({text}){
    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0);
    return<>
    <div style={{width:"90%",padding:20 , marginTop:10, border:"1px solid black"}}>
        <p>{text}</p>
        <button onClick={()=>setLikes(likes+1)}>👍{likes}</button>
        <button onClick={()=>setDislikes(dislikes+1)}>😒{dislikes}</button>
    </div>
    </>
}