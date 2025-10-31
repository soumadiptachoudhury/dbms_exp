import { useState, useRef } from "react";

export default function Comment({username, comment,deleteUser,edit}){
    console.log("working")
    return(
        <div className="comment">
            <h6 className="username">{username}</h6>
            <p className="comment-text">{comment}</p>
            <button onClick={deleteUser}>delete</button>
            <button onClick={edit}>Edit</button>
        </div>
    )
}