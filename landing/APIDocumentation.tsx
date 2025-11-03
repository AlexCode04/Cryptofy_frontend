"use client";

import React, { useState, useEffect } from 'react';
import { Lock, Key, Shield, Hash, User, Activity, ChevronRight, ChevronDown, Copy, Check, Menu, X, Moon, Sun, Code, FileText } from 'lucide-react';
import Link from 'next/link';

export default function APIDocumentation() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    const [expandedSections, setExpandedSections] = useState<string[]>(['aes']);
    const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null);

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

    const changeMode = () => {
        localStorage.setItem('darkMode', (!darkMode).toString());
        setDarkMode(!darkMode);
    };

    const toggleSection = (section: string) => {
        setExpandedSections(prev =>
            prev.includes(section)
                ? prev.filter(s => s !== section)
                : [...prev, section]
        );
    };

    const copyToClipboard = (text: string, endpoint: string) => {
        navigator.clipboard.writeText(text);
        setCopiedEndpoint(endpoint);
        setTimeout(() => setCopiedEndpoint(null), 2000);
    };

    const bgClass = darkMode
        ? 'bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900'
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100';

    const textClass = darkMode ? 'text-white' : 'text-gray-900';
    const textSecondary = darkMode ? 'text-gray-300' : 'text-gray-600';
    const cardBg = darkMode ? 'bg-gray-800/50' : 'bg-white';
    const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';
    const codeBg = darkMode ? 'bg-gray-900/50' : 'bg-gray-100';


    const apiSections = [
        {
            id: 'aes',
            title: 'AES Encryption',
            icon: <Lock className="w-5 h-5" />,
            color: 'blue',
            description: 'Advanced Encryption Standard (AES-256) para encriptación simétrica',
            endpoints: [
                {
                    method: 'POST',
                    path: '/aes/encrypt',
                    description: 'Encripta texto usando AES-256 con modo CBC o CTR',
                    headers: 'Authorization: Bearer <token>',
                    body: { text: 'string', key: 'string', 'mode?': "'CBC' | 'CTR'" },
                    example: {
                        request: {
                            text: 'Mensaje secreto',
                            key: 'mi-clave-segura-123',
                            mode: 'CBC'
                        },
                        response: {
                            cipherText: 'U2FsdGVkX1+...',
                            iv: 'a1b2c3d4e5f6...',
                            mode: 'CBC'
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/aes/decrypt',
                    description: 'Desencripta texto usando AES-256',
                    headers: 'Authorization: Bearer <token>',
                    body: { cipherText: 'string', key: 'string', iv: 'string', 'mode?': "'CBC' | 'CTR'" },
                    example: {
                        request: {
                            cipherText: 'U2FsdGVkX1+...',
                            key: 'mi-clave-segura-123',
                            iv: 'a1b2c3d4e5f6...',
                            mode: 'CBC'
                        },
                        response: {
                            text: 'Mensaje secreto'
                        }
                    }
                }
            ]
        },
        {
            id: 'rsa',
            title: 'RSA Cryptography',
            icon: <Key className="w-5 h-5" />,
            color: 'purple',
            description: 'Criptografía asimétrica RSA para encriptación y firmas digitales',
            endpoints: [
                {
                    method: 'POST',
                    path: '/rsa/generate-keys',
                    description: 'Genera un par de claves RSA (pública y privada)',
                    headers: 'Authorization: Bearer <token>',
                    body: 'N/A',
                    example: {
                        request: null,
                        response: {
                            publicKey: '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----',
                            privateKey: '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEA...\n-----END PRIVATE KEY-----'
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/rsa/encrypt',
                    description: 'Encripta texto con clave pública RSA',
                    headers: 'Authorization: Bearer <token>',
                    body: { text: 'string', publicKey: 'string' },
                    example: {
                        request: {
                            text: 'Mensaje confidencial',
                            publicKey: '-----BEGIN PUBLIC KEY-----\n...'
                        },
                        response: {
                            cipherText: 'base64_encrypted_data'
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/rsa/decrypt',
                    description: 'Desencripta texto con clave privada RSA',
                    headers: 'Authorization: Bearer <token>',
                    body: { cipherText: 'string', privateKey: 'string' },
                    example: {
                        request: {
                            cipherText: 'base64_encrypted_data',
                            privateKey: '-----BEGIN PRIVATE KEY-----\n...'
                        },
                        response: {
                            text: 'Mensaje confidencial'
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/rsa/sign',
                    description: 'Firma un mensaje con clave privada',
                    headers: 'Authorization: Bearer <token>',
                    body: { message: 'string', privateKey: 'string' },
                    example: {
                        request: {
                            message: 'Documento a firmar',
                            privateKey: '-----BEGIN PRIVATE KEY-----\n...'
                        },
                        response: {
                            signature: 'base64_signature'
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/rsa/verify',
                    description: 'Verifica una firma con clave pública',
                    headers: 'Authorization: Bearer <token>',
                    body: { message: 'string', signature: 'string', publicKey: 'string' },
                    example: {
                        request: {
                            message: 'Documento a firmar',
                            signature: 'base64_signature',
                            publicKey: '-----BEGIN PUBLIC KEY-----\n...'
                        },
                        response: {
                            valid: true
                        }
                    }
                }
            ]
        },
        {
            id: 'hash',
            title: 'Hash Functions',
            icon: <Hash className="w-5 h-5" />,
            color: 'indigo',
            description: 'Funciones hash SHA-256 para integridad de datos',
            endpoints: [
                {
                    method: 'POST',
                    path: '/hash/generate/text',
                    description: 'Genera un hash SHA-256 del texto',
                    headers: 'Authorization: Bearer <token>',
                    body: { text: 'string' },
                    example: {
                        request: {
                            text: 'Mi mensaje'
                        },
                        response: {
                            hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/hash/generate/file',
                    description: 'Genera un hash SHA-256 de un archivo',
                    headers: 'Authorization: Bearer <token>',
                    body: 'FormData: file: File',
                    example: {
                        request: 'file: documento.pdf',
                        response: {
                            hash: 'a7ffc6f8bf1ed76651c14756a061d662f580ff4de43b49fa82d80a4b80f8434a'
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/hash/verify',
                    description: 'Verifica si dos hashes coinciden',
                    headers: 'Authorization: Bearer <token>',
                    body: { originalHash: 'string', currentHash: 'string' },
                    example: {
                        request: {
                            originalHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
                            currentHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
                        },
                        response: {
                            verified: true
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/hash/verify/file',
                    description: 'Verifica el hash de un archivo contra un hash proporcionado',
                    headers: 'Authorization: Bearer <token>',
                    body: 'FormData: file: File, hash: string',
                    example: {
                        request: 'file: documento.pdf, hash: a7ffc6f8bf1ed76651c14756a061d662f580ff4de43b49fa82d80a4b80f8434a',
                        response: {
                            valid: true
                        }
                    }
                }
            ]
        },
        {
            id: 'user',
            title: 'User Management',
            icon: <User className="w-5 h-5" />,
            color: 'cyan',
            description: 'Gestión de usuarios y autenticación',
            endpoints: [
                {
                    method: 'POST',
                    path: '/users/register',
                    description: 'Registra un nuevo usuario',
                    body: { email: 'string', password: 'string', name: 'string' },
                    example: {
                        request: {
                            email: 'usuario@example.com',
                            password: 'password123',
                            name: 'Juan Pérez'
                        },
                        response: {
                            id: '123abc',
                            email: 'usuario@example.com',
                            name: 'Juan Pérez'
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/users/login',
                    description: 'Inicia sesión con credenciales',
                    body: { email: 'string', password: 'string' },
                    example: {
                        request: {
                            email: 'usuario@example.com',
                            password: 'password123'
                        },
                        response: {
                            token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                            id: '123abc',
                            email: 'usuario@example.com',
                            name: 'Juan Pérez'
                        },
                        errorResponse: {
                            error: 'Credenciales inválidas'
                        }
                    }
                },
                {
                    method: 'GET',
                    path: '/users/public/:email',
                    description: 'Obtiene la clave pública de un usuario por email',
                    params: 'email: string',
                    example: {
                        request: null,
                        response: {
                            publicKey: '-----BEGIN PUBLIC KEY-----\n...'
                        },
                        errorResponse: {
                            error: 'Usuario no encontrado'
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/users/me/private-key',
                    description: 'Obtiene tu clave privada (requiere contraseña)',
                    headers: 'Authorization: Bearer <token>',
                    body: { password: 'string' },
                    example: {
                        request: {
                            password: 'password123'
                        },
                        response: {
                            privateKey: '-----BEGIN PRIVATE KEY-----\n...'
                        },
                        errorResponse: {
                            error: 'Contraseña incorrecta'
                        }
                    }
                },
                {
                    method: 'GET',
                    path: '/users/me',
                    description: 'Obtiene información del usuario autenticado',
                    headers: 'Authorization: Bearer <token>',
                    example: {
                        request: null,
                        response: {
                            id: '123abc',
                            email: 'usuario@example.com',
                            name: 'Juan Pérez',
                            publicKey: '-----BEGIN PUBLIC KEY-----\n...',
                            createdAt: '2025-01-01T00:00:00Z'
                        }
                    }
                },
                {
                    method: 'GET',
                    path: '/users/me/history',
                    description: 'Obtiene el historial de acciones del usuario',
                    headers: 'Authorization: Bearer <token>',
                    example: {
                        request: null,
                        response: {
                            history: [
                                {
                                    id: '1',
                                    action: 'encrypt',
                                    details: 'AES encryption',
                                    timestamp: '2025-01-01T12:00:00Z'
                                },
                                {
                                    id: '2',
                                    action: 'sign',
                                    details: 'RSA signature',
                                    timestamp: '2025-01-01T13:00:00Z'
                                }
                            ]
                        }
                    }
                },
                {
                    method: 'POST',
                    path: '/users/me/update/profile',
                    description: 'Actualiza el perfil del usuario',
                    headers: 'Authorization: Bearer <token>',
                    body: { 'name?': 'string', 'email?': 'string' },
                    example: {
                        request: {
                            name: 'Juan Carlos Pérez',
                            email: 'nuevo@example.com'
                        },
                        response: {
                            id: '123abc',
                            email: 'nuevo@example.com',
                            name: 'Juan Carlos Pérez'
                        }
                    }
                }
            ]
        }
    ];

    return (
        <div className={`min-h-screen transition-all duration-500 ${bgClass} ${textClass}`}>
            {/* Header */}
            <header className={`fixed top-0 w-full backdrop-blur-lg z-50 transition-all duration-300 ${scrollY > 50
                ? darkMode ? 'bg-gray-900/90 shadow-lg' : 'bg-white/90 shadow-lg'
                : darkMode ? 'bg-gray-900/50' : 'bg-white/50'
                } ${darkMode ? 'border-b border-gray-700' : 'border-b border-gray-200'}`}>
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/" className="flex items-center space-x-2 animate-fade-in">
                            <Lock className="w-8 h-8 text-blue-600" />
                            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Cryptofy
                            </span>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            <Link href="/" className={`hover:text-blue-600 transition-colors ${textSecondary}`}>Inicio</Link>
                            <a href="#api" className={`hover:text-blue-600 transition-colors ${textSecondary}`}>API</a>
                            <Link href="/auth" className={`hover:text-blue-600 transition-colors ${textSecondary}`}>Dashboard</Link>

                            <button
                                onClick={changeMode}
                                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                    }`}
                            >
                                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center space-x-2">
                            <button
                                onClick={changeMode}
                                className={`p-2 rounded-lg transition-all ${darkMode ? 'bg-gray-700' : 'bg-gray-200'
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
                            <Link href="/" className={`block hover:text-blue-600 ${textSecondary}`}>Inicio</Link>
                            <a href="#api" className={`block hover:text-blue-600 ${textSecondary}`}>API</a>
                            <Link href="/auth" className={`block hover:text-blue-600 ${textSecondary}`}>Dashboard</Link>
                        </div>
                    )}
                </nav>
            </header>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-block mb-4 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-full animate-bounce-slow">
                        <span className="text-blue-700 dark:text-blue-400 text-sm font-semibold">
                            <FileText className="w-4 h-4 inline mr-2" />
                            Documentación API v1.0
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in-up">
                        Documentación de
                        <br />
                        <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent animate-gradient">
                            Cryptofy API
                        </span>
                    </h1>

                    <p className={`text-xl mb-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-200 ${textSecondary}`}>
                        Integra funciones criptográficas de nivel empresarial en tu aplicación con nuestra API REST completa
                    </p>

                </div>
            </section>

            {/* Quick Start */}
            <section className={`py-12 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-800/30' : 'bg-gray-50'}`}>
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold mb-6 animate-fade-in">
                        Inicio Rápido
                    </h2>
                    <div className={`${cardBg} backdrop-blur border ${borderColor} rounded-xl p-6 animate-fade-in-up`}>
                        <p className={`mb-4 ${textSecondary}`}>
                            Base URL: <code className={`${codeBg} px-2 py-1 rounded text-blue-600 font-mono text-sm`}>https://api.cryptofy.com</code>
                        </p>
                        <p className={`mb-4 ${textSecondary}`}>
                            Para endpoints autenticados, incluye tu token JWT en el header:
                        </p>
                        <div className={`${codeBg} rounded-lg p-4 font-mono text-sm ${textSecondary} overflow-x-auto`}>
                            Authorization: Bearer &lt;tu_token_jwt&gt;
                        </div>
                    </div>
                </div>
            </section>

            {/* API Endpoints */}
            <section id="api" className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-4xl font-bold mb-12 text-center animate-fade-in">
                        Endpoints de la API
                    </h2>

                    <div className="space-y-6">
                        {apiSections.map((section, sectionIndex) => (
                            <div
                                key={section.id}
                                className={`${cardBg} backdrop-blur border ${borderColor} rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl animate-fade-in-up`}
                                style={{ animationDelay: `${sectionIndex * 100}ms` }}
                            >
                                {/* Section Header */}
                                <button
                                    onClick={() => toggleSection(section.id)}
                                    className={`w-full px-6 py-4 flex items-center justify-between hover:${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'} transition-colors`}
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className={`w-10 h-10 bg-${section.color}-100 dark:bg-${section.color}-900/30 rounded-lg flex items-center justify-center text-${section.color}-600`}>
                                            {section.icon}
                                        </div>
                                        <div className="text-left">
                                            <h3 className="text-xl font-bold">{section.title}</h3>
                                            <p className={`text-sm ${textSecondary}`}>{section.description}</p>
                                        </div>
                                    </div>
                                    <ChevronDown
                                        className={`w-5 h-5 transition-transform ${expandedSections.includes(section.id) ? 'rotate-180' : ''
                                            }`}
                                    />
                                </button>

                                {/* Endpoints */}
                                {expandedSections.includes(section.id) && (
                                    <div className="px-6 pb-6 space-y-6 animate-fade-in">
                                        {section.endpoints.map((endpoint, endpointIndex) => (
                                            <div key={endpointIndex} className={`border-t ${borderColor} pt-6`}>
                                                {/* Endpoint Header */}
                                                <div className="flex items-start justify-between mb-4">
                                                    <div className="flex-1">
                                                        <div className="flex items-center space-x-3 mb-2">
                                                            <span className={`px-3 py-1 rounded-lg text-sm font-bold ${endpoint.method === 'GET'
                                                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                                : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                                }`}>
                                                                {endpoint.method}
                                                            </span>
                                                            <code className={`text-lg font-mono ${textClass}`}>
                                                                {endpoint.path}
                                                            </code>
                                                        </div>
                                                        <p className={textSecondary}>{endpoint.description}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => copyToClipboard(endpoint.path, `${section.id}-${endpointIndex}`)}
                                                        className={`ml-4 p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
                                                            }`}
                                                    >
                                                        {copiedEndpoint === `${section.id}-${endpointIndex}` ? (
                                                            <Check className="w-4 h-4 text-green-600" />
                                                        ) : (
                                                            <Copy className="w-4 h-4" />
                                                        )}
                                                    </button>
                                                </div>

                                                {/* Headers */}
                                                {endpoint.headers && (
                                                    <div className="mb-4">
                                                        <h4 className="text-sm font-semibold mb-2">Headers:</h4>
                                                        <div className={`${codeBg} rounded-lg p-3 font-mono text-sm ${textSecondary}`}>
                                                            {endpoint.headers}
                                                        </div>
                                                    </div>
                                                )}


                                                {/* Body */}
                                                {endpoint.body && (
                                                    <div className="mb-4">
                                                        <h4 className="text-sm font-semibold mb-2">Body:</h4>
                                                        <div className={`${codeBg} rounded-lg p-3 font-mono text-sm ${textSecondary} overflow-x-auto`}>
                                                            <pre>{JSON.stringify(endpoint.body, null, 2)}</pre>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Example */}
                                                {endpoint.example && (
                                                    <div className="grid md:grid-cols-2 gap-4">
                                                        {endpoint.example.request && (
                                                            <div>
                                                                <h4 className="text-sm font-semibold mb-2 flex items-center">
                                                                    <Code className="w-4 h-4 mr-2 text-blue-600" />
                                                                    Request
                                                                </h4>
                                                                <div className={`${codeBg} rounded-lg p-3 font-mono text-xs ${textSecondary} overflow-x-auto`}>
                                                                    <pre>{JSON.stringify(endpoint.example.request, null, 2)}</pre>
                                                                </div>
                                                            </div>
                                                        )}
                                                        <div>
                                                            <h4 className="text-sm font-semibold mb-2 flex items-center">
                                                                <Check className="w-4 h-4 mr-2 text-green-600" />
                                                                Response
                                                            </h4>
                                                            <div className={`${codeBg} rounded-lg p-3 font-mono text-xs ${textSecondary} overflow-x-auto`}>
                                                                <pre>{JSON.stringify(endpoint.example.response, null, 2)}</pre>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20' : 'bg-gradient-to-r from-blue-50 to-purple-50'}`}>
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-6 animate-fade-in">
                        ¿Listo para integrar Cryptofy?
                    </h2>
                    <p className={`text-xl mb-8 animate-fade-in animation-delay-200 ${textSecondary}`}>
                        Comienza a usar nuestra API en minutos
                    </p>
                    <Link href="/auth">
                        <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-12 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 shadow-lg hover:shadow-xl text-white animate-fade-in animation-delay-400">
                            Obtener acceso a la API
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
                                <li><Link href="/docs/api" className="hover:text-blue-600 transition-colors">API</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-4">Recursos</h4>
                            <ul className={`space-y-2 text-sm ${textSecondary}`}>
                                <li><Link href="/" className="hover:text-blue-600 transition-colors">Inicio</Link></li>
                                <li><Link href="#api" className="hover:text-blue-600 transition-colors">Documentación</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div className={`border-t ${borderColor} pt-8 text-center`}>
                        <p className={`text-sm ${textSecondary}`}>
                            © 2025 Cryptofy. Todos los derechos reservados.
                        </p>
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
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        .animate-gradient {background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
        
        .animation-delay-100 { animation-delay: 100ms; }
        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-400 { animation-delay: 400ms; }
        .animation-delay-600 { animation-delay: 600ms; }
      `}</style>
        </div>
    );
}