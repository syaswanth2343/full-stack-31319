import React, { useState, useEffect } from 'react';
import './StudentDashboard.css';

function StudentDashboard({ onLogout, studentName }) {
  const getHistory = () => {
    try {
      const storageKey = `student_history_${studentName}`;
      const savedHistory = JSON.parse(localStorage.getItem(storageKey));
      return {
        saved: (savedHistory && savedHistory.savedTopics) || [],
        wishlist: (savedHistory && savedHistory.wishlistTopics) || []
      };
    } catch (e) {
      console.error('getHistory error:', e);
      return { saved: [], wishlist: [] };
    }
  };

  const [topics] = useState([
    { id: 1, title: 'React Basics', description: 'Learn React fundamentals', instructor: 'John Doe', level: 'Beginner' },
    { id: 2, title: 'JavaScript Advanced', description: 'Advanced JS concepts', instructor: 'Jane Smith', level: 'Advanced' },
    { id: 3, title: 'Web Design', description: 'UI/UX Design principles', instructor: 'Mike Johnson', level: 'Intermediate' },
    { id: 4, title: 'Node.js Basics', description: 'Backend development with Node.js', instructor: 'Sarah Lee', level: 'Beginner' },
    { id: 5, title: 'Database Design', description: 'SQL and NoSQL databases', instructor: 'Tom Brown', level: 'Intermediate' },
  ]);

  const initialHistory = getHistory();
  const [savedTopics, setSavedTopics] = useState(() => initialHistory.saved);
  const [wishlistTopics, setWishlistTopics] = useState(() => initialHistory.wishlist);
  const [enrolledTopics, setEnrolledTopics] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [showHistoryPopup, setShowHistoryPopup] = useState(() => (initialHistory.saved && initialHistory.saved.length > 0) || (initialHistory.wishlist && initialHistory.wishlist.length > 0));
  const previousSavedTopics = initialHistory.saved;
  const previousWishlistTopics = initialHistory.wishlist;

  // PDFs list for students to download
  const [pdfs, setPdfs] = useState([]);
  const fetchPdfs = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/pdfs');
      const list = await res.json();
      setPdfs(list);
    } catch (err) {
      console.error('fetchPdfs error', err);
    }
  };

  useEffect(() => {
    if (activeTab === 'pdfs' && pdfs.length === 0) fetchPdfs();
  }, [activeTab]);

  // Load student history from localStorage on component mount
  

  // Save student history to localStorage whenever it changes
  useEffect(() => {
    const studentEmail = studentName;
    const storageKey = `student_history_${studentEmail}`;
    const historyData = {
      savedTopics,
      wishlistTopics,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem(storageKey, JSON.stringify(historyData));
  }, [savedTopics, wishlistTopics, studentName]);

  const handleSaveTopic = (topicId) => {
    if (savedTopics.includes(topicId)) {
      setSavedTopics(savedTopics.filter(id => id !== topicId));
    } else {
      setSavedTopics([...savedTopics, topicId]);
    }
  };

  const handleAddToWishlist = (topicId) => {
    if (wishlistTopics.includes(topicId)) {
      setWishlistTopics(wishlistTopics.filter(id => id !== topicId));
    } else {
      setWishlistTopics([...wishlistTopics, topicId]);
    }
  };

  const handleEnrollCourse = (topicId) => {
    if (!enrolledTopics.includes(topicId)) {
      setEnrolledTopics([...enrolledTopics, topicId]);
      alert('Successfully enrolled in course!');
    } else {
      alert('You are already enrolled in this course.');
    }
  };

  const getDisplayTopics = () => {
    if (activeTab === 'saved') {
      return topics.filter(t => savedTopics.includes(t.id));
    } else if (activeTab === 'wishlist') {
      return topics.filter(t => wishlistTopics.includes(t.id));
    } else if (activeTab === 'courses') {
      return topics.filter(t => enrolledTopics.includes(t.id));
    }
    return topics;
  };

  const displayTopics = getDisplayTopics();

  const handleRestoreHistory = () => {
    setSavedTopics(previousSavedTopics);
    setWishlistTopics(previousWishlistTopics);
    setShowHistoryPopup(false);
  };

  const handleClearHistory = () => {
    const studentEmail = studentName;
    const storageKey = `student_history_${studentEmail}`;
    localStorage.removeItem(storageKey);
    setShowHistoryPopup(false);
  };

  return (
    <div className="student-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-info">
            <h1>📚 Learning Center</h1>
            <p className="header-subtitle">Explore and learn new skills</p>
          </div>
          <div className="header-actions">
            <div className="welcome-section">
              <span className="student-name">Welcome, {studentName || 'Student'}!</span>
              <span className="student-status">Learner Mode</span>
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
                <a 
                  href="#" 
                  className={`nav-link ${activeTab === 'all' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setActiveTab('all'); }}
                >
                  📖 All Topics
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className={`nav-link ${activeTab === 'saved' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setActiveTab('saved'); }}
                >
                  📌 Saved ({savedTopics.length})
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className={`nav-link ${activeTab === 'wishlist' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setActiveTab('wishlist'); }}
                >
                  ❤️ Wishlist ({wishlistTopics.length})
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className={`nav-link ${activeTab === 'courses' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setActiveTab('courses'); }}
                >
                  ✓ My Courses ({enrolledTopics.length})
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className={`nav-link ${activeTab === 'profile' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setActiveTab('profile'); }}
                >
                  👤 Profile
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className={`nav-link ${activeTab === 'settings' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setActiveTab('settings'); }}
                >
                  ⚙️ Settings
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className={`nav-link ${activeTab === 'pdfs' ? 'active' : ''}`}
                  onClick={(e) => { e.preventDefault(); setActiveTab('pdfs'); }}
                >
                  📄 PDFs
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <main className="dashboard-main">
          <div className="dashboard-top-bar">
            <h2>
              {activeTab === 'all' && 'All Available Topics'}
              {activeTab === 'saved' && 'Saved Topics'}
              {activeTab === 'wishlist' && 'Wishlist'}
              {activeTab === 'courses' && 'My Enrolled Courses'}
              {activeTab === 'profile' && 'My Profile'}
              {activeTab === 'settings' && 'Settings'}
            </h2>
            {(activeTab === 'all' || activeTab === 'saved' || activeTab === 'wishlist' || activeTab === 'courses') && (
              <span className="topics-count">{displayTopics.length} item(s)</span>
            )}
          </div>

          {(activeTab === 'all' || activeTab === 'saved' || activeTab === 'wishlist' || activeTab === 'courses') && (
            <>
              {displayTopics.length > 0 ? (
                <div className="topics-grid">
                  {displayTopics.map(topic => (
                    <div key={topic.id} className="topic-card">
                      <div className="topic-badge">{topic.level}</div>
                      
                      <h3>{topic.title}</h3>
                      <p className="topic-description">{topic.description}</p>
                      
                      <div className="topic-meta">
                        <span className="instructor">👨‍🏫 {topic.instructor}</span>
                      </div>

                      <div className="topic-actions">
                        <button 
                          className={`btn-action save-btn ${savedTopics.includes(topic.id) ? 'active' : ''}`}
                          onClick={() => handleSaveTopic(topic.id)}
                          title="Save for later"
                        >
                          📌 {savedTopics.includes(topic.id) ? 'Saved' : 'Save'}
                        </button>
                        
                        <button 
                          className={`btn-action wishlist-btn ${wishlistTopics.includes(topic.id) ? 'active' : ''}`}
                          onClick={() => handleAddToWishlist(topic.id)}
                          title="Add to wishlist"
                        >
                          ❤️ {wishlistTopics.includes(topic.id) ? 'Added' : 'Wish'}
                        </button>
                      </div>

                      <button className="btn-enroll" onClick={() => handleEnrollCourse(topic.id)}>
                        {enrolledTopics.includes(topic.id) ? '✓ Enrolled' : 'Enroll Now'}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No items found in this section.</p>
                  {activeTab !== 'all' && (
                    <button 
                      className="btn-back-to-all"
                      onClick={() => setActiveTab('all')}
                    >
                      Browse All Topics
                    </button>
                  )}
                </div>
              )}
            </>
          )}

          {activeTab === 'profile' && (
            <div className="profile-section">
              <div className="profile-header">
                <div className="profile-avatar">👤</div>
                <div className="profile-info">
                  <h3>{studentName || 'Student'}</h3>
                  <p className="profile-email">{studentName}@klu.edu.in</p>
                </div>
              </div>

              <div className="profile-stats">
                <div className="stat-box">
                  <div className="stat-value">{enrolledTopics.length}</div>
                  <div className="stat-label">Enrolled Courses</div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">{savedTopics.length}</div>
                  <div className="stat-label">Saved Topics</div>
                </div>
                <div className="stat-box">
                  <div className="stat-value">{wishlistTopics.length}</div>
                  <div className="stat-label">Wishlist Items</div>
                </div>
              </div>

              <div className="profile-details">
                <div className="detail-section">
                  <h4>📋 Account Information</h4>
                  <div className="detail-row">
                    <label>Name:</label>
                    <span>{studentName}</span>
                  </div>
                  <div className="detail-row">
                    <label>Email:</label>
                    <span>{studentName}@klu.edu.in</span>
                  </div>
                  <div className="detail-row">
                    <label>Member Since:</label>
                    <span>January 2024</span>
                  </div>
                  <div className="detail-row">
                    <label>Status:</label>
                    <span className="status-active">✓ Active</span>
                  </div>
                </div>

                <div className="detail-section">
                  <h4>🎓 Learning Progress</h4>
                  <div className="progress-item">
                    <span className="progress-label">Courses Completed: 3/12</span>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width: '25%'}}></div>
                    </div>
                  </div>
                  <div className="progress-item">
                    <span className="progress-label">Average Rating: 4.5/5</span>
                    <div className="rating">⭐⭐⭐⭐☆</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="settings-section">
              <div className="settings-group">
                <h3>⚙️ General Settings</h3>
                <div className="setting-item">
                  <div className="setting-label">
                    <h4>Email Notifications</h4>
                    <p>Receive course updates and announcements</p>
                  </div>
                  <input type="checkbox" className="toggle-switch" defaultChecked />
                </div>
                <div className="setting-item">
                  <div className="setting-label">
                    <h4>Marketing Emails</h4>
                    <p>Receive promotional offers and new course alerts</p>
                  </div>
                  <input type="checkbox" className="toggle-switch" defaultChecked={false} />
                </div>
              </div>

              <div className="settings-group">
                <h3>🔐 Privacy & Security</h3>
                <div className="setting-item">
                  <div className="setting-label">
                    <h4>Profile Visibility</h4>
                    <p>Allow other students to see your profile</p>
                  </div>
                  <input type="checkbox" className="toggle-switch" defaultChecked />
                </div>
                <div className="setting-item">
                  <div className="setting-label">
                    <h4>Show Progress Publicly</h4>
                    <p>Display your course progress on your profile</p>
                  </div>
                  <input type="checkbox" className="toggle-switch" defaultChecked={false} />
                </div>
              </div>

              <div className="settings-group">
                <h3>📱 Preferences</h3>
                <div className="setting-item">
                  <div className="setting-label">
                    <h4>Learning Pace</h4>
                    <p>How many hours per week do you intend to study?</p>
                  </div>
                  <select className="settings-select">
                    <option>Less than 5 hours</option>
                    <option>5-10 hours</option>
                    <option>10-15 hours</option>
                    <option>More than 15 hours</option>
                  </select>
                </div>
                <div className="setting-item">
                  <div className="setting-label">
                    <h4>Preferred Learning Style</h4>
                    <p>Choose your preferred learning method</p>
                  </div>
                  <select className="settings-select">
                    <option>Video & Text</option>
                    <option>Video Only</option>
                    <option>Text Only</option>
                    <option>Interactive Exercises</option>
                  </select>
                </div>
              </div>

              <div className="settings-actions">
                <button className="btn-save">💾 Save Changes</button>
                <button className="btn-reset">↻ Reset to Default</button>
              </div>
            </div>
          )}

          {activeTab === 'pdfs' && (
            <div className="pdfs-section">
              <h3>Available PDFs</h3>
              {pdfs.length === 0 ? (
                <p>No PDFs available.</p>
              ) : (
                <ul>
                  {pdfs.map(p => (
                    <li key={p.filename}>
                      <a href={`http://localhost:5000${p.url}`} target="_blank" rel="noreferrer" download aria-label={`Download ${p.original_name || p.filename}`}>{p.original_name || p.filename}</a>
                      <span className="pdf-meta"> — {(p.size/1024).toFixed(1)} KB</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </main>
      </div>

      {showHistoryPopup && (
        <div className="history-popup-overlay" onClick={() => setShowHistoryPopup(false)}>
          <div className="history-popup" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setShowHistoryPopup(false)}>✕</button>
            
            <div className="popup-icon">📚</div>
            <h2>Welcome Back!</h2>
            <p>We found your previous activity from {studentName}.</p>

            <div className="history-summary">
              <div className="history-item">
                <span className="history-icon">📌</span>
                <div>
                  <strong>{previousSavedTopics.length}</strong>
                  <p>Topics you saved</p>
                </div>
              </div>
              <div className="history-item">
                <span className="history-icon">❤️</span>
                <div>
                  <strong>{previousWishlistTopics.length}</strong>
                  <p>Items in wishlist</p>
                </div>
              </div>
            </div>

            {(previousSavedTopics.length > 0 || previousWishlistTopics.length > 0) && (
              <div className="history-details">
                {previousSavedTopics.length > 0 && (
                  <div className="history-detail-section">
                    <h4>📌 Saved Topics ({previousSavedTopics.length})</h4>
                    <ul>
                      {previousSavedTopics.map(topicId => {
                        const topic = topics.find(t => t.id === topicId);
                        return (
                          <li key={topicId}>
                            {topic ? topic.title : `Topic ${topicId}`}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
                
                {previousWishlistTopics.length > 0 && (
                  <div className="history-detail-section">
                    <h4>❤️ Wishlist Items ({previousWishlistTopics.length})</h4>
                    <ul>
                      {previousWishlistTopics.map(topicId => {
                        const topic = topics.find(t => t.id === topicId);
                        return (
                          <li key={topicId}>
                            {topic ? topic.title : `Topic ${topicId}`}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )}

            <div className="popup-actions">
              <button 
                className="btn-restore"
                onClick={handleRestoreHistory}
              >
                ✓ Restore My History
              </button>
              <button 
                className="btn-skip"
                onClick={() => setShowHistoryPopup(false)}
              >
                Skip
              </button>
              <button 
                className="btn-clear"
                onClick={handleClearHistory}
              >
                Clear History
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;
