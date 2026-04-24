import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Package } from 'lucide-react';
import api from '../services/api';

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isLogin, setIsLogin] = useState(location.state?.mode !== 'signup');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [mockOtp, setMockOtp] = useState('');
  const [countdown, setCountdown] = useState(20);
  const { login } = useAuth();

  useEffect(() => {
    let timer;
    if (step === 2 && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const handleSendOtp = async (e) => {
    if (e) e.preventDefault();
    setError('');
    
    // Frontend email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, isLogin });
      
      if (!isLogin) {
        // Sign Up Flow: Account created, now force user to login
        alert('Account created successfully! Please login to continue.');
        setIsLogin(true);
        setEmail('');
        setLoading(false);
        return;
      }

      // Login Flow
      setMockOtp(res.data.mockOtp);
      setStep(2);
      setCountdown(20);
      
      // Simulate receiving an SMS on the phone after a brief delay
      setTimeout(() => {
        alert(`📱 New Message\nYour Productr OTP is: ${res.data.mockOtp}\n(Mock SMS for testing)`);
      }, 500);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;
    if (!/^[0-9]*$/.test(value)) return;
    
    setError(''); // Clear error on typing
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Focus next input
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const otpString = otp.join('');
    const res = await login(email, otpString);
    if (res.success) {
      navigate('/');
    } else {
      setError(res.message || 'Please enter a valid OTP');
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-card-wrapper">
        <div className="login-card-inner">
          {/* Left side graphics */}
          <div className="login-graphics">
             {/* The image provided by user has logo and card baked in */}
          </div>

          {/* Right side form */}
          <div className="login-form-container">
            <div className="login-form-inner">
              <h2 className="login-title">
                {isLogin ? 'Login to your Productr Account' : 'Create a Productr Account'}
              </h2>
              
              {step === 1 ? (
                <form onSubmit={handleSendOtp} className="login-form">
                  <div className="form-group">
                    <label className="form-label">Email address</label>
                    <input
                      type="text"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="form-input"
                      placeholder="Enter your email address"
                      style={{ borderColor: error ? '#ef4444' : 'var(--border)' }}
                    />
                    {error && <div style={{color: '#ef4444', fontSize: '0.75rem', marginTop: '0.5rem'}}>{error}</div>}
                  </div>
                  <button type="submit" disabled={loading} className="btn-login">
                    {loading ? 'Wait...' : (isLogin ? 'Login' : 'Sign Up')}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="login-form">
                  <div className="form-group">
                    <label className="form-label">Enter OTP</label>
                    <div className="otp-container">
                      {otp.map((digit, index) => (
                        <input
                          key={index}
                          id={`otp-${index}`}
                          type="text"
                          maxLength="1"
                          value={digit}
                          onChange={(e) => handleOtpChange(index, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(index, e)}
                          className={`otp-input ${error ? 'otp-error' : ''}`}
                        />
                      ))}
                    </div>
                    {error && <div className="otp-error-text">{error}</div>}
                  </div>
                  <button type="submit" disabled={loading || otp.join('').length !== 6} className="btn-login">
                    {loading ? 'Verifying...' : 'Enter your OTP'}
                  </button>
                  
                  <div className="resend-text">
                    Didn't receive OTP ? {countdown > 0 ? (
                      <span style={{fontWeight: 600}}>Resend in {countdown}s</span>
                    ) : (
                      <button type="button" onClick={handleSendOtp} className="resend-btn">Resend</button>
                    )}
                  </div>
                </form>
              )}
            </div>

            {/* Signup/Login section at bottom */}
            {step === 1 && (
              <div className="signup-box-wrapper">
                <div className="signup-box">
                  {isLogin ? (
                    <>
                      Don't have a Productr Account <br/>
                      <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(false); }} className="signup-link">SignUp Here</a>
                    </>
                  ) : (
                    <>
                      Already have a Productr Account <br/>
                      <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(true); }} className="signup-link">Login Here</a>
                    </>
                  )}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
