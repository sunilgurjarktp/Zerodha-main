import React, { useState } from 'react';

function Signup() {
    const [mobileNumber, setMobileNumber] = useState('');
    const [error, setError] = useState(false);

    const handleInputChange = (e) => {
        // Strip out non-numeric characters in real-time
        const value = e.target.value.replace(/[^0-9]/g, '');
        setMobileNumber(value);
        if (error) setError(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Validate if exactly 10 digits
        if (mobileNumber.length !== 10) {
            setError(true);
        } else {
            setError(false);
            alert(`OTP sent successfully to +91 ${mobileNumber}!`);
            // In a real app, you'd trigger a router push to the OTP verification component here
        }
    };

    return (
        <div className="signup-container">
            <h1 className="title">Signup now</h1>
            <p className="subtitle">Or <a href="#track">track your existing application</a></p>

            <form onSubmit={handleSubmit} className="signup-form">
                <div className={`input-group ${error ? 'error-border' : ''}`}>
                    <span className="prefix">+91</span>
                    <input 
                        type="tel" 
                        placeholder="Mobile number" 
                        maxLength="10" 
                        autoComplete="off"
                        value={mobileNumber}
                        onChange={handleInputChange}
                        autoFocus
                    />
                </div>
                {error && <div className="error-message">Please enter a valid 10-digit mobile number.</div>}
                
                <button type="submit" className="submit-btn">Continue</button>
            </form>

            <p className="footer-text">
                You will receive an OTP on your number.<br />
                By proceeding, you agree to the Terms & Conditions.
            </p>
        </div>
    );
}

export default Signup;

