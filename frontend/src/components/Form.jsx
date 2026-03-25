import React, { useState, useEffect } from 'react';

function Form({ onSave, editingStudent }) {
    const [formData, setFormData] = useState({
        name: '',
        age: '',
        course: '',
        marks: ''
    });

    // Effect to load student data into form when editing
    useEffect(() => {
        if (editingStudent) {
            setFormData({
                name: editingStudent.name,
                age: editingStudent.age,
                course: editingStudent.course,
                marks: editingStudent.marks
            });
        } else {
            setFormData({ name: '', age: '', course: '', marks: '' });
        }
    }, [editingStudent]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
        // Clear the form after submission
        if (!editingStudent) {
            setFormData({ name: '', age: '', course: '', marks: '' });
        }
    };

    return (
        <div className="form-container">
            <h2>{editingStudent ? 'Edit Student' : 'Add Student'}</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name:</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Age:</label>
                    <input type="number" name="age" value={formData.age} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Course:</label>
                    <input type="text" name="course" value={formData.course} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Marks:</label>
                    <input type="number" name="marks" value={formData.marks} onChange={handleChange} required />
                </div>
                <button type="submit">{editingStudent ? 'Update Details' : 'Add Student'}</button>
            </form>
        </div>
    );
}

export default Form;
