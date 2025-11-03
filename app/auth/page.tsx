"use client";

import { useEffect, useState } from 'react';
import { Lock, Mail, User, Eye, EyeOff, Moon, Sun, ArrowLeft, Shield } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';
import { useRouter } from 'next/navigation';



export default function CryptofyAuth() {
  const [darkMode, setDarkMode] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const verifyIsDarkMode = () => {
          const mode = localStorage.getItem('darkMode');
  
          if (mode === 'true') {
              setDarkMode(true);
          } else {
              setDarkMode(false);
          }
      };
  
      useEffect(() => {
          verifyIsDarkMode();
      }, []);
  
      const changeMode = () => () => {
          localStorage.setItem('darkMode', (!darkMode).toString());
          setDarkMode(!darkMode);
      };

  const bgClass = darkMode 
    ? 'bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900' 
    : 'bg-gradient-to-br from-gray-50 via-white to-gray-100';
  
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-400' : 'text-gray-600';
  const cardBg = darkMode ? 'bg-gray-800/50' : 'bg-white';
  const inputBg = darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300';
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';

  const handleSubmit = async () => {
  setLoading(true);
  
  const isLoginOrRegister = isLogin ? '/users/login' : '/users/register';

  try {
    const response = await axios({
      method: "POST",
      url: `${process.env.NEXT_PUBLIC_API_URL}${isLoginOrRegister}`,
      data: formData
    });

    console.log('Response data:', response.data);

    // Si es registro exitoso, hacer login automático
    if (!isLogin && response.data.id) {
      const loginResponse = await axios({
        method: "POST",
        url: `${process.env.NEXT_PUBLIC_API_URL}/users/login`,
        data: formData
      });
      
      // Guardar datos del login en sessionStorage
      if (loginResponse.data.token) { //  CAMBIÉ access_token por token
        sessionStorage.setItem('userId', loginResponse.data.id);
        sessionStorage.setItem('token', loginResponse.data.token); //  CAMBIÉ access_token por token
        sessionStorage.setItem('userName', loginResponse.data.name);
        sessionStorage.setItem('userEmail', loginResponse.data.email);
        
      }
    } 
    // Si es login directo
    else if (isLogin && response.data.token) { //  CAMBIÉ access_token por token
      sessionStorage.setItem('userId', response.data.id);
      sessionStorage.setItem('token', response.data.token); //  CAMBIÉ access_token por token
      sessionStorage.setItem('userName', response.data.name);
      sessionStorage.setItem('userEmail', response.data.email);
      
    }

    setLoading(false);
    
    
    if (response.data.token) {
      router.push('/dashboard');
    }
    
    return response;
  } catch (error) {
    console.error('Error al iniciar sesión o registrarse:', error);
    setLoading(false);
    throw error;
  }
};

  const handleChange = (e: { target: { name: string; value: string; }; }) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleKeyPress = (e: { key: string; }) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 transition-all duration-500 ${bgClass} ${textClass}`}>
      {/* Floating background elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float animation-delay-1000"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <div className="text-center mt-5 mb-8 animate-fade-in">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Lock className="w-10 h-10 text-blue-600" />
            <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Cryptofy
            </span>
          </div>
          <p className={textSecondary}>
            {isLogin ? 'Bienvenido de nuevo' : 'Crea tu cuenta'}
          </p>
        </div>

        {/* Auth Card */}
        <div className={`${cardBg} backdrop-blur-xl rounded-2xl shadow-2xl border ${borderColor} p-8 animate-fade-in-up`}>
          {/* Toggle Dark Mode */}
          <div className="flex justify-end mb-6">
            <button 
              onClick={changeMode()}
              className={`p-2 rounded-lg transition-all hover:scale-110 ${
                darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

          {/* Tabs */}
          <div className="flex mb-8 bg-gray-100 dark:bg-gray-700/50 rounded-lg p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 px-4 rounded-md font-semibold transition-all ${
                isLogin 
                  ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' 
                  : `${textSecondary} hover:text-gray-900 dark:hover:text-white`
              }` }
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 px-4 rounded-md font-semibold transition-all ${
                !isLogin 
                  ? 'bg-white dark:bg-gray-600 shadow-md text-blue-600 dark:text-blue-400' 
                  : `${textSecondary} hover:text-gray-900 dark:hover:text-white`
              }`}
            >
              Registrarse
            </button>
          </div>

          {/* Form Fields */}
          <div className="space-y-5">
            {/* Name field - only for register */}
            {!isLogin && (
              <div className="animate-fade-in">
                <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>
                  Nombre completo
                </label>
                <div className="relative">
                  <User className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${textSecondary}`} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    placeholder="Juan Pérez"
                    className={`w-full pl-11 pr-4 py-3 ${inputBg} border rounded-lg ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                  />
                </div>
              </div>
            )}

            {/* Email field */}
            <div className="animate-fade-in animation-delay-100">
              <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${textSecondary}`} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  placeholder="tu@email.com"
                  className={`w-full pl-11 pr-4 py-3 ${inputBg} border rounded-lg ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                />
              </div>
            </div>

            {/* Password field */}
            <div className="animate-fade-in animation-delay-200">
              <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>
                Contraseña
              </label>
              <div className="relative">
                <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${textSecondary}`} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  placeholder="••••••••"
                  className={`w-full pl-11 pr-12 py-3 ${inputBg} border rounded-lg ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${textSecondary} hover:text-gray-700 dark:hover:text-gray-300 transition-colors`}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password - only for register */}
            {!isLogin && (
              <div className="animate-fade-in animation-delay-300">
                <label className={`block text-sm font-medium mb-2 ${textSecondary}`}>
                  Confirmar contraseña
                </label>
                <div className="relative">
                  <Lock className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${textSecondary}`} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    onKeyPress={handleKeyPress}
                    placeholder="••••••••"
                    className={`w-full pl-11 pr-4 py-3 ${inputBg} border rounded-lg ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                  />
                </div>
              </div>
            )}

            {/* Forgot password - only for login */}
            {isLogin && (
              <div className="flex justify-end">
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700 transition-colors">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            )}

            {/* Submit button */}
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all hover:scale-105 shadow-lg hover:shadow-xl mt-6"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Procesando...
                </span>
              ) : (
                isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'
              )}
            </button>
          </div>

          {/* Security notice */}
          {!isLogin && (
            <div className={`mt-6 p-4 ${darkMode ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200'} border rounded-lg animate-fade-in`}>
              <div className="flex items-start">
                <Shield className="w-5 h-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                <p className={`text-xs ${textSecondary}`}>
                  Tu contraseña será encriptada y tus claves se generarán de forma segura. 
                  Nunca compartiremos tu información.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Back to home */}
        <div className="text-center mt-6">
          <Link href="/" className={`inline-flex items-center ${textSecondary} hover:text-blue-600 transition-colors text-sm`}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al inicio
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-fade-in { animation: fade-in 0.6s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        
        .animation-delay-100 { animation-delay: 100ms; }
        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-300 { animation-delay: 300ms; }
        .animation-delay-1000 { animation-delay: 1000ms; }
      `}</style>
    </div>
  );
}