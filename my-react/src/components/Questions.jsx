import { useState } from "react";
export default function Questions(){
    const questions = [
        {q: "1+1=? ", opt: ["3","2","1","0"], ans:"2"},
        {q: "10-1=? ", opt: ["9","12","177","110"], ans:"9"},
        {q: "100+1=? ", opt: ["111","20","12","30"], ans:"101"},

    ]
    const [current, setCurrent]=useState(0);
    const [score, setScore]=useState(0);

    function checkAns(ans){
        if(ans===questions[current].ans) setScore(score+1);
        setCurrent(current+1);
        if(current>=questions.length){
            return <h2>Đúng {score}/{questions.length} </h2>
        }
    }
    return<>
    <div>
        <p>
            {questions[current].q}</p>
        {questions[current].opt.map((opt,index)=>(
            <button key={index} onClick={()=>checkAns(opt)}>{opt}</button>
        ))}
            
            
            </div></>

}