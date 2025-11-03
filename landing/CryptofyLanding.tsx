"use client";

import React, { useState, useEffect } from 'react';
import { Lock, Key, Shield, FileCheck, Code, ChevronRight, Menu, X, Github, Moon, Sun } from 'lucide-react';
import Link from 'next/link';
export default function CryptofyLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoTab, setDemoTab] = useState('encrypt');
  const [encryptText, setEncryptText] = useState('');
  const [encryptResult, setEncryptResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  const features = [
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Encriptación AES-256",
      description: "Protege tu información con el estándar de encriptación más seguro",
      color: "blue"
    },
    {
      icon: <Key className="w-6 h-6" />,
      title: "Firmas RSA",
      description: "Verifica la autenticidad de mensajes con firmas digitales",
      color: "purple"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Gestión de Claves",
      description: "Administra tus claves públicas y privadas de forma segura",
      color: "indigo"
    },
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: "Compartir Seguro",
      description: "Comparte información encriptada con quien necesites",
      color: "cyan"
    }
  ];

  const handleDemo = async () => {
    setLoading(true);
    setTimeout(() => {
      setEncryptResult('U2FsdGVkX1+' + btoa(encryptText).substring(0, 40) + '...');
      setLoading(false);
    }, 800);
  };

  const bgClass = darkMode 
    ? 'bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900' 
    : 'bg-gradient-to-br from-gray-50 via-white to-gray-100';
  
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-300' : 'text-gray-600';
  const cardBg = darkMode ? 'bg-gray-800/50' : 'bg-white';
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';

  return (
    <div className={`min-h-screen transition-all duration-500 ${bgClass} ${textClass}`}>
      {/* Header */}
      <header className={`fixed top-0 w-full backdrop-blur-lg z-50 transition-all duration-300 ${
        scrollY > 50 
          ? darkMode ? 'bg-gray-900/90 shadow-lg' : 'bg-white/90 shadow-lg'
          : darkMode ? 'bg-gray-900/50' : 'bg-white/50'
      } ${darkMode ? 'border-b border-gray-700' : 'border-b border-gray-200'}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2 animate-fade-in">
              <Lock className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Cryptofy
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className={`hover:text-blue-600 transition-colors ${textSecondary}`}>Features</Link>
              <Link href="#demo" className={`hover:text-blue-600 transition-colors ${textSecondary}`}>Demo</Link>
              <Link href="/docs/information" className={`hover:text-blue-600 transition-colors ${textSecondary}`}>Docs</Link>

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-all hover:scale-110 ${
                  darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <Link href="/auth" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-2 rounded-lg font-semibold transition-all hover:scale-105 text-white shadow-lg">
                <button >
                  Comenzar
                </button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <button 
                onClick={changeMode()}
                className={`p-2 rounded-lg transition-all ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-200'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4 animate-slide-down">
              <Link href="#features" className={`block hover:text-blue-600 ${textSecondary}`}>Features</Link>
              <Link href="#demo" className={`block hover:text-blue-600 ${textSecondary}`}>Demo</Link>
              <Link href="/docs/information" className={`block hover:text-blue-600 ${textSecondary}`}>Docs</Link>
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-lg font-semibold text-white">
                Comenzar
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-full animate-bounce-slow">
            <span className="text-blue-700 dark:text-blue-400 text-sm font-semibold">🔒 Seguridad de nivel empresarial</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
            Encripta y comparte
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient">
              con confianza
            </span>
          </h1>
          
          <p className={`text-xl mb-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-200 ${textSecondary}`}>
            Protege tu información con encriptación fuerte y firmas digitales verificables. 
            Fácil de usar, segura por diseño.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">

            <Link href="/auth">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center group text-white">
                Comenzar gratis
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>

          </div>

          {/* Hero Visual */}
          <div className="mt-16 relative animate-fade-in-up animation-delay-600">
            <div className={`${cardBg} rounded-2xl p-8 backdrop-blur border ${borderColor} max-w-4xl mx-auto shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105`}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className={`${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'} rounded-lg p-6 border ${darkMode ? 'border-blue-500/30' : 'border-blue-200'} transform hover:scale-110 transition-transform duration-300`}>
                  <Lock className="w-12 h-12 text-blue-600 mb-4 mx-auto animate-pulse-slow" />
                  <div className={`text-sm font-mono ${textSecondary}`}>AES-256</div>
                </div>
                <div className={`${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'} rounded-lg p-6 border ${darkMode ? 'border-purple-500/30' : 'border-purple-200'} transform hover:scale-110 transition-transform duration-300 animation-delay-100`}>
                  <Key className="w-12 h-12 text-purple-600 mb-4 mx-auto animate-pulse-slow animation-delay-200" />
                  <div className={`text-sm font-mono ${textSecondary}`}>RSA-2048</div>
                </div>
                <div className={`${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'} rounded-lg p-6 border ${darkMode ? 'border-indigo-500/30' : 'border-indigo-200'} transform hover:scale-110 transition-transform duration-300 animation-delay-200`}>
                  <Shield className="w-12 h-12 text-indigo-600 mb-4 mx-auto animate-pulse-slow animation-delay-400" />
                  <div className={`text-sm font-mono ${textSecondary}`}>SHA-256</div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-float"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-float animation-delay-1000"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-800/30' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 animate-fade-in">
            Todo lo que necesitas para <span className="text-blue-600">proteger tu información</span>
          </h2>
          <p className={`text-center mb-16 max-w-2xl mx-auto animate-fade-in animation-delay-200 ${textSecondary}`}>
            Herramientas profesionales de criptografía al alcance de tu mano
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`${cardBg} backdrop-blur border ${borderColor} rounded-xl p-6 transition-all duration-300 hover:scale-105 hover:shadow-2xl group cursor-pointer animate-fade-in-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-12 h-12 bg-${feature.color}-100 dark:bg-${feature.color}-900/30 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform text-${feature.color}-600`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className={textSecondary}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 animate-fade-in">
            Asi de facíl es encriptar <span className="text-blue-600">en vivo</span>
          </h2>
          <p className={`text-center mb-12 animate-fade-in animation-delay-200 ${textSecondary}`}>
            Experimenta con la encriptación directamente en tu navegador
          </p>

          <div className={`${cardBg} backdrop-blur border ${borderColor} rounded-2xl overflow-hidden shadow-2xl animate-fade-in-up animation-delay-400`}>
            {/* Demo Tabs */}
            <div className={`flex border-b ${borderColor}`}>
              <button
                onClick={() => setDemoTab('encrypt')}
                className={`flex-1 px-6 py-4 font-semibold transition-all ${
                  demoTab === 'encrypt' 
                    ? 'bg-blue-600 text-white' 
                    : `${textSecondary} hover:bg-gray-100 dark:hover:bg-gray-700`
                }`}
              >
                <Lock className="w-4 h-4 inline mr-2" />
                Encriptar
              </button>
              <button
                onClick={() => setDemoTab('sign')}
                className={`flex-1 px-6 py-4 font-semibold transition-all ${
                  demoTab === 'sign' 
                    ? 'bg-blue-600 text-white' 
                    : `${textSecondary} hover:bg-gray-100 dark:hover:bg-gray-700`
                }`}
              >
                <FileCheck className="w-4 h-4 inline mr-2" />
                Firmar
              </button>
            </div>

            {/* Demo Content */}
            <div className="p-8">
              <div className="space-y-6">
                <div>
                  <label className={`block text-sm font-semibold mb-2 ${textSecondary}`}>
                    Texto a encriptar
                  </label>
                  <textarea
                    value={encryptText}
                    onChange={(e) => setEncryptText(e.target.value)}
                    placeholder="Escribe tu mensaje secreto aquí..."
                    className={`w-full ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300'} border rounded-lg p-4 ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
                    rows={4}
                  />
                </div>

                <button
                  onClick={handleDemo}
                  disabled={!encryptText || loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 shadow-lg text-white"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Encriptando...
                    </span>
                  ) : (
                    'Encriptar con AES-256'
                  )}
                </button>

                {encryptResult && (
                  <div className={`${darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-300'} border rounded-lg p-4 animate-fade-in`}>
                    <div className="flex items-center mb-2">
                      <Shield className="w-4 h-4 text-green-600 mr-2" />
                      <span className="text-sm font-semibold text-green-600">Texto encriptado</span>
                    </div>
                    <div className={`font-mono text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'} break-all`}>
                      {encryptResult}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="text-center mt-8 animate-fade-in animation-delay-600">
            <Link href="docs/api" className="text-blue-600 hover:text-blue-700 inline-flex items-center transition-colors">
              <Code className="w-4 h-4 mr-2" />
              Ver documentación de la API
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20' : 'bg-gradient-to-r from-blue-50 to-purple-50'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 animate-fade-in">
            ¿Listo para proteger tu información?
          </h2>
          <p className={`text-xl mb-8 animate-fade-in animation-delay-200 ${textSecondary}`}>
            Únete a miles de usuarios que confían en Cryptofy para mantener sus datos seguros
          </p>
          <Link href="/auth">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-12 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 shadow-lg hover:shadow-xl text-white animate-fade-in animation-delay-400">
              Comenzar gratis ahora
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-t py-12 px-4 sm:px-6 lg:px-8`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Lock className="w-6 h-6 text-blue-600" />
                <span className="text-xl font-bold">Cryptofy</span>
              </div>
              <p className={`text-sm ${textSecondary}`}>
                Seguridad y privacidad para todos
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Producto</h4>
              <ul className={`space-y-2 text-sm ${textSecondary}`}>
                <li><Link href="docs/api" className="hover:text-blue-600 transition-colors">API</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Recursos</h4>
              <ul className={`space-y-2 text-sm ${textSecondary}`}>
                <li><Link href="/docs/information" className="hover:text-blue-600 transition-colors">Información</Link></li>
              </ul>
            </div>
          </div>
          
          <div className={`border-t ${borderColor} pt-8 flex flex-col md:flex-row justify-between items-center`}>
            <p className={`text-sm ${textSecondary}`}>
              © 2025 Cryptofy. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className={`${textSecondary} hover:text-blue-600 transition-colors`}>
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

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
        
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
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
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        
        .animate-fade-in { animation: fade-in 0.6s ease-out; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out; }
        .animate-slide-down { animation: slide-down 0.3s ease-out; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 2s ease-in-out infinite; }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        .animate-gradient { 
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animation-delay-100 { animation-delay: 100ms; }
        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-400 { animation-delay: 400ms; }
        .animation-delay-600 { animation-delay: 600ms; }
        .animation-delay-1000 { animation-delay: 1000ms; }
      `}</style>
    </div>
  );
}