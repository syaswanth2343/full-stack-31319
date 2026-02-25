import React, { useState } from 'react';
import ForgotPassword from './ForgotPassword';
import CaptchaVerification from '../components/CaptchaVerification';
import StudentDashboard from './StudentDashboard';
import './StudentForm.css';

function StudentForm({ onBack, initialTab = 'signup' }) {
  const [isSignUp, setIsSignUp] = useState(initialTab === 'signup');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    linkedinProfile: '',
    state: '',
    password: '',
    confirmPassword: '',
    verificationCode: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.phoneNumber.replace(/\D/g, ''))) {
      newErrors.phoneNumber = 'Phone number must be 10 digits';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.linkedinProfile.trim()) {
      newErrors.linkedinProfile = 'LinkedIn profile is required';
    } else if (!/^https?:\/\/(www\.)?linkedin\.com/.test(formData.linkedinProfile)) {
      newErrors.linkedinProfile = 'Invalid LinkedIn URL';
    }

    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }

    if (isSignUp) {
      if (!formData.password.trim()) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters';
      }

      if (!formData.confirmPassword.trim()) {
        newErrors.confirmPassword = 'Please confirm password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isSignUp) {
      // Sign up validation
      if (validateForm()) {
        console.log('Sign up submitted:', formData);
        
        // Save student registration to localStorage
        const studentsKey = 'registered_students';
        const existingStudents = JSON.parse(localStorage.getItem(studentsKey)) || [];
        
        const newStudent = {
          id: Date.now(),
          name: formData.name,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          linkedinProfile: formData.linkedinProfile,
          state: formData.state,
          registeredDate: new Date().toLocaleDateString(),
          registeredTime: new Date().toLocaleTimeString()
        };
        
        existingStudents.push(newStudent);
        localStorage.setItem(studentsKey, JSON.stringify(existingStudents));
        
        setSubmitted(true);
      }
    } else {
      // Sign in validation
      const signInErrors = {};
      if (!formData.email.trim()) {
        signInErrors.email = 'Email is required';
      }
      if (!formData.password.trim()) {
        signInErrors.password = 'Password is required';
      }
      if (!captchaVerified) {
        signInErrors.captcha = 'Please verify the CAPTCHA';
      }

      if (Object.keys(signInErrors).length === 0) {
        // Simulate authentication
        console.log('Sign in submitted:', formData);
        setStudentName(formData.email); // Pass full email for history tracking
        setIsLoggedIn(true);
      } else {
        setErrors(signInErrors);
      }
    }
  };

  if (isLoggedIn) {
    return <StudentDashboard onLogout={() => {
      setIsLoggedIn(false);
      setStudentName('');
      setCaptchaVerified(false);
      setFormData({ ...formData, password: '', email: '' });
    }} studentName={studentName} />;
  }

  if (submitted) {
    return (
      <div className="student-form-container">
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Welcome, {formData.name}!</h2>
          <p>Your registration was successful.</p>
          <p className="email-sent">Verification email has been sent to {formData.email}</p>
          
          <div className="registration-details">
            <h3>Your Registration Details</h3>
            <div className="details-grid">
              <div className="detail-item">
                <label>Name:</label>
                <span>{formData.name}</span>
              </div>
              <div className="detail-item">
                <label>Email:</label>
                <span>{formData.email}</span>
              </div>
              <div className="detail-item">
                <label>Phone:</label>
                <span>{formData.phoneNumber}</span>
              </div>
              <div className="detail-item">
                <label>State:</label>
                <span>{formData.state}</span>
              </div>
              <div className="detail-item">
                <label>LinkedIn Profile:</label>
                <span className="linkedin-link">
                  <a href={formData.linkedinProfile} target="_blank" rel="noopener noreferrer">
                    View Profile →
                  </a>
                </span>
              </div>
            </div>
          </div>

          <div className="button-group">
            <button className="btn-primary" onClick={() => setIsSignUp(false)}>
              Sign In Now
            </button>
            <button className="btn-secondary" onClick={onBack}>
              Back to Role Selection
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showForgotPassword) {
    return <ForgotPassword onBack={() => setShowForgotPassword(false)} />;
  }

  return (
    <div className="student-form-container">
      <div className="form-wrapper">
        <div className="form-header">
          <button className="btn-back" onClick={onBack} title="Back to role selection">← Back</button>
          <h1 className="form-title">Student Portal</h1>
        </div>
        
        <div className="form-tabs">
          <button
            className={`tab ${isSignUp ? 'active' : ''}`}
            onClick={() => setIsSignUp(true)}
          >
            <span className="tab-icon">✍</span>
            <span>Create Account</span>
          </button>
          <button
            className={`tab ${!isSignUp ? 'active' : ''}`}
            onClick={() => setIsSignUp(false)}
          >
            <span className="tab-icon">🔓</span>
            <span>Sign In</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="student-form">
          <div className="form-intro">
            {isSignUp ? (
              <p>Join our student community and get started in minutes</p>
            ) : (
              <p>Welcome back! Sign in to your account</p>
            )}
          </div>

          {/* Common fields */}
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          {isSignUp ? (
            <>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number *</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="Enter your 10-digit phone number"
                  className={errors.phoneNumber ? 'error' : ''}
                />
                {errors.phoneNumber && <span className="error-text">{errors.phoneNumber}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="linkedinProfile">LinkedIn Profile *</label>
                <input
                  type="url"
                  id="linkedinProfile"
                  name="linkedinProfile"
                  value={formData.linkedinProfile}
                  onChange={handleInputChange}
                  placeholder="https://linkedin.com/in/yourprofile"
                  className={errors.linkedinProfile ? 'error' : ''}
                />
                {errors.linkedinProfile && <span className="error-text">{errors.linkedinProfile}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="state">State *</label>
                <select
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className={errors.state ? 'error' : ''}
                >
                  <option value="">Select your state</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Arunachal Pradesh">Arunachal Pradesh</option>
                  <option value="Assam">Assam</option>
                  <option value="Bihar">Bihar</option>
                  <option value="Chhattisgarh">Chhattisgarh</option>
                  <option value="Goa">Goa</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Haryana">Haryana</option>
                  <option value="Himachal Pradesh">Himachal Pradesh</option>
                  <option value="Jharkhand">Jharkhand</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Madhya Pradesh">Madhya Pradesh</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Manipur">Manipur</option>
                  <option value="Meghalaya">Meghalaya</option>
                  <option value="Mizoram">Mizoram</option>
                  <option value="Nagaland">Nagaland</option>
                  <option value="Odisha">Odisha</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Sikkim">Sikkim</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Telangana">Telangana</option>
                  <option value="Tripura">Tripura</option>
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Uttarakhand">Uttarakhand</option>
                  <option value="West Bengal">West Bengal</option>
                </select>
                {errors.state && <span className="error-text">{errors.state}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="password">Password *</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Create a strong password"
                  className={errors.password ? 'error' : ''}
                />
                {errors.password && <span className="error-text">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password *</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm your password"
                  className={errors.confirmPassword ? 'error' : ''}
                />
                {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
              </div>
            </>
          ) : (
            <>
              <div className="form-group">
                <label htmlFor="password">Password *</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  className={errors.password ? 'error' : ''}
                />
                {errors.password && <span className="error-text">{errors.password}</span>}
              </div>

              <div className="security-block security-only-widget">
                <div className="security-widget full-width">
                  <CaptchaVerification onVerify={setCaptchaVerified} />
                  {errors.captcha && <span className="error-text">{errors.captcha}</span>}
                </div>
              </div>

              <button type="button" className="btn-forgot-password" onClick={() => setShowForgotPassword(true)}>
                Forgot Password?
              </button>
            </>
          )}

          <button type="submit" className="btn-submit">
            <span className="btn-icon">{isSignUp ? '✓' : '→'}</span>
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>

          <div className="form-footer">
            {isSignUp ? (
              <p>Already have an account? <button type="button" className="link-btn" onClick={() => setIsSignUp(false)}>Sign In here</button></p>
            ) : (
              <p>Don't have an account? <button type="button" className="link-btn" onClick={() => setIsSignUp(true)}>Create one</button></p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentForm;
