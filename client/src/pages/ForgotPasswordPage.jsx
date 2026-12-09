import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navigation, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email');
      return;
    }
    setSent(true);
    toast.success('Password reset instructions generated.');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-xl shadow-slate-200/50 text-center">
        <div className="w-12 h-12 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Navigation className="w-6 h-6" />
        </div>

        <h1 className="text-2xl font-black text-gray-900 mb-2">Reset Password</h1>
        <p className="text-xs text-gray-500 mb-6">
          Enter your registered email and we will send you recovery instructions.
        </p>

        {!sent ? (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="label">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10 text-sm"
                  required
                />
              </div>
            </div>

            <button type="submit" className="w-full btn-primary py-3 text-sm font-bold">
              Send Reset Link
            </button>
          </form>
        ) : (
          <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl mb-6">
            <CheckCircle2 className="w-8 h-8 text-teal-600 mx-auto mb-2" />
            <p className="text-xs font-semibold text-teal-900">
              If an account exists for {email}, a recovery link has been dispatched.
            </p>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-gray-100">
          <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-primary-600">
            <ArrowLeft className="w-4 h-4" /> Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
