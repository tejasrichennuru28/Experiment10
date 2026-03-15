import React, { useState } from "react";

function StudentManager() {

const [students, setStudents] = useState([
{ id:1, name:"Ravi", course:"CSE"},
{ id:2, name:"Sita", course:"ECE"},
{ id:3, name:"Arjun", course:"IT"},
{ id:4, name:"Meena", course:"CSE"},
{ id:5, name:"Rahul", course:"EEE"}
]);

const [newStudent, setNewStudent] = useState({
id:"",
name:"",
course:""
});

const handleChange = (e) => {
setNewStudent({...newStudent,[e.target.name]:e.target.value});
};

const addStudent = () => {
setStudents([...students,newStudent]);

setNewStudent({
id:"",
name:"",
course:""
});
};

const deleteStudent = (id) => {
setStudents(students.filter(s=>s.id!==id));
};

return(
<div style={{padding:"20px"}}>

<h2>Student Manager</h2>

<input name="id" placeholder="ID" value={newStudent.id} onChange={handleChange}/>
<input name="name" placeholder="Name" value={newStudent.name} onChange={handleChange}/>
<input name="course" placeholder="Course" value={newStudent.course} onChange={handleChange}/>

<button onClick={addStudent}>Add Student</button>

<hr/>

{students.length===0 ? (
<p>No students available</p>
):(

<table border="1">

<tr>
<th>ID</th>
<th>Name</th>
<th>Course</th>
<th>Action</th>
</tr>

{students.map((s)=>(
<tr key={s.id}>
<td>{s.id}</td>
<td>{s.name}</td>
<td>{s.course}</td>
<td>
<button onClick={()=>deleteStudent(s.id)}>Delete</button>
</td>
</tr>
))}

</table>

)}

</div>
);

}

export default StudentManager;