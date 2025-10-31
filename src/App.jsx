import { useEffect, useState, useRef } from "react";
import Comment from "./Comment";
export default function App() {
  const [brand, setBrand] = useState(null);
  const [car, setCar] = useState(null);
  const [res, setRes] = useState(null);
  const [comments,setComments] = useState([])
  const [showComments, setShowComments] =useState(true)
  const [car_id, setCar_id] = useState(1)

  const usernameRef =useRef(null)
  const commentRef = useRef(null)
  function handleBrandClick(param) {
    setBrand(param);
    console.log(brand)
  }

  function handleCarClick(param) {
    setCar(param);
    console.log(car)
  }

  async function addUser() {
    console.log('click')
      const username = usernameRef.current.value
      const comment = commentRef.current.value
      const car_id_fetch = car_id
      const response = await fetch("http://localhost:3000/users/3", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, comment, car_id_fetch})
      })
      const data = await response.json()
      const response2 = await fetch("http://localhost:3000/users/2",{
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({car_id})
        })
        const data2 = await response2.json()
        console.log("comment data",data2)
        setComments(data2)

    }
  async function fetchcomments(car_id){
        const response = await fetch("http://localhost:3000/users/2",{
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({car_id})
        })
        const data = await response.json()
        console.log("comment data",data)
        setComments(data)
    }
  function handleShowResult(){
    setShowComments(prev=>!prev);
    for (let i of res){
      if (i.car === car){
        setCar_id(i.id)
        fetchcomments(i.id)
        
      }
    }
  }
  async function deleteUser(id){
    console.log("delete click")
    await fetch(`http://localhost:3000/users/delete/${id}`,{method: 'DELETE'})
    .then(()=>fetchcomments(car_id))
  }

  async function updateUser(id) {
      const name = prompt('Enter new name:');
      const email = prompt('Enter new comment:');
      if (name && email) {
        await fetch(`http://localhost:3000/users/edit/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email })
        }).then(() => fetchcomments(car_id));
      }
    }

  useEffect(() => {
    async function fetchdata() {
      if (true) {
        const response = await fetch("http://localhost:3000/users/1", {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ brand, car })
        });
        const data = await response.json();
        setRes(data);
        console.log("Fetched data:", data);
      }
    }

    fetchdata();

    
  }, [brand, car]);

  return (
    <div className="home-page">
      <div className="selector">
        <button className="brand" onClick={()=>{setBrand(null);setCar(null); setShowComments(false)}}>Select brand</button>
        <button className="car" onClick={()=>{setCar(null);setShowComments(false)}}>Select car</button>
      </div>

      {true && (<div className="selector-body">
        {res && res.map((ele, idx) => (
          <div className="option" key={idx}>
            <button
              className="brand-button"
              onClick={() => handleBrandClick(ele.brand)}
            >
              {ele.brand}
            </button>
            <button
              className="car-button"
              onClick={() => handleCarClick(ele.car)}
            >
              {ele.car}
            </button>
          </div>
        ))}
      </div>)}

      <button className="show-comments" onClick={()=>handleShowResult()}>show result</button>

      {!showComments && (<div className="comment-section">

      <input className="username-input" placeholder="userName" ref={usernameRef} />
      <input className="comment-input" placeholder="comment" ref={commentRef}/>
      <button onClick={()=>addUser()}>Add</button>
      {!showComments && (
        comments.map(ele=>(
          <Comment username={ele.username} comment={ele.com} deleteUser={()=>deleteUser(ele.id)} edit={()=>updateUser(ele.id)}/>
        ))
      )}

      </div>)}

    </div>
  );
}
