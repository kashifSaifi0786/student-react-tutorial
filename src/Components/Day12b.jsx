import { useEffect,useState } from "react";

const Mydata=()=>{

    const [count,setCount]=useState(0);
    const [name, setName] = useState("Harshita");

    useEffect(()=>{

        console.log("Component rendered");

    });


    return(
        <div>
            <h2>Count:{count}</h2>
            <button onClick={()=>setCount(count+1)}> Increase</button>

            <hr/>
            <h3>Name: {name}</h3>
            <button onClick={() => setName("Priyanka")}>Change Name</button>

        </div>
    );

}

export default Mydata;