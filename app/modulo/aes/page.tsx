"use client";

import { useEffect, useState } from 'react';
import { Moon, Sun, ArrowLeft, Lock, Unlock, Key, Copy, CheckCircle, Eye, EyeOff, Sparkles, Shield, Info } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';

export default function AESModule() {
    const [darkMode, setDarkMode] = useState(false);
    const [activeTab, setActiveTab] = useState('encrypt');
    const [copiedField, setCopiedField] = useState("");
    const [showKey, setShowKey] = useState(false);

    // Estados para encriptación
    const [encryptData, setEncryptData] = useState({
        text: '',
        key: '',
        mode: 'CBC',
        result: {
            cipherText: '',
            iv: '',
            mode: ''
        }
    });

    // Estados para desencriptación
    const [decryptData, setDecryptData] = useState({
        cipherText: '',
        key: '',
        iv: '',
        mode: 'CBC',
        result: ''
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
    const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
    const navBg = darkMode ? 'bg-gray-800/80' : 'bg-white/80';
    const inputBg = darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-300';
    const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';

    const handleCopy = (text: string, fieldName: string | null) => {
        navigator.clipboard.writeText(text);
        setCopiedField(fieldName ? fieldName : "");
        setTimeout(() => setCopiedField(""), 2000);
    };

    const generateRandomKey = () => {
        //de generación de clave random
        const key = Array(32).fill(null).map(() => Math.random().toString(36).charAt(2)).join('');
        return key;
    };

    const handleGenerateKey = (isEncrypt: boolean) => {
        const key = generateRandomKey();
        if (isEncrypt) {
            setEncryptData({ ...encryptData, key });
        } else {
            setDecryptData({ ...decryptData, key });
        }
    };

    const handleEncrypt = async () => {
        const getText = encryptData.text;
        const getKey = encryptData.key;
        const getMode = encryptData.mode;

        const resp = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/aes/encrypt`,
            { text: getText, key: getKey, mode: getMode },
            {
                headers: {
                    'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                }
            }
        );

        if (resp.data && resp.data.cipherText) {
            setEncryptData({ ...encryptData, result: resp.data });
        }
    };

    const handleDecrypt = async () => {
        
        const getCipherText = decryptData.cipherText;
        const getKey = decryptData.key;
        const getIv = decryptData.iv;
        const getMode = decryptData.mode;

        const resp = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/aes/decrypt`,
            { cipherText: getCipherText, key: getKey, iv: getIv, mode: getMode },
            {
                headers: {
                    'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                }
            }
        );

        if (resp.data && resp.data.plainText) {

            setDecryptData({
                ...decryptData,
                result: resp.data.plainText
            });
        }
    };

    const tabs = [
        { id: 'encrypt', label: 'Encriptar', icon: Lock },
        { id: 'decrypt', label: 'Desencriptar', icon: Unlock }
    ];

    return (
        <div className={`min-h-screen ${bgClass} ${textClass} transition-all duration-500`}>
            {/* Floating background elements */}
            <div className="fixed top-20 left-20 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-float"></div>
            <div className="fixed bottom-20 right-20 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-float animation-delay-1000"></div>

            {/* Navbar */}
            <nav className={`sticky top-0 z-50 ${navBg} backdrop-blur-xl border-b ${borderColor} shadow-lg`}>
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-4">
                            <Link
                                href="/dashboard"
                                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                    }`}
                            >
                                <button >
                                    <ArrowLeft className="w-5 h-5" />
                                </button>
                            </Link>
                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                                    <Lock className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold">Encriptación AES</h1>
                                    <p className="text-xs text-gray-500">Advanced Encryption Standard</p>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={changeMode()}
                            className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                }`}
                        >
                            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
                {/* Info Banner */}
                <div className={`${darkMode ? 'bg-purple-900/20 border-purple-700' : 'bg-purple-50 border-purple-200'} border rounded-xl p-4 mb-8 animate-fade-in`}>
                    <div className="flex items-start space-x-3">
                        <Sparkles className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className={`text-sm ${textClass} font-medium mb-1`}>Sobre AES</p>
                            <p className={`text-sm ${textSecondary}`}>
                                AES (Advanced Encryption Standard) es un algoritmo de cifrado simétrico de nivel militar.
                                Utiliza la misma clave para encriptar y desencriptar datos. Soporta modos CBC y CTR para diferentes necesidades de seguridad.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-2 mb-8 animate-fade-in animation-delay-200">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all ${activeTab === tab.id
                                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                                    : `${cardBg} ${textSecondary} hover:scale-105 border ${borderColor}`
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Content Card */}
                <div className={`${cardBg} rounded-2xl p-8 shadow-xl border ${borderColor} animate-fade-in-up animation-delay-300`}>

                    {/* Encrypt Tab */}
                    {activeTab === 'encrypt' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Encriptar con AES</h3>
                                <p className={textSecondary}>Protege tu información con encriptación AES-256 de nivel empresarial.</p>
                            </div>

                            {/* Text Input */}
                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Texto a Encriptar</label>
                                <textarea
                                    value={encryptData.text}
                                    onChange={(e) => setEncryptData({ ...encryptData, text: e.target.value })}
                                    rows={5}
                                    placeholder="Escribe o pega el texto que deseas encriptar..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none`}
                                />
                                <p className={`text-xs ${textSecondary} mt-2`}>
                                    {encryptData.text.length} caracteres
                                </p>
                            </div>

                            {/* Encryption Key */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className={`text-sm font-semibold ${textClass}`}>Clave de Encriptación</label>
                                    <button
                                        onClick={() => handleGenerateKey(true)}
                                        className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all hover:scale-105 ${darkMode ? 'bg-purple-700 hover:bg-purple-600 text-white' : 'bg-purple-100 hover:bg-purple-200 text-purple-700'
                                            }`}
                                    >
                                        <Key className="w-3 h-3" />
                                        <span>Generar clave</span>
                                    </button>
                                </div>
                                <div className="relative">
                                    <input
                                        type={showKey ? 'text' : 'password'}
                                        value={encryptData.key}
                                        onChange={(e) => setEncryptData({ ...encryptData, key: e.target.value })}
                                        placeholder="Ingresa una clave segura (mínimo 16 caracteres)"
                                        className={`w-full px-4 py-3 pr-20 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500`}
                                    />
                                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
                                        <button
                                            onClick={() => setShowKey(!showKey)}
                                            className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-200 hover:bg-gray-300'
                                                }`}
                                        >
                                            {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>
                                <p className={`text-xs ${textSecondary} mt-2`}>
                                    💡 Usa una clave de 32 caracteres para AES-256. Guarda esta clave de forma segura.
                                </p>
                            </div>

                            {/* Mode Selection */}
                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Modo de Operación</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setEncryptData({ ...encryptData, mode: 'CBC' })}
                                        className={`p-4 rounded-xl border-2 transition-all ${encryptData.mode === 'CBC'
                                                ? 'border-purple-500 bg-purple-500/10'
                                                : `border-gray-300 dark:border-gray-600 hover:border-purple-400`
                                            }`}
                                    >
                                        <div className="flex items-center space-x-2 mb-2">
                                            <Shield className="w-5 h-5 text-purple-500" />
                                            <span className={`font-semibold ${textClass}`}>CBC</span>
                                        </div>
                                        <p className={`text-xs ${textSecondary} text-left`}>
                                            Cipher Block Chaining - Estándar y seguro para la mayoría de usos
                                        </p>
                                    </button>

                                    <button
                                        onClick={() => setEncryptData({ ...encryptData, mode: 'CTR' })}
                                        className={`p-4 rounded-xl border-2 transition-all ${encryptData.mode === 'CTR'
                                                ? 'border-purple-500 bg-purple-500/10'
                                                : `border-gray-300 dark:border-gray-600 hover:border-purple-400`
                                            }`}
                                    >
                                        <div className="flex items-center space-x-2 mb-2">
                                            <Shield className="w-5 h-5 text-purple-500" />
                                            <span className={`font-semibold ${textClass}`}>CTR</span>
                                        </div>
                                        <p className={`text-xs ${textSecondary} text-left`}>
                                            Counter Mode - Más rápido y permite procesamiento paralelo
                                        </p>
                                    </button>
                                </div>
                            </div>

                            {/* Encrypt Button */}
                            <button
                                onClick={handleEncrypt}
                                disabled={!encryptData.text || !encryptData.key || encryptData.key.length < 16}
                                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <Lock className="w-5 h-5" />
                                <span>Encriptar con AES-256</span>
                            </button>

                            {/* Results */}
                            {encryptData.result.cipherText && (
                                <div className="space-y-4 animate-fade-in">
                                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200'} border flex items-center space-x-3`}>
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                        <p className={`text-sm ${textClass}`}>
                                            ✓ Texto encriptado exitosamente con modo {encryptData.mode}
                                        </p>
                                    </div>

                                    {/* Cipher Text */}
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className={`text-sm font-semibold ${textClass}`}>Texto Encriptado</label>
                                            <button
                                                onClick={() => handleCopy(encryptData.result.cipherText, 'cipherText')}
                                                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                    }`}
                                            >
                                                {copiedField === 'cipherText' ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <Copy className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                        <div className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm break-all`}>
                                            {encryptData.result.cipherText}
                                        </div>
                                    </div>

                                    {/* IV (Initialization Vector) */}
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <label className={`text-sm font-semibold ${textClass}`}>Vector de Inicialización (IV)</label>
                                                <div className="group relative">
                                                    <Info className="w-4 h-4 text-gray-400 cursor-help" />
                                                    <div className={`absolute left-0 bottom-full mb-2 w-64 p-3 ${cardBg} border ${borderColor} rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-xs ${textSecondary}`}>
                                                        El IV es necesario para desencriptar. Guárdalo junto con el texto encriptado.
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleCopy(encryptData.result.iv, 'iv')}
                                                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                    }`}
                                            >
                                                {copiedField === 'iv' ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <Copy className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                        <div className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm`}>
                                            {encryptData.result.iv}
                                        </div>
                                    </div>

                                    {/* Warning */}
                                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-yellow-900/20 border-yellow-700' : 'bg-yellow-50 border-yellow-200'} border flex items-start space-x-3`}>
                                        <Info className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                                        <div className="text-sm">
                                            <p className={`font-semibold ${textClass} mb-1`}>Importante</p>
                                            <p className={textSecondary}>
                                                Guarda tanto el texto encriptado como el IV. Ambos son necesarios para desencriptar junto con tu clave.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Decrypt Tab */}
                    {activeTab === 'decrypt' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Desencriptar con AES</h3>
                                <p className={textSecondary}>Recupera tu información encriptada usando la clave y el IV correctos.</p>
                            </div>

                            {/* Cipher Text Input */}
                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Texto Encriptado</label>
                                <textarea
                                    value={decryptData.cipherText}
                                    onChange={(e) => setDecryptData({ ...decryptData, cipherText: e.target.value })}
                                    rows={5}
                                    placeholder="Pega aquí el texto encriptado..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none`}
                                />
                            </div>

                            {/* Decryption Key */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className={`text-sm font-semibold ${textClass}`}>Clave de Desencriptación</label>
                                </div>
                                <div className="relative">
                                    <input
                                        type={showKey ? 'text' : 'password'}
                                        value={decryptData.key}
                                        onChange={(e) => setDecryptData({ ...decryptData, key: e.target.value })}
                                        placeholder="Ingresa la clave usada para encriptar"
                                        className={`w-full px-4 py-3 pr-12 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500`}
                                    />
                                    <button
                                        onClick={() => setShowKey(!showKey)}
                                        className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-200 hover:bg-gray-300'
                                            }`}
                                    >
                                        {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {/* IV Input */}
                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Vector de Inicialización (IV)</label>
                                <input
                                    type="text"
                                    value={decryptData.iv}
                                    onChange={(e) => setDecryptData({ ...decryptData, iv: e.target.value })}
                                    placeholder="Pega aquí el IV generado durante la encriptación"
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500`}
                                />
                            </div>

                            {/* Mode Selection */}
                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Modo de Operación</label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={() => setDecryptData({ ...decryptData, mode: 'CBC' })}
                                        className={`p-4 rounded-xl border-2 transition-all ${decryptData.mode === 'CBC'
                                                ? 'border-purple-500 bg-purple-500/10'
                                                : `border-gray-300 dark:border-gray-600 hover:border-purple-400`
                                            }`}
                                    >
                                        <div className="flex items-center space-x-2 mb-1">
                                            <Shield className="w-5 h-5 text-purple-500" />
                                            <span className={`font-semibold ${textClass}`}>CBC</span>
                                        </div>
                                        <p className={`text-xs ${textSecondary} text-left`}>Cipher Block Chaining</p>
                                    </button>

                                    <button
                                        onClick={() => setDecryptData({ ...decryptData, mode: 'CTR' })}
                                        className={`p-4 rounded-xl border-2 transition-all ${decryptData.mode === 'CTR'
                                                ? 'border-purple-500 bg-purple-500/10'
                                                : `border-gray-300 dark:border-gray-600 hover:border-purple-400`
                                            }`}
                                    >
                                        <div className="flex items-center space-x-2 mb-1">
                                            <Shield className="w-5 h-5 text-purple-500" />
                                            <span className={`font-semibold ${textClass}`}>CTR</span>
                                        </div>
                                        <p className={`text-xs ${textSecondary} text-left`}>Counter Mode</p>
                                    </button>
                                </div>
                            </div>

                            {/* Decrypt Button */}
                            <button
                                onClick={handleDecrypt}
                                disabled={!decryptData.cipherText || !decryptData.key || !decryptData.iv}
                                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <Unlock className="w-5 h-5" />
                                <span>Desencriptar Mensaje</span>
                            </button>

                            {/* Result */}
                            {decryptData.result && (
                                <div className="space-y-4 animate-fade-in">
                                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200'} border flex items-center space-x-3`}>
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                        <p className={`text-sm ${textClass}`}>
                                            ✓ Texto desencriptado exitosamente
                                        </p>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className={`text-sm font-semibold ${textClass}`}>Texto Desencriptado</label>
                                            <button
                                                onClick={() => handleCopy(decryptData.result, 'decrypted')}
                                                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                    }`}
                                            >
                                                {copiedField === 'decrypted' ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <Copy className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                        <div className={`w-full px-4 py-3 ${darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200'} border rounded-xl ${textClass}`}>
                                            {decryptData.result}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                </div>

                {/* Security Tips */}
                <div className={`${cardBg} rounded-xl p-6 border ${borderColor} mt-8 animate-fade-in animation-delay-500`}>
                    <h3 className={`text-lg font-bold ${textClass} mb-4 flex items-center space-x-2`}>
                        <Shield className="w-5 h-5 text-purple-500" />
                        <span>Consejos de Seguridad</span>
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-purple-500 font-bold text-sm">1</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>Claves Seguras</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    Usa claves de al menos 32 caracteres aleatorios para máxima seguridad.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-purple-500 font-bold text-sm">2</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>Guarda el IV</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    El vector de inicialización es esencial para desencriptar. No lo pierdas.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-purple-500 font-bold text-sm">3</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>Modo Apropiado</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    Usa CBC para datos generales y CTR para streaming o procesamiento paralelo.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-purple-500 font-bold text-sm">4</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>No Compartas la Clave</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    La clave debe permanecer secreta. Usa canales seguros si debes compartirla.
                                </p>
                            </div>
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
        .animation-delay-500 { animation-delay: 500ms; }
        .animation-delay-1000 { animation-delay: 1000ms; }
      `}</style>
        </div>
    );
}