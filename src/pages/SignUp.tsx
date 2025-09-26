
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff, ChevronDown, Mail, Lock, Phone, Loader2, CheckCircle, AlertCircle, User } from 'lucide-react';

const SignUp: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [countryCode, setCountryCode] = useState('+91');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [fieldTouched, setFieldTouched] = useState<{[key: string]: boolean}>({});
  const [step, setStep] = useState(1);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigate = useNavigate();

  const validateField = (field: string, value: string) => {
    switch (field) {
      case 'firstName':
        return !value ? 'First name is required' : value.length < 2 ? 'First name must be at least 2 characters' : '';
      case 'lastName':
        return !value ? 'Last name is required' : value.length < 2 ? 'Last name must be at least 2 characters' : '';
      case 'email':
        return !value ? 'Email is required' : !/\S+@\S+\.\S+/.test(value) ? 'Email is invalid' : '';
      case 'phone':
        return !value ? 'Phone number is required' : value.length < 10 ? 'Phone number must be at least 10 digits' : '';
      case 'password':
        return !value ? 'Password is required' : value.length < 8 ? 'Password must be at least 8 characters' : '';
      case 'confirmPassword':
        return !value ? 'Please confirm your password' : password !== value ? 'Passwords do not match' : '';
      default:
        return '';
    }
  };

  const handleFieldChange = (field: string, value: string) => {
    switch (field) {
      case 'firstName': setFirstName(value); break;
      case 'lastName': setLastName(value); break;
      case 'email': setEmail(value); break;
      case 'phone': setPhone(value); break;
      case 'password': setPassword(value); break;
      case 'confirmPassword': setConfirmPassword(value); break;
    }

    if (fieldTouched[field]) {
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  const handleFieldBlur = (field: string, value: string) => {
    setFieldTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, value);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const validateStep1 = () => {
    const fields = ['firstName', 'lastName', 'email', 'phone'];
    const newErrors: {[key: string]: string} = {};
    const newTouched: {[key: string]: boolean} = {};
    
    fields.forEach(field => {
      const value = field === 'firstName' ? firstName : field === 'lastName' ? lastName : field === 'email' ? email : phone;
      const error = validateField(field, value);
      if (error) newErrors[field] = error;
      newTouched[field] = true;
    });
    
    setErrors(newErrors);
    setFieldTouched(prev => ({ ...prev, ...newTouched }));
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const fields = ['password', 'confirmPassword'];
    const newErrors: {[key: string]: string} = {};
    const newTouched: {[key: string]: boolean} = {};
    
    fields.forEach(field => {
      const value = field === 'password' ? password : confirmPassword;
      const error = validateField(field, value);
      if (error) newErrors[field] = error;
      newTouched[field] = true;
    });

    if (!agreedToTerms) {
      newErrors.terms = 'You must agree to the terms and conditions';
    }
    
    setErrors(newErrors);
    setFieldTouched(prev => ({ ...prev, ...newTouched }));
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep2()) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      console.log('SignUp attempt with:', { firstName, lastName, email, phone, password });
      navigate('/');
    }, 2000);
  };

  const isFieldValid = (field: string, value: string) => {
    return fieldTouched[field] && !errors[field] && value;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -inset-10 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
          <div className="absolute top-40 right-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-40 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
        </div>
      </div>

      <div className="max-w-md w-full bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 relative z-10 border border-white/20 transition-all duration-300 hover:shadow-3xl">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg transform transition-transform duration-300 hover:scale-110">
            <span className="text-3xl font-bold text-white">⚕️</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Join GenMedi</h1>
          <p className="text-gray-600">Create your free account today</p>
          {/* Social Login Buttons */}
            <div className="space-y-3 mb-2 mt-6">
              
              <Button variant="outline" className="w-full flex items-center justify-center space-x-2 py-3 hover:bg-red-50 border-2 transition-all duration-200 transform hover:scale-105 hover:shadow-md">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span className="text-gray-700 font-medium">Sign up with Google</span>
              </Button>
            </div>

            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 text-gray-500 font-medium bgOrContinue">Or continue with email</span>
              </div>
            </div>
          
          {/* Progress Indicator */}
          <div className="flex items-center justify-center mt-2 space-x-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
              step >= 1 ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 text-gray-500'
            }`}>
              1
            </div>
            <div className={`w-12 h-1 rounded transition-all duration-300 ${step >= 2 ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
              step >= 2 ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-200 text-gray-500'
            }`}>
              2
            </div>
          </div>
        </div>

        {step === 1 ? (
          <>
            {/* Step 1 Form */}
            <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-5">
              <div className="flex space-x-3">
                <div className="flex-1">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      type="text"
                      placeholder="First name"
                      value={firstName}
                      onChange={(e) => handleFieldChange('firstName', e.target.value)}
                      onBlur={(e) => handleFieldBlur('firstName', e.target.value)}
                      className={`w-full pl-12 pr-10 py-3 border-2 transition-all duration-200 focus:ring-4 focus:ring-blue-500/20 ${
                        errors.firstName 
                          ? 'border-red-500 focus:border-red-500' 
                          : isFieldValid('firstName', firstName)
                          ? 'border-green-500 focus:border-green-500' 
                          : 'border-gray-300 focus:border-blue-500'
                      }`}
                    />
                    {isFieldValid('firstName', firstName) && (
                      <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                    )}
                    {errors.firstName && (
                      <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 w-5 h-5" />
                    )}
                  </div>
                  {errors.firstName && <p className="text-red-500 text-xs mt-1 animate-fade-in">{errors.firstName}</p>}
                </div>
                
                <div className="flex-1">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      type="text"
                      placeholder="Last name"
                      value={lastName}
                      onChange={(e) => handleFieldChange('lastName', e.target.value)}
                      onBlur={(e) => handleFieldBlur('lastName', e.target.value)}
                      className={`w-full pl-12 pr-10 py-3 border-2 transition-all duration-200 focus:ring-4 focus:ring-blue-500/20 ${
                        errors.lastName 
                          ? 'border-red-500 focus:border-red-500' 
                          : isFieldValid('lastName', lastName)
                          ? 'border-green-500 focus:border-green-500' 
                          : 'border-gray-300 focus:border-blue-500'
                      }`}
                    />
                    {isFieldValid('lastName', lastName) && (
                      <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                    )}
                    {errors.lastName && (
                      <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 w-5 h-5" />
                    )}
                  </div>
                  {errors.lastName && <p className="text-red-500 text-xs mt-1 animate-fade-in">{errors.lastName}</p>}
                </div>
              </div>

              <div>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="email"
                    placeholder="Enter your work email"
                    value={email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    onBlur={(e) => handleFieldBlur('email', e.target.value)}
                    className={`w-full pl-12 pr-10 py-3 border-2 transition-all duration-200 focus:ring-4 focus:ring-blue-500/20 ${
                      errors.email 
                        ? 'border-red-500 focus:border-red-500' 
                        : isFieldValid('email', email)
                        ? 'border-green-500 focus:border-green-500' 
                        : 'border-gray-300 focus:border-blue-500'
                    }`}
                  />
                  {isFieldValid('email', email) && (
                    <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                  )}
                  {errors.email && (
                    <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 w-5 h-5" />
                  )}
                </div>
                {errors.email && <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.email}</p>}
              </div>

              <div className="flex space-x-2">
                <div className="relative">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="appearance-none bg-white border-2 border-gray-300 rounded-lg py-2 pl-3 pr-8 text-sm focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 hover:border-blue-400"
                  >
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+86">🇨🇳 +86</option>
                    <option value="+81">🇯🇵 +81</option>
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
                <div className="relative flex-1">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="tel"
                    placeholder="Enter phone number"
                    value={phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    onBlur={(e) => handleFieldBlur('phone', e.target.value)}
                    className={`flex-1 pl-12 pr-10 py-3 border-2 transition-all duration-200 focus:ring-4 focus:ring-blue-500/20 ${
                      errors.phone 
                        ? 'border-red-500 focus:border-red-500' 
                        : isFieldValid('phone', phone)
                        ? 'border-green-500 focus:border-green-500' 
                        : 'border-gray-300 focus:border-blue-500'
                    }`}
                  />
                  {isFieldValid('phone', phone) && (
                    <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
                  )}
                  {errors.phone && (
                    <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 w-5 h-5" />
                  )}
                </div>
              </div>
              {errors.phone && <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.phone}</p>}

              <Button 
                type="submit" 
                className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-blue-600 hover:to-indigo-700 text-white py-3 font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 hover:shadow-xl"
              >
                Continue
              </Button>
            </form>
          </>
        ) : (
          /* Step 2 Form */
          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Create password (8+ characters)"
                  value={password}
                  onChange={(e) => handleFieldChange('password', e.target.value)}
                  onBlur={(e) => handleFieldBlur('password', e.target.value)}
                  className={`w-full pl-12 pr-20 py-3 border-2 transition-all duration-200 focus:ring-4 focus:ring-blue-500/20 ${
                    errors.password 
                      ? 'border-red-500 focus:border-red-500' 
                      : isFieldValid('password', password)
                      ? 'border-green-500 focus:border-green-500' 
                      : 'border-gray-300 focus:border-blue-500'
                  }`}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                  {isFieldValid('password', password) && <CheckCircle className="text-green-500 w-5 h-5" />}
                  {errors.password && <AlertCircle className="text-red-500 w-5 h-5" />}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.password}</p>}
            </div>

            <div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => handleFieldChange('confirmPassword', e.target.value)}
                  onBlur={(e) => handleFieldBlur('confirmPassword', e.target.value)}
                  className={`w-full pl-12 pr-20 py-3 border-2 transition-all duration-200 focus:ring-4 focus:ring-blue-500/20 ${
                    errors.confirmPassword 
                      ? 'border-red-500 focus:border-red-500' 
                      : isFieldValid('confirmPassword', confirmPassword)
                      ? 'border-green-500 focus:border-green-500' 
                      : 'border-gray-300 focus:border-blue-500'
                  }`}
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
                  {isFieldValid('confirmPassword', confirmPassword) && <CheckCircle className="text-green-500 w-5 h-5" />}
                  {errors.confirmPassword && <AlertCircle className="text-red-500 w-5 h-5" />}
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.confirmPassword}</p>}
            </div>

            <div className="text-sm text-gray-600 bg-blue-50 p-4 rounded-lg border border-blue-200">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => {
                    setAgreedToTerms(e.target.checked);
                    if (errors.terms) setErrors(prev => ({ ...prev, terms: '' }));
                  }}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-1 transition-colors duration-200"
                />
                <div>
                  {/* <p className="mb-2">By creating an account, you agree to our:</p> */}
                  <div className="space-x-4">
                    <Link to="/privacy" className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors duration-200">Privacy Policy</Link>
                    <Link to="/terms" className="text-blue-600 hover:text-blue-700 font-medium hover:underline transition-colors duration-200">Terms of Service</Link>
                  </div>
                </div>
              </label>
              {errors.terms && <p className="text-red-500 text-sm mt-2 animate-fade-in">{errors.terms}</p>}
            </div>

            <div className="flex space-x-3">
              <Button 
                type="button"
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1 py-3 border-2 hover:bg-gray-50 transition-all duration-200"
              >
                Back
              </Button>
              <Button 
                type="submit" 
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-blue-600 hover:to-indigo-700 text-white py-3 font-semibold rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105 hover:shadow-xl disabled:transform-none disabled:hover:scale-100"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  'Create Account'
                )}
              </Button>
            </div>
          </form>
        )}

        <div className="mt-6 text-center">
          <span className="text-gray-600">Already have an account? </span>
          <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline transition-colors duration-200">
            Sign in here
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default SignUp;
