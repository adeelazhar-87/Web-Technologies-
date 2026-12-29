import { useState } from "react";
const SearchBar = ({ value, onChange }) => <input placeholder="Search by name" value={value} onChange={e => onChange(e.target.value)} />;
const StudentItem = ({ student, onRemove }) => <li>{student.name} <button onClick={() => onRemove(student.id)}>Remove</button></li>;
const StudentList = ({ students, onRemove }) => <ul>{students.map(s => <StudentItem key={s.id} student={s} onRemove={onRemove} />)}</ul>;
export default function Students() {
  const [students, setStudents] = useState([{ id: 1, name: "Ayesha" }, { id: 2, name: "Bilal" }, { id: 3, name: "Hina" }]);
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  function add(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setStudents(prev => [...prev, { id: Date.now(), name: name.trim() }]);
    setName("");
  }
  return <><h1>Student list</h1>
    <SearchBar value={query} onChange={setQuery} />
    <form onSubmit={add}><input placeholder="New student" value={name} onChange={e => setName(e.target.value)} /><button>Add</button></form>
    <StudentList students={students.filter(s => s.name.toLowerCase().includes(query.toLowerCase()))} onRemove={id => setStudents(prev => prev.filter(s => s.id !== id))} />
  </>;
}
