
import { useState, useEffect } from "react";

const Finalpractice = () => {

    const initialForm = {
        name: "",
        email: "",
        age: "",
        course: ""
    };

   const initialStudents = [
    {name: "Harshita", email: "harshita@gmail.com",age: "21",course: "React" },
    {name: "Priyanka",email: "priyanka@gmail.com", age: "23",course: "HTML"}
];
    const [data, setData] = useState(initialForm);

    const [students, setStudents] = useState(() => {

        const savedStudents = localStorage.getItem("students");

        return savedStudents ? JSON.parse(savedStudents) : initialStudents;
    });

    const [editIndex, setEditIndex] = useState(null);


    useEffect(() => {
        localStorage.setItem("students", JSON.stringify(students));
    }, [students]);



    const handleChange = (e) => {
        const { name, value } = e.target;

        setData({
            ...data,
            [name]: value
        });
    };


    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            data.name.trim() === "" ||
            data.email.trim() === "" ||
            data.age === "" ||
            data.course === ""
        ) {
            alert("Please fill all fields");
            return;
        }

        setStudents([...students, data]);

        setData(initialForm);
    };


    const handleEdit = (index) => {
        setData({ ...students[index] });
        setEditIndex(index);
    };



    const handleUpdate = () => {
        if (
            data.name.trim() === "" ||
            data.email.trim() === "" ||
            data.age === "" ||
            data.course === ""
        ) {
            alert("Please fill all fields");
            return;
        }

        const updatedStudents = [...students];

        updatedStudents[editIndex] =data;

        setStudents(updatedStudents);

        setData(initialForm);
        setEditIndex(null);
    };



    const handleDelete = (index) => {
        const updatedStudents = students.filter((student, i) => {
            return i !== index;
        });

        setStudents(updatedStudents);
    };



    const handleReset = () => {
        setData(initialForm);
        setEditIndex(null);
    };


    return (
        <div>
            <h2>Student Registration Form</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={data.name}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={data.email}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="age"
                    placeholder="Enter Age"
                    value={data.age}
                    onChange={handleChange}
                />

                <select
                    name="course"
                    value={data.course}
                    onChange={handleChange}
                >
                    <option value="">Select Course</option>
                    <option value="React">React</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="HTML">HTML</option>
                </select>

               
                {editIndex===null? <button type="submit">
                    Add Student
                </button>:
 (
                    <button type="submit" onClick={handleUpdate}>Update Student </button>
                )}


                <button type="submit"  onClick={handleReset}>Reset Student </button>

            </form>


            <h2>Student List</h2>

            {students.length === 0 ? (
                <p>No Students Found</p>
            ) : (

                <table border="1" cellPadding="10">

                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {students.map((student, index) => (

                            <tr key={index}>

                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.age}</td>
                                <td>{student.course}</td>

                                <td>
                                    <button onClick={()=>{handleEdit(index)}}> Edit Student </button>
                                    <button onClick={()=>{handleDelete(index)}}> Delete Student </button>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            )}

        </div>
    );
};

export default Finalpractice;
