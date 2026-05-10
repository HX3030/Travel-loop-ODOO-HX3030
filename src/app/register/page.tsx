'use client';

import Link from "next/link";
import { useState } from "react";
import { registerUser } from "@/app/actions/auth";
import "./page.css";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const result = await registerUser(formData);
    if (result?.error) {
      setError(typeof result.error === 'string' ? result.error : 'Registration failed.');
      setLoading(false);
    } else if (result?.success) {
      window.location.href = '/';
    }
  }

  return (
    <div className="auth-container auth-container--wide">
      <div className="auth-card glass-panel">
        <div className="auth-logo">
          <div className="logo-circle"><span>+</span></div>
          <p className="text-muted" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>Upload Photo</p>
        </div>

        <h2>Create Account</h2>
        <p className="text-muted" style={{ marginBottom: '2rem' }}>Join Traveloop to start planning your trips</p>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form register-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="reg-firstName">First Name</label>
              <input id="reg-firstName" type="text" name="firstName" className="input-field" placeholder="First Name" required />
            </div>
            <div className="form-group">
              <label htmlFor="reg-lastName">Last Name</label>
              <input id="reg-lastName" type="text" name="lastName" className="input-field" placeholder="Last Name" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="reg-email">Email Address</label>
              <input id="reg-email" type="email" name="email" className="input-field" placeholder="you@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="reg-phone">Phone Number</label>
              <input id="reg-phone" type="tel" name="phone" className="input-field" placeholder="+91 000 000 0000" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="reg-password">Password</label>
              <input id="reg-password" type="password" name="password" className="input-field" placeholder="Min 6 characters" required />
            </div>
            <div className="form-group">
              <label htmlFor="reg-city">City</label>
              <input id="reg-city" type="text" name="city" className="input-field" placeholder="Your city" />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="reg-country">Country</label>
            <input id="reg-country" type="text" name="country" className="input-field" placeholder="Your country" />
          </div>
          <div className="form-group">
            <label htmlFor="reg-info">Additional Information</label>
            <textarea id="reg-info" name="additionalInfo" className="input-field" placeholder="Tell us about your travel preferences..." rows={3}></textarea>
          </div>
          <button type="submit" className="btn-primary auth-btn" disabled={loading}>
            {loading ? 'Registering...' : 'Register Users'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link href="/login" className="auth-link">Login here</Link>
        </p>
      </div>
    </div>
  );
}
