import React, { useState } from 'react';
import RegisteredStudents from './RegisteredStudents';
import './AdminDashboard.css';

function AdminDashboard({ onLogout, adminName }) {
  const [activeSection, setActiveSection] = useState('dashboard');
  
  const [topics, setTopics] = useState([
    { id: 1, title: 'React Basics', description: 'Learn React fundamentals', instructor: 'John Doe' },
    { id: 2, title: 'JavaScript Advanced', description: 'Advanced JS concepts', instructor: 'Jane Smith' },
    { id: 3, title: 'Web Design', description: 'UI/UX Design principles', instructor: 'Mike Johnson' },
  ]);

  const [users, setUsers] = useState([
    { id: 1, name: 'Alice Johnson', email: 'alice@klu.edu.in', role: 'Student', status: 'Active' },
    { id: 2, name: 'Bob Smith', email: 'bob@klu.edu.in', role: 'Student', status: 'Active' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@klu.edu.in', role: 'Admin', status: 'Active' },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTopic, setNewTopic] = useState({
    title: '',
    description: '',
    instructor: ''
  });

  const handleAddTopic = (e) => {
    e.preventDefault();
    if (newTopic.title.trim() && newTopic.description.trim() && newTopic.instructor.trim()) {
      setTopics([...topics, {
        id: topics.length + 1,
        ...newTopic
      }]);
      setNewTopic({ title: '', description: '', instructor: '' });
      setShowAddModal(false);
      alert('Topic added successfully!');
    }
  };

  const handleDeleteTopic = (id) => {
    if (confirm('Are you sure you want to delete this topic?')) {
      setTopics(topics.filter(topic => topic.id !== id));
    }
  };

  const handleDeleteUser = (id) => {
    if (confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== id));
    }
  };

  // Dashboard Overview
  const renderDashboard = () => (
    <main className="dashboard-main">
      <div className="dashboard-top-bar">
        <h2>Dashboard Overview</h2>
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{topics.length}</div>
          <div className="stat-label">Total Topics</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{users.length}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{users.filter(u => u.role === 'Student').length}</div>
          <div className="stat-label">Active Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{users.filter(u => u.role === 'Admin').length}</div>
          <div className="stat-label">Total Admins</div>
        </div>
      </div>

      <div className="recent-section">
        <h3>Recent Activity</h3>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-time">2 hours ago</span>
            <span className="activity-text">New student registered</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">5 hours ago</span>
            <span className="activity-text">Topic "React Basics" was created</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">1 day ago</span>
            <span className="activity-text">System backup completed</span>
          </div>
        </div>
      </div>
    </main>
  );

  // Manage Topics Section
  const renderManageTopics = () => (
    <main className="dashboard-main">
      <div className="dashboard-top-bar">
        <h2>Topics Management</h2>
        <button className="btn-add" onClick={() => setShowAddModal(true)}>
          + Add New Topic
        </button>
      </div>

      <div className="topics-grid">
        {topics.map(topic => (
          <div key={topic.id} className="topic-card">
            <div className="topic-header">
              <h3>{topic.title}</h3>
              <button 
                className="btn-delete"
                onClick={() => handleDeleteTopic(topic.id)}
                title="Delete"
              >
                ✕
              </button>
            </div>
            <p className="topic-description">{topic.description}</p>
            <div className="topic-footer">
              <span className="instructor">👨‍🏫 {topic.instructor}</span>
              <button className="btn-edit">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );

  // Users Section
  const renderUsers = () => (
    <main className="dashboard-main">
      <div className="dashboard-top-bar">
        <h2>User Management</h2>
      </div>

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>#{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span></td>
                <td><span className="status-badge status-active">{user.status}</span></td>
                <td>
                  <button className="btn-small btn-edit">View</button>
                  <button 
                    className="btn-small btn-delete-inline"
                    onClick={() => handleDeleteUser(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );

  // Reports Section
  const renderReports = () => (
    <main className="dashboard-main">
      <div className="dashboard-top-bar">
        <h2>Reports & Analytics</h2>
      </div>

      <div className="reports-container">
        <div className="report-section">
          <h3>📊 Enrollment Statistics</h3>
          <div className="report-content">
            <div className="report-item">
              <span>Total Enrollments:</span>
              <strong>45</strong>
            </div>
            <div className="report-item">
              <span>Completed Courses:</span>
              <strong>18</strong>
            </div>
            <div className="report-item">
              <span>In Progress:</span>
              <strong>27</strong>
            </div>
            <div className="report-item">
              <span>Completion Rate:</span>
              <strong>40%</strong>
            </div>
          </div>
        </div>

        <div className="report-section">
          <h3>📈 Topic Performance</h3>
          <div className="report-content">
            <div className="report-item">
              <span>Most Enrolled Topic:</span>
              <strong>React Basics (15 students)</strong>
            </div>
            <div className="report-item">
              <span>Highest Rated Topic:</span>
              <strong>JavaScript Advanced (4.8/5)</strong>
            </div>
            <div className="report-item">
              <span>Average Course Duration:</span>
              <strong>6.5 weeks</strong>
            </div>
          </div>
        </div>

        <div className="report-section">
          <h3>👥 User Growth</h3>
          <div className="report-content">
            <div className="report-item">
              <span>New Users This Month:</span>
              <strong>12</strong>
            </div>
            <div className="report-item">
              <span>New Users This Year:</span>
              <strong>89</strong>
            </div>
            <div className="report-item">
              <span>Monthly Growth Rate:</span>
              <strong>+15%</strong>
            </div>
          </div>
        </div>
      </div>
    </main>
  );

  // PDFs Management
  const [pdfs, setPdfs] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const fetchPdfs = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/pdfs');
      const list = await res.json();
      setPdfs(list);
    } catch (err) {
      console.error('fetchPdfs error', err);
    }
  };

  const handlePdfUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const maxBytes = 50 * 1024 * 1024; // 50 MB client-side limit
    if (file.type !== 'application/pdf') { alert('Please select a PDF file'); e.target.value = ''; return; }
    if (file.size > maxBytes) { alert('File is too large (max 50MB)'); e.target.value = ''; return; }
    setUploading(true);
    try {
      // use XHR to show progress
      await new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        const token = localStorage.getItem('authToken');
        xhr.open('POST', 'http://localhost:5000/api/pdfs/upload');
        if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr.upload.onprogress = (evt) => {
          if (evt.lengthComputable) {
            const pct = Math.round((evt.loaded / evt.total) * 100);
            setUploadProgress(pct);
          }
        };
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            try { const data = JSON.parse(xhr.responseText); if (data.ok) { resolve(data); return; } else { reject(new Error(data.message || 'Upload failed')); return; } } catch (e) { resolve(); return; }
          } else {
            reject(new Error('Upload failed with status ' + xhr.status));
          }
        };
        xhr.onerror = () => reject(new Error('Network error during upload'));
        const form = new FormData();
        form.append('file', file);
        xhr.send(form);
      });
      alert('Upload successful');
      fetchPdfs();
    } catch (err) {
      console.error('upload error', err);
      alert('Upload failed');
    } finally {
      setUploading(false);
      setUploadProgress(0);
      e.target.value = '';
    }
  };

  const renderPdfs = () => (
    <main className="dashboard-main">
      <div className="dashboard-top-bar">
        <h2>PDF Resources</h2>
        <div className="pdf-upload">
          <label className="btn-add">
            Upload PDF
            <input type="file" accept="application/pdf" onChange={handlePdfUpload} style={{display:'none'}} />
          </label>
        </div>
      </div>

      <div className="pdf-list">
        <button className="btn-secondary" onClick={fetchPdfs}>Refresh</button>
        {pdfs.length === 0 ? (
          <p>No PDFs uploaded yet.</p>
        ) : (
          <ul>
            {pdfs.map(p => (
              <li key={p.filename}>
                <a href={`http://localhost:5000${p.url}`} target="_blank" rel="noreferrer" download aria-label={`Open ${p.original_name || p.filename}`}>{p.original_name || p.filename}</a>
                <span className="pdf-meta"> — {(p.size/1024).toFixed(1)} KB</span>
              </li>
            ))}
          </ul>
        )}
        {uploading && (
          <div className="upload-progress" role="status" aria-live="polite">
            Uploading... {uploadProgress}%
            <div className="progress-bar" style={{width:'100%',background:'#eee',height:8,borderRadius:4,marginTop:6}}>
              <div style={{width:`${uploadProgress}%`,height:'100%',background:'#4caf50',borderRadius:4}} />
            </div>
          </div>
        )}
      </div>
    </main>
  );

  // Settings Section
  const renderSettings = () => (
    <main className="dashboard-main">
      <div className="dashboard-top-bar">
        <h2>Settings & Configuration</h2>
      </div>

      <div className="settings-container">
        <div className="settings-section">
          <h3>⚙️ General Settings</h3>
          <div className="settings-form">
            <div className="form-group">
              <label>Platform Name</label>
              <input type="text" defaultValue="KLU Learning Platform" />
            </div>
            <div className="form-group">
              <label>Support Email</label>
              <input type="email" defaultValue="support@klu.edu.in" />
            </div>
            <div className="form-group">
              <label>Maximum Upload Size (MB)</label>
              <input type="number" defaultValue="50" />
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>🔐 Security Settings</h3>
          <div className="settings-form">
            <div className="form-group checkbox">
              <input type="checkbox" id="2fa" defaultChecked />
              <label htmlFor="2fa">Enable Two-Factor Authentication</label>
            </div>
            <div className="form-group checkbox">
              <input type="checkbox" id="email-notifications" defaultChecked />
              <label htmlFor="email-notifications">Email Notifications for New Users</label>
            </div>
            <div className="form-group checkbox">
              <input type="checkbox" id="auto-backup" defaultChecked />
              <label htmlFor="auto-backup">Automatic Daily Backup</label>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3>📧 Email Configuration</h3>
          <div className="settings-form">
            <div className="form-group">
              <label>SMTP Server</label>
              <input type="text" defaultValue="smtp.gmail.com" />
            </div>
            <div className="form-group">
              <label>SMTP Port</label>
              <input type="number" defaultValue="587" />
            </div>
            <div className="form-group">
              <button className="btn-primary">Test Email Connection</button>
            </div>
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn-primary">Save Changes</button>
          <button className="btn-secondary">Reset to Default</button>
        </div>
      </div>
    </main>
  );

  // Registered Students Section
  const renderRegisteredStudents = () => (
    <RegisteredStudents />
  );

  // Render appropriate section
  const renderSection = () => {
    switch(activeSection) {
      case 'topics':
        return renderManageTopics();
      case 'users':
        return renderUsers();
      case 'reports':
        return renderReports();
      case 'settings':
        return renderSettings();
      case 'pdfs':
        return renderPdfs();
      case 'registered-students':
        return renderRegisteredStudents();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-info">
            <h1>🎛️ Admin Control Center</h1>
            <p className="header-subtitle">Manage your platform efficiently</p>
          </div>
          <div className="header-actions">
            <div className="welcome-section">
              <span className="admin-name">Welcome back, {adminName || 'Admin'}!</span>
              <span className="admin-status">Online & Ready</span>
            </div>
            <button className="btn-logout" onClick={onLogout}>
              ✕ Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-container">
        <div className="dashboard-sidebar">
          <nav className="sidebar-nav">
            <ul>
              <li>
                <button 
                  className={`nav-link ${activeSection === 'dashboard' ? 'active' : ''}`}
                  onClick={() => setActiveSection('dashboard')}
                >
                  📊 Dashboard
                </button>
              </li>
              <li>
                <button 
                  className={`nav-link ${activeSection === 'topics' ? 'active' : ''}`}
                  onClick={() => setActiveSection('topics')}
                >
                  📚 Manage Topics
                </button>
              </li>
              <li>
                <button 
                  className={`nav-link ${activeSection === 'users' ? 'active' : ''}`}
                  onClick={() => setActiveSection('users')}
                >
                  👥 Users
                </button>
              </li>
              <li>
                <button 
                  className={`nav-link ${activeSection === 'reports' ? 'active' : ''}`}
                  onClick={() => setActiveSection('reports')}
                >
                  📈 Reports
                </button>
              </li>
              <li>
                <button 
                  className={`nav-link ${activeSection === 'settings' ? 'active' : ''}`}
                  onClick={() => setActiveSection('settings')}
                >
                  ⚙️ Settings
                </button>
              </li>
              <li>
                <button 
                  className={`nav-link ${activeSection === 'registered-students' ? 'active' : ''}`}
                  onClick={() => setActiveSection('registered-students')}
                >
                  📋 Registered Students
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${activeSection === 'pdfs' ? 'active' : ''}`}
                  onClick={() => { setActiveSection('pdfs'); fetchPdfs(); }}
                >
                  📄 PDFs
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {renderSection()}
      </div>

      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Topic</h2>
            <form onSubmit={handleAddTopic}>
              <div className="form-group">
                <label>Topic Title *</label>
                <input
                  type="text"
                  value={newTopic.title}
                  onChange={(e) => setNewTopic({...newTopic, title: e.target.value})}
                  placeholder="Enter topic title"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description *</label>
                <textarea
                  value={newTopic.description}
                  onChange={(e) => setNewTopic({...newTopic, description: e.target.value})}
                  placeholder="Enter topic description"
                  rows="4"
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label>Instructor Name *</label>
                <input
                  type="text"
                  value={newTopic.instructor}
                  onChange={(e) => setNewTopic({...newTopic, instructor: e.target.value})}
                  placeholder="Enter instructor name"
                  required
                />
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit-modal">
                  Add Topic
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
