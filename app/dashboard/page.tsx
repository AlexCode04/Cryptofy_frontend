"use client";

import { useState, useEffect } from 'react';
import { Moon, Sun, LogOut, User, Shield, Hash, Lock, Key, FileText, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CryptofyDashboard() {
    const [darkMode, setDarkMode] = useState(false);
    const [user, setUser] = useState({
        name:"",
        email: ""
    });
    const router = useRouter();
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        // Verificar si hay token en sessionStorage
        const token = sessionStorage.getItem('token');
        const userId = sessionStorage.getItem('userId');
        const userName = sessionStorage.getItem('userName');
        const userEmail = sessionStorage.getItem('userEmail');

        if (!token || !userId) {
            router.push('/auth');
        } else {
            setUser({
                name: userName || 'Usuario',
                email: userEmail || ''
            });
            setIsAuthenticated(true);
        }
    }, [router]);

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

    // Mostrar loading mientras verifica la autenticación
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Verificando sesión...</p>
                </div>
            </div>
        );
    }


    const bgClass = darkMode
        ? 'bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900'
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100';

    const textClass = darkMode ? 'text-white text-left' : 'text-gray-900 text-left';
    const textSecondary = darkMode ? 'text-gray-400 text-left' : 'text-gray-600 text-left';
    const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
    const navBg = darkMode ? 'bg-gray-800/80' : 'bg-white/80';
    const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';

    const modules = [
        {
            id: 'hash',
            title: 'Generador de HASH',
            description: 'Genera hashes SHA-256 seguros desde texto o archivos. Verifica la integridad de tus datos.',
            icon: Hash,
            gradient: 'from-green-500 to-emerald-600',
            bgGradient: darkMode ? 'from-green-500/20 to-emerald-600/20' : 'from-green-50 to-emerald-50',
            iconBg: 'bg-green-500',
            features: ['Hash SHA-256', 'Verificación de integridad', 'Desde texto o archivo'],
            url: '/modulo/hash'

        },
        {
            id: 'rsa',
            title: 'Firmas Digitales RSA',
            description: 'Genera pares de claves RSA, firma mensajes y verifica la autenticidad de documentos digitales.',
            icon: Shield,
            gradient: 'from-blue-500 to-indigo-600',
            bgGradient: darkMode ? 'from-blue-500/20 to-indigo-600/20' : 'from-blue-50 to-indigo-50',
            iconBg: 'bg-blue-500',
            features: ['Generación de claves', 'Firmas digitales', 'Verificación de autenticidad'],
            url: '/modulo/rsa'
        },
        {
            id: 'aes',
            title: 'Encriptación AES',
            description: 'Encripta y desencripta datos con algoritmo AES. Soporta modos CBC y CTR para máxima seguridad.',
            icon: Lock,
            gradient: 'from-purple-500 to-pink-600',
            bgGradient: darkMode ? 'from-purple-500/20 to-pink-600/20' : 'from-purple-50 to-pink-50',
            iconBg: 'bg-purple-500',
            features: ['Encriptación AES-256', 'Modo CBC y CTR', 'Máxima seguridad'],
            url: '/modulo/aes'
        },
        {
            id: 'profile',
            title: 'Mi Perfil',
            description: 'Gestiona tu cuenta, visualiza tu historial de operaciones y configura tus preferencias.',
            icon: User,
            gradient: 'from-orange-500 to-red-600',
            bgGradient: darkMode ? 'from-orange-500/20 to-red-600/20' : 'from-orange-50 to-red-50',
            iconBg: 'bg-orange-500',
            features: ['Historial de acciones', 'Configuración', 'Estadísticas'],
            url: '/dashboard/profile'
        }
    ];

    const handleLogout = () => {
        try {
            sessionStorage.clear();
            router.push("/");
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
            router.push("/");
        }
    };

    const handleModuleClick = (moduleId: string) => {
        console.log('Navigate to:', moduleId);
    };

    return (
        <div className={`min-h-screen ${bgClass} ${textClass} transition-all duration-500`}>
            {/* Floating background elements */}
            <div className="fixed top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
            <div className="fixed bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-float animation-delay-1000"></div>

            {/* Navbar */}
            <nav className={`sticky top-0 z-50 ${navBg} backdrop-blur-xl border-b ${borderColor} shadow-lg`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Logo */}
                        <div className="flex items-center space-x-3">
                            <div className="relative">
                                <Key className="w-8 h-8 text-blue-600" />
                                <Sparkles className="w-4 h-4 text-purple-600 absolute -top-1 -right-1 animate-pulse" />
                            </div>
                            <div>
                                <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                    Cryptofy
                                </span>
                                <p className="text-xs text-gray-500">Seguridad Criptográfica</p>
                            </div>
                        </div>

                        {/* User Menu */}
                        <div className="flex items-center space-x-4">
                            {/* User Info */}
                            <div className="hidden md:block text-right">
                                <p className={`text-sm font-medium ${textClass}`}>{user.name}</p>
                                <p className={`text-xs ${textSecondary}`}>{user.email}</p>
                            </div>

                            {/* Avatar */}
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold">
                                {user.name?.charAt(0)}
                            </div>

                            {/* Dark Mode Toggle */}
                            <button
                                onClick={changeMode()}
                                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                    }`}
                            >
                                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                            </button>

                            {/* Logout */}
                            <button
                                onClick={handleLogout}
                                className={`p-2 rounded-lg transition-all hover:scale-110 hover:bg-red-500/20 ${textSecondary} hover:text-red-500`}
                                title="Cerrar sesión"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
                {/* Welcome Section */}
                <div className="mb-12 animate-fade-in">
                    <h1 className={`text-4xl md:text-5xl font-bold ${textClass} mb-4`}>
                        Bienvenido de vuelta, {user ? user.name?.split(' ')[0] : 'Usuario'} 👋
                    </h1>
                    <p className={`text-lg ${textSecondary} max-w-2xl`}>
                        Accede a herramientas de criptografía de nivel profesional.
                        Protege tu información con los algoritmos más seguros del mercado.
                    </p>
                </div>
                {/* Modules Grid */}
                <div>
                    <h2 className={`text-2xl font-bold ${textClass} mb-6 animate-fade-in animation-delay-300`}>
                        Herramientas Disponibles
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {modules.map((module, index) => (
                            <Link href={module.url} key={module.id}>
                                <div
                                    className={`group ${cardBg} rounded-2xl p-8 border ${borderColor} shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 animate-fade-in-up`}
                                    style={{ animationDelay: `${(index + 4) * 100}ms` }}
                                    onClick={() => handleModuleClick(module.id)}
                                >
                                    {/* Header with Icon */}
                                    <div className="flex items-start justify-between mb-6">
                                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${module.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                            <module.icon className="w-8 h-8 text-white" />
                                        </div>
                                        <ArrowRight className={`w-6 h-6 ${textSecondary} group-hover:text-blue-600 group-hover:translate-x-2 transition-all duration-300`} />
                                    </div>

                                    {/* Content */}
                                    <div className="mb-6">
                                        <h3 className={`text-2xl font-bold ${textClass} mb-3 group-hover:bg-gradient-to-r group-hover:${module.gradient} group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300`}>
                                            {module.title}
                                        </h3>
                                        <p className={`${textSecondary} leading-relaxed`}>
                                            {module.description}
                                        </p>
                                    </div>

                                    {/* Features */}
                                    <div className="space-y-2">
                                        {module.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center space-x-2">
                                                <div className={`w-1.5 h-1.5 rounded-full ${module.iconBg}`}></div>
                                                <span className={`text-sm ${textSecondary}`}>{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Gradient Overlay on Hover */}
                                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${module.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10`}></div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Quick Actions Section */}
                <div className="mt-12 animate-fade-in animation-delay-800">
                    <div className={`${cardBg} rounded-2xl p-8 border ${borderColor} shadow-lg`}>
                        <h3 className={`text-xl font-bold ${textClass} mb-4`}>Acciones Rápidas</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            <Link href="/modulo/hash"
                                className={`p-4 rounded-xl border ${borderColor} hover:border-blue-500 transition-all hover:shadow-md text-left group`}>
                                <button >
                                    <Hash className="w-6 h-6 text-green-500 mb-2 group-hover:scale-110 transition-transform" />
                                    <p className={`font-medium ${textClass}`}>Generar Hash</p>
                                    <p className={`text-xs ${textSecondary}`}>Desde texto</p>
                                </button>
                            </Link>

                            <Link href="/modulo/rsa"
                                className={`p-4 rounded-xl border ${borderColor} hover:border-blue-500 transition-all hover:shadow-md text-left group`}>
                                <button >
                                    <Key className="w-6 h-6 text-blue-500 mb-2 group-hover:scale-110 transition-transform" />
                                    <p className={`font-medium ${textClass}`}>Nuevas Claves</p>
                                    <p className={`text-xs ${textSecondary}`}>Par RSA</p>
                                </button>
                            </Link>

                            <Link href="/modulo/aes"
                                className={`p-4 rounded-xl border ${borderColor} hover:border-blue-500 transition-all hover:shadow-md text-left group`}>
                                <button >
                                    <Lock className="w-6 h-6 text-purple-500 mb-2 group-hover:scale-110 transition-transform" />
                                    <p className={`font-medium ${textClass}`}>Encriptar</p>
                                    <p className={`text-xs ${textSecondary}`}>Con AES</p>
                                </button>
                            </Link>
                            <Link href="/modulo/hash"
                                className={`p-4 rounded-xl border ${borderColor} hover:border-blue-500 transition-all hover:shadow-md text-left group`}>
                                <button >
                                    <Shield className="w-6 h-6 text-orange-500 mb-2 group-hover:scale-110 transition-transform" />
                                    <p className={`font-medium ${textClass}`}>Perfil</p>
                                    <p className={`text-xs ${textSecondary}`}>Información</p>
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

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
        
        .animate-fade-in { 
          animation: fade-in 0.6s ease-out; 
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .animate-fade-in-up { 
          animation: fade-in-up 0.6s ease-out;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .animate-float { animation: float 6s ease-in-out infinite; }
        
        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-300 { animation-delay: 300ms; }
        .animation-delay-400 { animation-delay: 400ms; }
        .animation-delay-500 { animation-delay: 500ms; }
        .animation-delay-600 { animation-delay: 600ms; }
        .animation-delay-700 { animation-delay: 700ms; }
        .animation-delay-800 { animation-delay: 800ms; }
        .animation-delay-1000 { animation-delay: 1000ms; }
      `}</style>
        </div>
    );
}