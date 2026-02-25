import React, { useState } from 'react';
import './RegisteredStudents.css';

function RegisteredStudents() {
  const [students, setStudents] = useState(() => JSON.parse(localStorage.getItem('registered_students')) || []);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterState, setFilterState] = useState('all');

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = filterState === 'all' || student.state === filterState;
    return matchesSearch && matchesState;
  });

  const uniqueStates = [...new Set(students.map(s => s.state))].sort();

  const handleDeleteStudent = (id) => {
    if (confirm('Are you sure you want to delete this student record?')) {
      const updatedStudents = students.filter(s => s.id !== id);
      setStudents(updatedStudents);
      localStorage.setItem('registered_students', JSON.stringify(updatedStudents));
    }
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all student records? This cannot be undone.')) {
      setStudents([]);
      localStorage.removeItem('registered_students');
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(students, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `registered_students_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  return (
    <div className="registered-students-page">
      <div className="students-header">
        <h1>📋 Registered Students</h1>
        <p>View and manage all registered student accounts</p>
      </div>

      <div className="students-container">
        <div className="students-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-controls">
            <select
              value={filterState}
              onChange={(e) => setFilterState(e.target.value)}
              className="filter-select"
            >
              <option value="all">All States</option>
              {uniqueStates.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>

            <div className="action-buttons">
              <button className="btn-export" onClick={handleExport}>
                📥 Export Data
              </button>
              {students.length > 0 && (
                <button className="btn-clear-all" onClick={handleClearAll}>
                  🗑️ Clear All
                </button>
              )}
            </div>
          </div>

          <div className="stats-row">
            <div className="stat-badge">
              Total: <strong>{students.length}</strong> students
            </div>
            <div className="stat-badge">
              Filtered: <strong>{filteredStudents.length}</strong> students
            </div>
          </div>
        </div>

        {students.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👥</div>
            <h2>No Students Registered Yet</h2>
            <p>Student registration details will appear here once students sign up.</p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h2>No Results Found</h2>
            <p>Try adjusting your search or filter criteria.</p>
          </div>
        ) : (
          <div className="students-table-container">
            <table className="students-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>State</th>
                  <th>LinkedIn</th>
                  <th>Registered</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>#{student.id}</td>
                    <td className="name-cell">
                      <strong>{student.name}</strong>
                    </td>
                    <td className="email-cell">
                      <a href={`mailto:${student.email}`}>{student.email}</a>
                    </td>
                    <td>{student.phoneNumber}</td>
                    <td>
                      <span className="state-badge">{student.state}</span>
                    </td>
                    <td>
                      <a
                        href={student.linkedinProfile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="linkedin-btn"
                      >
                        Profile →
                      </a>
                    </td>
                    <td className="date-cell">
                      <div className="date-info">
                        <div>{student.registeredDate}</div>
                        <div className="time">{student.registeredTime}</div>
                      </div>
                    </td>
                    <td>
                      <button
                        className="btn-delete-student"
                        onClick={() => handleDeleteStudent(student.id)}
                        title="Delete student record"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default RegisteredStudents;
