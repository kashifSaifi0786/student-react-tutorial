import { useEffect, useState } from "react";

const FetchApi=()=> {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        const fetchUsers = async () => {

            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users"
            );

            const data = await response.json();

            setUsers(data);
        };

        fetchUsers();

    }, []);

    return (
        <div>
            <h1>User List</h1>

            {users.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}

        </div>
    );
}

export default FetchApi;