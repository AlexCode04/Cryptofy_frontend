"use client";

import { useState, useEffect } from 'react';
import { Moon, Sun, ArrowLeft, Shield, Key, Lock, Unlock, FileSignature, CheckCircle, XCircle, Copy, Download, Eye, EyeOff, Sparkles } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';

export default function RSAModule() {
    const [darkMode, setDarkMode] = useState(false);
    const [activeTab, setActiveTab] = useState('generate');
    const [copiedField, setCopiedField] = useState("");
    const [showPrivateKey, setShowPrivateKey] = useState(false);

    const [modalPassword, setModalPassword] = useState("");
    const [modalLoading, setModalLoading] = useState(false);
    const [modalError, setModalError] = useState<string | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    // Estados para cada funcionalidad
    const [generateData, setGenerateData] = useState({
        publicKey: '',
        privateKey: ''
    });

    const [encryptData, setEncryptData] = useState({
        text: '',
        publicKey: '',
        result: ''
    });

    const [decryptData, setDecryptData] = useState({
        cipherText: '',
        privateKey: '',
        result: ''
    });

    const [signData, setSignData] = useState({
        message: '',
        privateKey: '',
        signature: ''
    });

    const [verifyData, setVerifyData] = useState({
        message: '',
        signature: '',
        publicKey: '',
        isValid: false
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

    const handleDownload = (content: BlobPart, filename: string) => {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleGenerateKeys = async () => {
        const userEmail = sessionStorage.getItem('userEmail');
        if (!userEmail) return;
        try {
            const publicKey = await axios({
                method: "GET",
                url: `${process.env.NEXT_PUBLIC_API_URL}/users/public/${userEmail}`,
            });

            setGenerateData({
                publicKey: publicKey.data.publicKey,
                privateKey: "" // no revelar aún
            });
            setShowPrivateKey(false);
        } catch (err) {
            console.error(err);
        }
    };

    const onShowPrivateClick = () => {
        // si ya tenemos la clave privada cargada localmente, solo mostrar
        if (generateData.privateKey) {
            setShowPrivateKey(!showPrivateKey);
            return;
        }
        // si no, pedir contraseña
        setModalPassword("");
        setModalError(null);
        setModalOpen(true);
    };

    const requestPrivateKey = async () => {
        setModalError(null);
        setModalLoading(true);
        const userEmail = sessionStorage.getItem('userEmail');
        if (!userEmail) {
            setModalError("Usuario no autenticado.");
            setModalLoading(false);
            return;
        }

        try {
            const resp = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/users/me/private-key`,
                { password: modalPassword },
                {
                    headers: {
                        'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                    }
                }
            );

            if (resp.data && resp.data.privateKey) {
                setGenerateData(prev => ({ ...prev, privateKey: resp.data.privateKey }));
                setShowPrivateKey(true);
                setModalOpen(false);
            } else {
                setModalError("Clave privada no disponible.");
            }
        } catch (err: any) {
            // Mensaje simple. Ajusta para errores del backend.
            setModalError(err?.response?.data?.message || "Contraseña incorrecta o error de servidor.");
        } finally {
            setModalLoading(false);
        }
    };


    const handleEncrypt = async () => {
        
        const getText = encryptData.text;
        const getPublicKey = encryptData.publicKey;

            const resp = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/rsa/encrypt`,
                { text: getText, publicKey: getPublicKey },
                {
                    headers: {
                        'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                    }
                }
            );


        if (resp.data && resp.data.cipherText) {
            setEncryptData({ ...encryptData, result: resp.data.cipherText });
        }
    };

    const handleDecrypt = async () => {
        const getText = decryptData.cipherText;
        const getPrivateKey = decryptData.privateKey;

        const resp = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/rsa/decrypt`,
            { cipherText: getText, privateKey: getPrivateKey },
            {
                headers: {
                    'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                }
            }
        );
        
        if (resp.data && resp.data.plainText) {
            setDecryptData({ ...decryptData, result: resp.data.plainText });
        }
    };

    const handleSign = async () => {
        const getText = signData.message;
        const getPrivateKey = signData.privateKey;

        const resp = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/rsa/sign`,
            { message: getText, privateKey: getPrivateKey },
            {
                headers: {
                    'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                }
            }
        );

        if (resp.data && resp.data.signature) {
            setSignData({ ...signData, signature: resp.data.signature });
        }
    };

    const handleVerify = async () => {
        const getText = verifyData.message;
        const getSignature = verifyData.signature;
        const getPublicKey = verifyData.publicKey;

        const resp = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/rsa/verify`,
            { message: getText, signature: getSignature, publicKey: getPublicKey },
            {
                headers: {
                    'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                }
            }
        );

        if (resp.data && resp.data.verified) {
            setVerifyData({ ...verifyData, isValid: resp.data.verified });
        }
    };

    const tabs = [
        { id: 'generate', label: 'Generar Claves', icon: Key },
        { id: 'encrypt', label: 'Encriptar', icon: Lock },
        { id: 'decrypt', label: 'Desencriptar', icon: Unlock },
        { id: 'sign', label: 'Firmar', icon: FileSignature },
        { id: 'verify', label: 'Verificar', icon: CheckCircle }
    ];

    return (
        <div className={`min-h-screen ${bgClass} ${textClass} transition-all duration-500`}>
            {/* Floating background elements */}
            <div className="fixed top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-float"></div>
            <div className="fixed bottom-20 right-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-float animation-delay-1000"></div>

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
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                                    <Shield className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold">Firmas Digitales RSA</h1>
                                    <p className="text-xs text-gray-500">Criptografía asimétrica</p>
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
                <div className={`${darkMode ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200'} border rounded-xl p-4 mb-8 animate-fade-in`}>
                    <div className="flex items-start space-x-3">
                        <Sparkles className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className={`text-sm ${textClass} font-medium mb-1`}>Sobre RSA</p>
                            <p className={`text-sm ${textSecondary}`}>
                                RSA es un algoritmo de cifrado asimétrico que utiliza un par de claves: una pública para cifrar y una privada para descifrar.
                                También permite crear firmas digitales para verificar la autenticidad de mensajes.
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
                            className={`flex items-center space-x-2 px-5 py-3 rounded-xl font-medium transition-all ${activeTab === tab.id
                                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg scale-105'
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

                    {/* Generate Keys Tab */}
                    {activeTab === 'generate' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Generar Par de Claves RSA</h3>
                                <p className={textSecondary}>Genera un nuevo par de claves pública y privada para encriptar, desencriptar y firmar mensajes.</p>
                            </div>

                            <button
                                onClick={handleGenerateKeys}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <Key className="w-5 h-5" />
                                <span>Generar Claves</span>
                            </button>

                            {generateData.publicKey && (
                                <div className="space-y-6 animate-fade-in">
                                    {/* Public Key */}
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <label className={`text-sm font-semibold ${textClass} flex items-center space-x-2`}>
                                                <Key className="w-4 h-4 text-green-500" />
                                                <span>Clave Pública</span>
                                            </label>
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => handleCopy(generateData.publicKey, 'publicKey')}
                                                    className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                        }`}
                                                    title="Copiar"
                                                >
                                                    {copiedField === 'publicKey' ? (
                                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                                    ) : (
                                                        <Copy className="w-4 h-4" />
                                                    )}
                                                </button>
                                                <button
                                                    onClick={() => handleDownload(generateData.publicKey, 'public-key.pem')}
                                                    className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                        }`}
                                                    title="Descargar"
                                                >
                                                    <Download className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                        <textarea
                                            value={generateData.publicKey}
                                            readOnly
                                            rows={6}
                                            className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        />
                                        <p className={`text-xs ${textSecondary} mt-2`}>
                                            ✓ Comparte esta clave para que otros puedan encriptar mensajes para ti
                                        </p>
                                    </div>

                                    {/* Private Key */}
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <label className={`text-sm font-semibold ${textClass} flex items-center space-x-2`}>
                                                <Lock className="w-4 h-4 text-red-500" />
                                                <span>Clave Privada</span>
                                            </label>
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={onShowPrivateClick}
                                                    className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                        }`}
                                                    title={showPrivateKey ? 'Ocultar' : 'Mostrar'}
                                                >
                                                    {showPrivateKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                                </button>
                                                <button
                                                    onClick={() => handleCopy(generateData.privateKey, 'privateKey')}
                                                    className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                        }`}
                                                    title="Copiar"
                                                >
                                                    {copiedField === 'privateKey' ? (
                                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                                    ) : (
                                                        <Copy className="w-4 h-4" />
                                                    )}
                                                </button>
                                                <button
                                                    onClick={() => handleDownload(generateData.privateKey, 'private-key.pem')}
                                                    className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                        }`}
                                                    title="Descargar"
                                                >
                                                    <Download className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                        <textarea
                                            value={showPrivateKey ? generateData.privateKey : '••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••'}
                                            readOnly
                                            rows={6}
                                            className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500`}
                                        />
                                        <p className={`text-xs ${textSecondary} mt-2`}>
                                            ⚠️ Mantén esta clave en secreto. Nunca la compartas con nadie.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Encrypt Tab */}
                    {activeTab === 'encrypt' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Encriptar Mensaje</h3>
                                <p className={textSecondary}>Encripta un mensaje usando una clave pública RSA.</p>
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Texto a Encriptar</label>
                                <textarea
                                    value={encryptData.text}
                                    onChange={(e) => setEncryptData({ ...encryptData, text: e.target.value })}
                                    rows={4}
                                    placeholder="Escribe el mensaje que deseas encriptar..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                                />
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Clave Pública del Destinatario</label>
                                <textarea
                                    value={encryptData.publicKey}
                                    onChange={(e) => setEncryptData({ ...encryptData, publicKey: e.target.value })}
                                    rows={5}
                                    placeholder="Pega aquí la clave pública RSA..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                                />
                            </div>

                            <button
                                onClick={handleEncrypt}
                                disabled={!encryptData.text || !encryptData.publicKey}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <Lock className="w-5 h-5" />
                                <span>Encriptar Mensaje</span>
                            </button>

                            {encryptData.result && (
                                <div className="animate-fade-in">
                                    <div className="flex items-center justify-between mb-3">
                                        <label className={`text-sm font-semibold ${textClass} flex items-center space-x-2`}>
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            <span>Mensaje Encriptado</span>
                                        </label>
                                        <button
                                            onClick={() => handleCopy(encryptData.result, 'encrypted')}
                                            className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                }`}
                                        >
                                            {copiedField === 'encrypted' ? (
                                                <CheckCircle className="w-4 h-4 text-green-500" />
                                            ) : (
                                                <Copy className="w-4 h-4" />
                                            )}
                                        </button>
                                    </div>
                                    <div className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm break-all`}>
                                        {encryptData.result}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Decrypt Tab */}
                    {activeTab === 'decrypt' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Desencriptar Mensaje</h3>
                                <p className={textSecondary}>Desencripta un mensaje usando tu clave privada RSA.</p>
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Texto Encriptado</label>
                                <textarea
                                    value={decryptData.cipherText}
                                    onChange={(e) => setDecryptData({ ...decryptData, cipherText: e.target.value })}
                                    rows={4}
                                    placeholder="Pega aquí el texto encriptado..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                                />
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Tu Clave Privada</label>
                                <textarea
                                    value={decryptData.privateKey}
                                    onChange={(e) => setDecryptData({ ...decryptData, privateKey: e.target.value })}
                                    rows={5}
                                    placeholder="Pega aquí tu clave privada RSA..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                                />
                            </div>

                            <button
                                onClick={handleDecrypt}
                                disabled={!decryptData.cipherText || !decryptData.privateKey}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <Unlock className="w-5 h-5" />
                                <span>Desencriptar Mensaje</span>
                            </button>

                            {decryptData.result && (
                                <div className="animate-fade-in">
                                    <div className="flex items-center justify-between mb-3">
                                        <label className={`text-sm font-semibold ${textClass} flex items-center space-x-2`}>
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            <span>Mensaje Desencriptado</span>
                                        </label>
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
                            )}
                        </div>
                    )}

                    {/* Sign Tab */}
                    {activeTab === 'sign' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Firmar Mensaje</h3>
                                <p className={textSecondary}>Crea una firma digital para un mensaje usando tu clave privada.</p>
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Mensaje a Firmar</label>
                                <textarea
                                    value={signData.message}
                                    onChange={(e) => setSignData({ ...signData, message: e.target.value })}
                                    rows={4}
                                    placeholder="Escribe el mensaje que deseas firmar..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                                />
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Tu Clave Privada</label>
                                <textarea
                                    value={signData.privateKey}
                                    onChange={(e) => setSignData({ ...signData, privateKey: e.target.value })}
                                    rows={5}
                                    placeholder="Pega aquí tu clave privada RSA..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                                />
                            </div>

                            <button
                                onClick={handleSign}
                                disabled={!signData.message || !signData.privateKey}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <FileSignature className="w-5 h-5" />
                                <span>Firmar Mensaje</span>
                            </button>

                            {signData.signature && (
                                <div className="animate-fade-in">
                                    <div className="flex items-center justify-between mb-3">
                                        <label className={`text-sm font-semibold ${textClass} flex items-center space-x-2`}>
                                            <CheckCircle className="w-4 h-4 text-green-500" />
                                            <span>Firma Digital Generada</span>
                                        </label>
                                        <button
                                            onClick={() => handleCopy(signData.signature, 'signature')}
                                            className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                }`}
                                        >
                                            {copiedField === 'signature' ? (
                                                <CheckCircle className="w-4 h-4 text-green-500" />
                                            ) : (
                                                <Copy className="w-4 h-4" />
                                            )}
                                        </button>
                                    </div>
                                    <div className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm break-all`}>
                                        {signData.signature}
                                    </div>
                                    <p className={`text-xs ${textSecondary} mt-2`}>
                                        ✓ Comparte esta firma junto con tu mensaje y clave pública para que otros verifiquen su autenticidad
                                    </p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Verify Tab */}
                    {activeTab === 'verify' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Verificar Firma</h3>
                                <p className={textSecondary}>Verifica la autenticidad de un mensaje firmado digitalmente.</p>
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Mensaje Original</label>
                                <textarea
                                    value={verifyData.message}
                                    onChange={(e) => setVerifyData({ ...verifyData, message: e.target.value })}
                                    rows={4}
                                    placeholder="Pega aquí el mensaje original..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                                />
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Firma Digital</label>
                                <textarea
                                    value={verifyData.signature}
                                    onChange={(e) => setVerifyData({ ...verifyData, signature: e.target.value })}
                                    rows={3}
                                    placeholder="Pega aquí la firma digital..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                                />
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Clave Pública del Firmante</label>
                                <textarea
                                    value={verifyData.publicKey}
                                    onChange={(e) => setVerifyData({ ...verifyData, publicKey: e.target.value })}
                                    rows={5}
                                    placeholder="Pega aquí la clave pública..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
                                />
                            </div>

                            <button
                                onClick={handleVerify}
                                disabled={!verifyData.message || !verifyData.signature || !verifyData.publicKey}
                                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <CheckCircle className="w-5 h-5" />
                                <span>Verificar Firma</span>
                            </button>

                            {verifyData.isValid !== null && (
                                <div className={`p-6 rounded-xl border-2 flex items-start space-x-4 animate-fade-in ${verifyData.isValid
                                        ? darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-500'
                                        : darkMode ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-500'
                                    }`}>
                                    {verifyData.isValid ? (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                                <CheckCircle className="w-7 h-7 text-white" />
                                            </div>
                                            <div>
                                                <h4 className={`text-lg font-bold ${textClass} mb-1`}>✓ Firma Válida</h4>
                                                <p className={textSecondary}>
                                                    El mensaje es auténtico y no ha sido modificado. La firma corresponde a la clave pública proporcionada.
                                                </p>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
                                                <XCircle className="w-7 h-7 text-white" />
                                            </div>
                                            <div>
                                                <h4 className={`text-lg font-bold ${textClass} mb-1`}>✗ Firma Inválida</h4>
                                                <p className={textSecondary}>
                                                    El mensaje ha sido modificado o la firma no corresponde a la clave pública. No se puede verificar la autenticidad.
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
            {modalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/50" onClick={() => !modalLoading && setModalOpen(false)} />
                    <div className={`relative max-w-md w-full p-6 rounded-2xl ${cardBg} border ${borderColor} shadow-xl`}>
                        <h3 className={`text-lg font-semibold ${textClass} mb-2`}>Confirmar contraseña</h3>
                        <p className={`text-sm ${textSecondary} mb-4`}>Introduce tu contraseña para revelar la clave privada.</p>

                        <input
                            type="password"
                            value={modalPassword}
                            onChange={(e) => setModalPassword(e.target.value)}
                            placeholder="Contraseña"
                            className={`w-full px-4 py-3 ${inputBg} border rounded-lg ${textClass} mb-3`}
                            disabled={modalLoading}
                        />

                        {modalError && <p className="text-sm text-red-500 mb-3">{modalError}</p>}

                        <div className="flex gap-2">
                            <button onClick={() => requestPrivateKey()} disabled={modalLoading || !modalPassword} className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg font-semibold">
                                {modalLoading ? 'Verificando...' : 'Verificar y Mostrar'}
                            </button>
                            <button onClick={() => !modalLoading && setModalOpen(false)} disabled={modalLoading} className="flex-1 bg-gray-200 py-2 rounded-lg">
                                Cancelar
                            </button>
                        </div>
                    </div>
                </div>
            )}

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
        .animation-delay-1000 { animation-delay: 1000ms; }
      `}</style>
        </div>
    );
}