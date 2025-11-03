"use client";

import React, { useEffect, useState } from 'react';
import { Moon, Sun, ArrowLeft, Hash, FileText, Upload, CheckCircle, XCircle, Copy, Sparkles, Shield, Info, X } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';

export default function HashModule() {
    const [darkMode, setDarkMode] = useState(false);
    const [activeTab, setActiveTab] = useState('text');
    const [copiedField, setCopiedField] = useState("");

    // Estados para hash desde texto
    const [textHashData, setTextHashData] = useState({
        input: '',
        result: ''
    });

    // Estados para hash desde archivo
    const [fileHashData, setFileHashData] = useState<{ file: File | null; fileName: string; result: string }>({
        file: null,
        fileName: '',
        result: ''
    });

    // Estados para verificar integridad
    const [verifyData, setVerifyData] = useState<{ originalHash: string; currentHash: string; result: boolean | null }>({
        originalHash: '',
        currentHash: '',
        result: null
    });

    // Estados para verificar archivo
    const [verifyFileData, setVerifyFileData] = useState<{ file: File | null; fileName: string; hash: string; result: boolean | null }>({
        file: null,
        fileName: '',
        hash: '',
        result: null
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

    const handleGenerateTextHash = async () => {

        const getText = textHashData.input;

        const resp = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/hash/generate/text`,
            { text: getText },
            {
                headers: {
                    'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                }
            }
        );

        if (resp.data && resp.data.hash) {
            setTextHashData({
                ...textHashData,
                result: resp.data.hash
            });
        }
    };

    const handleGenerateFileHash = async () => {
        if (fileHashData.file) {
            const formData = new FormData();
            formData.append('file', fileHashData.file);

            const resp = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/hash/generate/file`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                    }
                }
            );

            if (resp.data && resp.data.hash) {
                setFileHashData({
                    ...fileHashData,
                    result: resp.data.hash
                });
            }
        }
    };


    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>, isVerify = false) => {
        const file = e.target.files?.[0] ?? null;
        if (file) {
            if (isVerify) {
                setVerifyFileData({
                    ...verifyFileData,
                    file: file,
                    fileName: file.name
                });
            } else {
                setFileHashData({
                    ...fileHashData,
                    file: file,
                    fileName: file.name,
                    result: ''
                });
            }
        }
    };

    const handleRemoveFile = (isVerify = false) => {
        if (isVerify) {
            setVerifyFileData({
                ...verifyFileData,
                file: null,
                fileName: '',
                result: null
            });
        } else {
            setFileHashData({
                ...fileHashData,
                file: null,
                fileName: '',
                result: ''
            });
        }
    };

    const handleVerifyHash = async () => {

        const getCurrentHash = verifyData.currentHash;
        const getOriginalHash = verifyData.originalHash;

        const resp = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/hash/verify`,
            { currentHash: getCurrentHash, originalHash: getOriginalHash },
            {
                headers: {
                    'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                }
            }
        );

        if (resp.data && resp.data.verified) {
            setVerifyData({
                ...verifyData,
                result: resp.data.verified
            });
        }
    };

    const handleVerifyFileHash = async () => {
        const getOriginalHash = verifyFileData.hash;
        const getCurrentFile = verifyFileData.file;


        if(!getCurrentFile) return;

        const formData = new FormData();
        formData.append('file', getCurrentFile);
        formData.append('hash', getOriginalHash);
        const resp = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/hash/verify/file`,
            formData,
            {
                headers: {
                    'Authorization': `Bearer ${sessionStorage.getItem('token')}`
                }
            }
        );

        if (resp.data && resp.data.valid) {
            setVerifyFileData({
                ...verifyFileData,
                result: resp.data.valid
            });
        }
    };

    const tabs = [
        { id: 'text', label: 'Desde Texto', icon: FileText },
        { id: 'file', label: 'Desde Archivo', icon: Upload },
        { id: 'verify', label: 'Verificar Hash', icon: CheckCircle },
        { id: 'verifyFile', label: 'Verificar Archivo', icon: Shield }
    ];

    return (
        <div className={`min-h-screen ${bgClass} ${textClass} transition-all duration-500`}>
            {/* Floating background elements */}
            <div className="fixed top-20 left-20 w-64 h-64 bg-green-500/10 rounded-full blur-3xl animate-float"></div>
            <div className="fixed bottom-20 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-float animation-delay-1000"></div>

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
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                                    <Hash className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h1 className="text-xl font-bold">Generador de HASH</h1>
                                    <p className="text-xs text-gray-500">SHA-256 Cryptographic Hash</p>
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
                <div className={`${darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200'} border rounded-xl p-4 mb-8 animate-fade-in`}>
                    <div className="flex items-start space-x-3">
                        <Sparkles className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <div>
                            <p className={`text-sm ${textClass} font-medium mb-1`}>Sobre SHA-256</p>
                            <p className={`text-sm ${textSecondary}`}>
                                SHA-256 es una función hash criptográfica que genera una huella digital única de 256 bits para cualquier dato.
                                Ideal para verificar integridad de archivos, crear firmas digitales y garantizar que los datos no han sido alterados.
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
                                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg scale-105'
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

                    {/* Hash from Text Tab */}
                    {activeTab === 'text' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Generar Hash desde Texto</h3>
                                <p className={textSecondary}>Crea un hash SHA-256 único para cualquier texto o mensaje.</p>
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Texto de Entrada</label>
                                <textarea
                                    value={textHashData.input}
                                    onChange={(e) => setTextHashData({ ...textHashData, input: e.target.value })}
                                    rows={6}
                                    placeholder="Escribe o pega el texto para generar su hash SHA-256..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none`}
                                />
                                <div className="flex items-center justify-between mt-2">
                                    <p className={`text-xs ${textSecondary}`}>
                                        {textHashData.input.length} caracteres
                                    </p>
                                    {textHashData.input && (
                                        <button
                                            onClick={() => setTextHashData({ ...textHashData, input: '', result: '' })}
                                            className={`text-xs ${textSecondary} hover:text-red-500 transition-colors`}
                                        >
                                            Limpiar
                                        </button>
                                    )}
                                </div>
                            </div>

                            <button
                                onClick={handleGenerateTextHash}
                                disabled={!textHashData.input}
                                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <Hash className="w-5 h-5" />
                                <span>Generar Hash SHA-256</span>
                            </button>

                            {textHashData.result && (
                                <div className="space-y-4 animate-fade-in">
                                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200'} border flex items-center space-x-3`}>
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                        <p className={`text-sm ${textClass}`}>
                                            ✓ Hash generado exitosamente
                                        </p>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className={`text-sm font-semibold ${textClass}`}>Hash SHA-256</label>
                                            <button
                                                onClick={() => handleCopy(textHashData.result, 'textHash')}
                                                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                    }`}
                                            >
                                                {copiedField === 'textHash' ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <Copy className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                        <div className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm break-all`}>
                                            {textHashData.result}
                                        </div>
                                        <p className={`text-xs ${textSecondary} mt-2`}>
                                            💡 Este hash es único para este texto. Cualquier cambio, incluso de un solo carácter, generará un hash completamente diferente.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Hash from File Tab */}
                    {activeTab === 'file' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Generar Hash desde Archivo</h3>
                                <p className={textSecondary}>Obtén el hash SHA-256 de cualquier archivo para verificar su integridad.</p>
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-3`}>Seleccionar Archivo</label>

                                {!fileHashData.file ? (
                                    <div className={`border-2 border-dashed ${darkMode ? 'border-gray-600 hover:border-green-500' : 'border-gray-300 hover:border-green-400'} rounded-xl p-12 text-center transition-all cursor-pointer`}>
                                        <input
                                            type="file"
                                            onChange={handleFileSelect}
                                            className="hidden"
                                            id="file-upload"
                                        />
                                        <label htmlFor="file-upload" className="cursor-pointer">
                                            <Upload className={`w-16 h-16 mx-auto mb-4 ${textSecondary}`} />
                                            <p className={`text-lg ${textClass} mb-2`}>
                                                Haz clic para subir un archivo
                                            </p>
                                            <p className={`text-sm ${textSecondary}`}>
                                                Cualquier tipo de archivo es compatible
                                            </p>
                                        </label>
                                    </div>
                                ) : (
                                    <div className={`${inputBg} border rounded-xl p-6`}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                                                    <FileText className="w-6 h-6 text-white" />
                                                </div>
                                                <div>
                                                    <p className={`font-medium ${textClass}`}>{fileHashData.fileName}</p>
                                                    <p className={`text-xs ${textSecondary}`}>Listo para generar hash</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleRemoveFile(false)}
                                                className={`p-2 rounded-lg transition-all hover:scale-110 hover:bg-red-500/20 ${textSecondary} hover:text-red-500`}
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={handleGenerateFileHash}
                                disabled={!fileHashData.file}
                                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <Hash className="w-5 h-5" />
                                <span>Generar Hash del Archivo</span>
                            </button>

                            {fileHashData.result && (
                                <div className="space-y-4 animate-fade-in">
                                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200'} border flex items-center space-x-3`}>
                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                                        <p className={`text-sm ${textClass}`}>
                                            ✓ Hash del archivo generado exitosamente
                                        </p>
                                    </div>

                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className={`text-sm font-semibold ${textClass}`}>Hash SHA-256</label>
                                            <button
                                                onClick={() => handleCopy(fileHashData.result, 'fileHash')}
                                                className={`p-2 rounded-lg transition-all hover:scale-110 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                                                    }`}
                                            >
                                                {copiedField === 'fileHash' ? (
                                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <Copy className="w-4 h-4" />
                                                )}
                                            </button>
                                        </div>
                                        <div className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm break-all`}>
                                            {fileHashData.result}
                                        </div>
                                        <p className={`text-xs ${textSecondary} mt-2`}>
                                            💡 Guarda este hash para verificar la integridad del archivo en el futuro.
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Verify Hash Tab */}
                    {activeTab === 'verify' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Verificar Integridad de Hash</h3>
                                <p className={textSecondary}>Compara dos hashes para verificar si los datos son idénticos.</p>
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Hash Original</label>
                                <textarea
                                    value={verifyData.originalHash}
                                    onChange={(e) => setVerifyData({ ...verifyData, originalHash: e.target.value })}
                                    rows={3}
                                    placeholder="Pega aquí el hash original que deseas verificar..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none`}
                                />
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Hash Actual/Nuevo</label>
                                <textarea
                                    value={verifyData.currentHash}
                                    onChange={(e) => setVerifyData({ ...verifyData, currentHash: e.target.value })}
                                    rows={3}
                                    placeholder="Pega aquí el hash actual para comparar..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none`}
                                />
                            </div>

                            <button
                                onClick={handleVerifyHash}
                                disabled={!verifyData.originalHash || !verifyData.currentHash}
                                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <CheckCircle className="w-5 h-5" />
                                <span>Verificar Integridad</span>
                            </button>

                            {verifyData.result !== null && (
                                <div className={`p-6 rounded-xl border-2 flex items-start space-x-4 animate-fade-in ${verifyData.result
                                        ? darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-500'
                                        : darkMode ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-500'
                                    }`}>
                                    {verifyData.result ? (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                                <CheckCircle className="w-7 h-7 text-white" />
                                            </div>
                                            <div>
                                                <h4 className={`text-lg font-bold ${textClass} mb-1`}>✓ Hashes Coinciden</h4>
                                                <p className={textSecondary}>
                                                    Los datos son idénticos. El archivo o texto no ha sido modificado desde que se generó el hash original.
                                                </p>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
                                                <XCircle className="w-7 h-7 text-white" />
                                            </div>
                                            <div>
                                                <h4 className={`text-lg font-bold ${textClass} mb-1`}>✗ Hashes No Coinciden</h4>
                                                <p className={textSecondary}>
                                                    Los datos han sido modificados o son diferentes. Los hashes no corresponden al mismo contenido.
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Verify File Tab */}
                    {activeTab === 'verifyFile' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Verificar Hash de Archivo</h3>
                                <p className={textSecondary}>Verifica que un archivo no ha sido modificado comparando su hash actual con el original.</p>
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-3`}>Seleccionar Archivo a Verificar</label>

                                {!verifyFileData.file ? (
                                    <div className={`border-2 border-dashed ${darkMode ? 'border-gray-600 hover:border-green-500' : 'border-gray-300 hover:border-green-400'} rounded-xl p-12 text-center transition-all cursor-pointer`}>
                                        <input
                                            type="file"
                                            onChange={(e) => handleFileSelect(e, true)}
                                            className="hidden"
                                            id="file-verify-upload"
                                        />
                                        <label htmlFor="file-verify-upload" className="cursor-pointer">
                                            <Shield className={`w-16 h-16 mx-auto mb-4 ${textSecondary}`} />
                                            <p className={`text-lg ${textClass} mb-2`}>
                                                Selecciona el archivo a verificar
                                            </p>
                                            <p className={`text-sm ${textSecondary}`}>
                                                Compararemos su hash con el que proporciones
                                            </p>
                                        </label>
                                    </div>
                                ) : (
                                    <div className={`${inputBg} border rounded-xl p-6`}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                                                    <FileText className="w-6 h-6 text-white" />
                                                </div>
                                                <div>
                                                    <p className={`font-medium ${textClass}`}>{verifyFileData.fileName}</p>
                                                    <p className={`text-xs ${textSecondary}`}>Listo para verificar</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleRemoveFile(true)}
                                                className={`p-2 rounded-lg transition-all hover:scale-110 hover:bg-red-500/20 ${textSecondary} hover:text-red-500`}
                                            >
                                                <X className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className={`block text-sm font-semibold ${textClass} mb-2`}>Hash Original del Archivo</label>
                                <textarea
                                    value={verifyFileData.hash}
                                    onChange={(e) => setVerifyFileData({ ...verifyFileData, hash: e.target.value })}
                                    rows={3}
                                    placeholder="Pega aquí el hash original del archivo..."
                                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} placeholder-gray-500 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none`}
                                />
                                <p className={`text-xs ${textSecondary} mt-2`}>
                                    Este es el hash que se generó originalmente para el archivo
                                </p>
                            </div>

                            <button
                                onClick={handleVerifyFileHash}
                                disabled={!verifyFileData.file || !verifyFileData.hash}
                                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                            >
                                <Shield className="w-5 h-5" />
                                <span>Verificar Archivo</span>
                            </button>

                            {verifyFileData.result !== null && (
                                <div className={`p-6 rounded-xl border-2 flex items-start space-x-4 animate-fade-in ${verifyFileData.result
                                        ? darkMode ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-500'
                                        : darkMode ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-500'
                                    }`}>
                                    {verifyFileData.result ? (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                                <CheckCircle className="w-7 h-7 text-white" />
                                            </div>
                                            <div>
                                                <h4 className={`text-lg font-bold ${textClass} mb-1`}>✓ Archivo Verificado</h4>
                                                <p className={textSecondary}>
                                                    El archivo es auténtico y no ha sido modificado. El hash coincide con el original.
                                                </p>
                                                <div className={`mt-3 p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>
                                                    <p className={`text-xs ${textSecondary} mb-1`}>Archivo verificado:</p>
                                                    <p className={`text-sm ${textClass} font-medium`}>{verifyFileData.fileName}</p>
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0">
                                                <XCircle className="w-7 h-7 text-white" />
                                            </div>
                                            <div>
                                                <h4 className={`text-lg font-bold ${textClass} mb-1`}>✗ Archivo Modificado</h4>
                                                <p className={textSecondary}>
                                                    ⚠️ El archivo ha sido alterado o no coincide con el original. No uses este archivo si esperabas que fuera auténtico.
                                                </p>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    )}

                </div>

                {/* Use Cases Section */}
                <div className={`${cardBg} rounded-xl p-6 border ${borderColor} mt-8 animate-fade-in animation-delay-500`}>
                    <h3 className={`text-lg font-bold ${textClass} mb-4 flex items-center space-x-2`}>
                        <Info className="w-5 h-5 text-green-500" />
                        <span>Casos de Uso Comunes</span>
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-green-500 font-bold text-sm">1</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>Verificación de Descargas</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    Verifica que los archivos descargados no han sido alterados comparando su hash con el proporcionado por el proveedor.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-green-500 font-bold text-sm">2</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>Detección de Cambios</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    Identifica si un documento o archivo ha sido modificado desde su versión original.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-green-500 font-bold text-sm">3</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>Integridad de Backups</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    Asegura que tus copias de seguridad no se han corrompido con el tiempo.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-green-500 font-bold text-sm">4</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>Seguridad de Software</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    Verifica que el software descargado es legítimo y no ha sido infectado con malware.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-green-500 font-bold text-sm">5</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>Control de Versiones</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    Identifica versiones únicas de archivos mediante su huella digital.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start space-x-3">
                            <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-green-500 font-bold text-sm">6</span>
                            </div>
                            <div>
                                <p className={`text-sm font-medium ${textClass} mb-1`}>Contratos Digitales</p>
                                <p className={`text-xs ${textSecondary}`}>
                                    Prueba que un documento no ha sido alterado después de ser firmado o acordado.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Important Notes */}
                <div className={`${darkMode ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200'} border rounded-xl p-6 mt-6 animate-fade-in animation-delay-600`}>
                    <h3 className={`text-base font-bold ${textClass} mb-3 flex items-center space-x-2`}>
                        <Shield className="w-5 h-5 text-blue-500" />
                        <span>Notas Importantes sobre SHA-256</span>
                    </h3>
                    <ul className={`space-y-2 text-sm ${textSecondary}`}>
                        <li className="flex items-start space-x-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>SHA-256 es una función unidireccional: no se puede revertir el hash para obtener el contenido original</span>
                        </li>
                        <li className="flex items-start space-x-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>Incluso un cambio mínimo en el contenido produce un hash completamente diferente</span>
                        </li>
                        <li className="flex items-start space-x-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>Es computacionalmente imposible crear dos contenidos diferentes que produzcan el mismo hash</span>
                        </li>
                        <li className="flex items-start space-x-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>Los hashes SHA-256 siempre tienen 64 caracteres hexadecimales (256 bits)</span>
                        </li>
                    </ul>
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
        .animation-delay-600 { animation-delay: 600ms; }
        .animation-delay-1000 { animation-delay: 1000ms; }
      `}</style>
        </div>
    );
}