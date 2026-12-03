import { useState,useEffect } from "react";


const PersistsTodo=()=>{

    const[todos,setTodos]=useState(()=>{

        const savedTodos=localStorage.getItem("todos")
        return savedTodos?JSON.parse(savedTodos):[];

    });

    const [task, setTask] = useState("");

    const[editIndex,setEditIndex]=useState(null);

    useEffect(()=>{

        localStorage.setItem("todos",JSON.stringify(todos));

    },[todos]);


    const handleAdd = () => {
        if (task.trim() === "") {
            return;
        }

        setTodos([...todos, task]);
        setTask("");
    };


    const handleUpdate=()=>{

        if(task.trim()===""){
            return;
        }

        const updatedTodos=[...todos];
        updatedTodos[editIndex]=task;
        setTodos(updatedTodos);
        setTask("");
        setEditIndex(null);

    }


    const handleEdit=(index)=>{
        setTask(todos[index]);
        setEditIndex(index);

    }


    const handleDelete = (index) => {
    const updatedTodos = todos.filter((todo, i) => {
        return i !== index;
    });

    setTodos(updatedTodos);
    };

     return (
        <div>
            <h2>Persist Todo App</h2>

            <input
                type="text"
                placeholder="Enter your task"
                value={task}
                onChange={(e) => setTask(e.target.value)}
            />

            {editIndex===null?<button onClick={handleAdd}>Add Todo</button>:
            <button onClick={handleUpdate}>Update Todo</button>}

            <h3>Todo List</h3>

            {todos.length === 0 ? (
                <p>No Todos Available</p>
            ) : (
                <ul>
                    {todos.map((todo, index) => (
                        <li key={index}>
                            {todo}
                            <button onClick={() => handleDelete(index)}>Delete</button>
                            <button onClick={() => handleEdit(index)}>Edit</button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}



export default PersistsTodo;