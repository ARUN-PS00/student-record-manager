import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import Table from './components/Table';
import './App.css';

// For local dev use localhost. For production, the URL is provided by env var.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/students';

function App() {
    const [students, setStudents] = useState([]);
    const [editingStudent, setEditingStudent] = useState(null);
    const [message, setMessage] = useState('');

    // Fetch all students on component mount
    const fetchStudents = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Save (Create or Update)
    const handleSave = async (student) => {
        try {
            if (editingStudent) {
                // UPDATE record
                const response = await fetch(`${API_URL}/${editingStudent._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(student)
                });
                if (response.ok) {
                    setMessage('Student updated successfully!');
                    setEditingStudent(null);
                }
            } else {
                // CREATE new record
                const response = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(student)
                });
                if (response.ok) {
                    setMessage('Student added successfully!');
                }
            }
            fetchStudents();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Error saving student:', error);
        }
    };

    // Populate form with student data for editing
    const handleEdit = (student) => {
        setEditingStudent(student);
    };

    // Delete student
    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    setMessage('Student deleted successfully!');
                    fetchStudents();
                    setTimeout(() => setMessage(''), 3000);
                }
            } catch (error) {
                console.error('Error deleting student:', error);
            }
        }
    };

    return (
        <div className="container">
            <h1>Student Record Manager</h1>
            {message && <div className="message">{message}</div>}
            <div className="main-content">
                <Form onSave={handleSave} editingStudent={editingStudent} />
                <Table students={students} onEdit={handleEdit} onDelete={handleDelete} />
            </div>
        </div>
    );
}

export default App;
