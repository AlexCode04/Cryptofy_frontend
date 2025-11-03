"use client";

import React, { useState, useEffect } from 'react';
import { Lock, Key, Hash, Shield, CheckCircle, AlertTriangle, Zap, FileText, Code, ChevronRight, Menu, X, Moon, Sun, ArrowRight, Server, Users, Database, Mail, CreditCard, FileCheck } from 'lucide-react';
import Link from 'next/link';

export default function CryptoMethodsGuide() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeTab, setActiveTab] = useState<'aes' | 'rsa' | 'hash'>('aes');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const savedMode = typeof window !== 'undefined' && window.localStorage.getItem('darkMode');
    if (savedMode === 'true') {
      setDarkMode(true);
    }
  }, []);

  const changeMode = () => {
    const newMode = !darkMode;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('darkMode', newMode.toString());
    }
    setDarkMode(newMode);
  };

  const bgClass = darkMode 
    ? 'bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900' 
    : 'bg-gradient-to-br from-gray-50 via-white to-gray-100';
  
  const textClass = darkMode ? 'text-white' : 'text-gray-900';
  const textSecondary = darkMode ? 'text-gray-300' : 'text-gray-600';
  const cardBg = darkMode ? 'bg-gray-800/50' : 'bg-white';
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';
  const codeBg = darkMode ? 'bg-gray-900/50' : 'bg-gray-100';

  const methods = {
    aes: {
      title: 'AES (Advanced Encryption Standard)',
      subtitle: 'Encriptación Simétrica',
      icon: <Lock className="w-12 h-12" />,
      color: 'blue',
      description: 'AES es el estándar de encriptación más utilizado en el mundo, adoptado por gobiernos y organizaciones de todo el planeta para proteger información sensible.',
      
      whatIs: {
        title: '¿Qué es AES?',
        content: 'AES (Advanced Encryption Standard) es un algoritmo de cifrado simétrico, lo que significa que utiliza la misma clave para encriptar y desencriptar datos. Fue establecido por el Instituto Nacional de Estándares y Tecnología (NIST) de EE.UU. en 2001 y reemplazó al antiguo estándar DES.',
        keyPoints: [
          'Usa una sola clave secreta para cifrar y descifrar',
          'Soporta claves de 128, 192 y 256 bits',
          'AES-256 es prácticamente imposible de romper por fuerza bruta',
          'Procesa datos en bloques de 128 bits'
        ]
      },

      howWorks: {
        title: '¿Cómo funciona?',
        steps: [
          {
            number: '1',
            title: 'Generación de Clave',
            description: 'Se crea una clave secreta que ambas partes deben conocer'
          },
          {
            number: '2',
            title: 'Cifrado por Bloques',
            description: 'Los datos se dividen en bloques de 128 bits que se procesan individualmente'
          },
          {
            number: '3',
            title: 'Rondas de Transformación',
            description: 'Cada bloque pasa por múltiples rondas de sustitución, permutación y mezcla (10, 12 o 14 rondas según el tamaño de clave)'
          },
          {
            number: '4',
            title: 'Texto Cifrado',
            description: 'El resultado es un texto ilegible sin la clave correcta'
          }
        ]
      },

      useCases: [
        {
          icon: <Database className="w-6 h-6" />,
          title: 'Bases de Datos',
          description: 'Protección de información sensible almacenada'
        },
        {
          icon: <FileText className="w-6 h-6" />,
          title: 'Archivos',
          description: 'Encriptación de documentos confidenciales'
        },
        {
          icon: <Server className="w-6 h-6" />,
          title: 'Comunicaciones',
          description: 'Cifrado de datos en tránsito (HTTPS, VPNs)'
        },
        {
          icon: <CreditCard className="w-6 h-6" />,
          title: 'Pagos',
          description: 'Protección de transacciones financieras'
        }
      ],

      importance: [
        'Es el estándar adoptado por el gobierno de EE.UU. para información clasificada',
        'Velocidad: Es extremadamente rápido tanto en hardware como en software',
        'Seguridad probada: Más de 20 años sin vulnerabilidades significativas',
        'Amplio soporte: Implementado en casi todas las plataformas y lenguajes'
      ],

      codeExample: `// Ejemplo de uso con Cryptofy API
const encryptData = async (text, secretKey) => {
  const response = await fetch('/api/aes/encrypt', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      text: text,
      key: secretKey,
      mode: 'CBC' // o 'CTR'
    })
  });
  
  const { cipherText, iv } = await response.json();
  return { cipherText, iv };
};

// Encriptar
const result = await encryptData(
  'Información confidencial',
  'mi-clave-super-segura-123'
);`
    },

    rsa: {
      title: 'RSA (Rivest-Shamir-Adleman)',
      subtitle: 'Encriptación Asimétrica',
      icon: <Key className="w-12 h-12" />,
      color: 'purple',
      description: 'RSA revolucionó la criptografía al introducir el concepto de clave pública y privada, permitiendo comunicaciones seguras sin necesidad de compartir secretos previamente.',

      whatIs: {
        title: '¿Qué es RSA?',
        content: 'RSA es un algoritmo de cifrado asimétrico que utiliza un par de claves: una pública para cifrar y una privada para descifrar. Fue creado en 1977 por Ron Rivest, Adi Shamir y Leonard Adleman, y se basa en la dificultad matemática de factorizar números primos grandes.',
        keyPoints: [
          'Utiliza dos claves diferentes: pública y privada',
          'La clave pública se puede compartir libremente',
          'Solo la clave privada puede descifrar los mensajes',
          'También permite firmas digitales para verificar autenticidad'
        ]
      },

      howWorks: {
        title: '¿Cómo funciona?',
        steps: [
          {
            number: '1',
            title: 'Generación de Claves',
            description: 'Se generan dos claves matemáticamente relacionadas: pública y privada'
          },
          {
            number: '2',
            title: 'Cifrado con Clave Pública',
            description: 'Cualquiera puede cifrar mensajes usando la clave pública del destinatario'
          },
          {
            number: '3',
            title: 'Descifrado con Clave Privada',
            description: 'Solo el poseedor de la clave privada puede descifrar el mensaje'
          },
          {
            number: '4',
            title: 'Firma Digital (opcional)',
            description: 'El remitente puede firmar con su clave privada para probar autenticidad'
          }
        ]
      },

      useCases: [
        {
          icon: <Mail className="w-6 h-6" />,
          title: 'Email Seguro',
          description: 'Cifrado end-to-end en sistemas como PGP'
        },
        {
          icon: <Shield className="w-6 h-6" />,
          title: 'SSL/TLS',
          description: 'Establecimiento de conexiones HTTPS seguras'
        },
        {
          icon: <FileCheck className="w-6 h-6" />,
          title: 'Firmas Digitales',
          description: 'Autenticación de documentos y software'
        },
        {
          icon: <Users className="w-6 h-6" />,
          title: 'Autenticación',
          description: 'Sistemas de login sin compartir contraseñas'
        }
      ],

      importance: [
        'Elimina el problema de compartir claves secretas de forma segura',
        'Permite comunicación segura entre desconocidos (no se necesita canal seguro previo)',
        'Base de la infraestructura de Internet moderna (SSL/TLS)',
        'Firmas digitales proporcionan no-repudio (prueba de autoría)'
      ],

      codeExample: `// Ejemplo de uso con Cryptofy API
// 1. Generar par de claves
const generateKeys = async () => {
  const response = await fetch('/api/rsa/generate-keys', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN'
    }
  });
  return await response.json();
};

// 2. Encriptar con clave pública
const encryptMessage = async (text, publicKey) => {
  const response = await fetch('/api/rsa/encrypt', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text, publicKey })
  });
  return await response.json();
};

// 3. Firmar documento
const signDocument = async (message, privateKey) => {
  const response = await fetch('/api/rsa/sign', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ message, privateKey })
  });
  return await response.json();
};`
    },

    hash: {
      title: 'SHA-256 (Secure Hash Algorithm)',
      subtitle: 'Función Hash Criptográfica',
      icon: <Hash className="w-12 h-12" />,
      color: 'indigo',
      description: 'Las funciones hash son fundamentales para verificar la integridad de datos, almacenar contraseñas de forma segura y crear blockchains. SHA-256 es el estándar de oro en esta categoría.',

      whatIs: {
        title: '¿Qué es SHA-256?',
        content: 'SHA-256 (Secure Hash Algorithm 256-bit) es una función hash criptográfica que toma una entrada de cualquier tamaño y produce una salida de longitud fija de 256 bits (64 caracteres hexadecimales). Es una función unidireccional: fácil de calcular en un sentido, pero prácticamente imposible de revertir.',
        keyPoints: [
          'Produce siempre una salida de 256 bits sin importar el tamaño de entrada',
          'Es determinista: la misma entrada siempre produce el mismo hash',
          'Es irreversible: no se puede obtener el dato original del hash',
          'Cambios mínimos en la entrada generan hashes completamente diferentes'
        ]
      },

      howWorks: {
        title: '¿Cómo funciona?',
        steps: [
          {
            number: '1',
            title: 'Entrada de Datos',
            description: 'Se recibe cualquier tipo de información (texto, archivo, etc.)'
          },
          {
            number: '2',
            title: 'Procesamiento',
            description: 'El algoritmo procesa los datos a través de múltiples rondas de operaciones matemáticas complejas'
          },
          {
            number: '3',
            title: 'Salida Fija',
            description: 'Se genera una cadena única de 64 caracteres hexadecimales'
          },
          {
            number: '4',
            title: 'Verificación',
            description: 'Comparando hashes se puede verificar si los datos son idénticos'
          }
        ]
      },

      useCases: [
        {
          icon: <Lock className="w-6 h-6" />,
          title: 'Contraseñas',
          description: 'Almacenamiento seguro sin guardar el texto plano'
        },
        {
          icon: <FileCheck className="w-6 h-6" />,
          title: 'Verificación de Archivos',
          description: 'Comprobar que un archivo no ha sido modificado'
        },
        {
          icon: <Database className="w-6 h-6" />,
          title: 'Blockchain',
          description: 'Base de Bitcoin y otras criptomonedas'
        },
        {
          icon: <Shield className="w-6 h-6" />,
          title: 'Certificados Digitales',
          description: 'Verificación de integridad en SSL/TLS'
        }
      ],

      importance: [
        'Integridad de datos: Detecta cualquier modificación, por pequeña que sea',
        'Almacenamiento seguro: Nunca se guardan contraseñas en texto plano',
        'Eficiencia: Rápido de calcular, imposible de revertir',
        'Blockchain: Fundamento de las criptomonedas y contratos inteligentes'
      ],

      codeExample: `// Ejemplo de uso con Cryptofy API
// 1. Generar hash de texto
const hashText = async (text) => {
  const response = await fetch('/api/hash/generate/text', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text })
  });
  return await response.json();
};

// 2. Verificar hash
const verifyHash = async (originalHash, currentHash) => {
  const response = await fetch('/api/hash/verify', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ originalHash, currentHash })
  });
  return await response.json();
};

// 3. Hash de archivo
const hashFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('/api/hash/generate/file', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer YOUR_TOKEN'
    },
    body: formData
  });
  return await response.json();
};`
    }
  };

  const currentMethod = methods[activeTab];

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
            <Link href="/" className="flex items-center space-x-2">
            <div className="flex items-center space-x-2">
              <Shield className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Cryptofy
              </span>
            </div>
            </Link>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className={`hover:text-blue-600 transition-colors ${textSecondary}`}>Inicio</Link>
              <Link href="#methods" className={`hover:text-blue-600 transition-colors ${textSecondary}`}>Métodos</Link>
              <Link href="/docs/api" className={`hover:text-blue-600 transition-colors ${textSecondary}`}>API</Link>

              <button
                onClick={changeMode}
                className={`p-2 rounded-lg transition-all hover:scale-110 ${
                  darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-2">
              <button 
                onClick={changeMode}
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
            <div className="md:hidden py-4 space-y-4">
              <a href="#" className={`block hover:text-blue-600 ${textSecondary}`}>Inicio</a>
              <a href="#methods" className={`block hover:text-blue-600 ${textSecondary}`}>Métodos</a>
              <a href="#" className={`block hover:text-blue-600 ${textSecondary}`}>API</a>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-700 rounded-full">
            <span className="text-indigo-700 dark:text-indigo-400 text-sm font-semibold">
              <Code className="w-4 h-4 inline mr-2" />
              Guía Completa de Criptografía
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Métodos
            <br />
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Criptográficos
            </span>
          </h1>
          
          <p className={`text-xl mb-10 max-w-3xl mx-auto ${textSecondary}`}>
            Aprende cómo funcionan los algoritmos criptográficos más importantes, cuándo usarlos y por qué son fundamentales para la seguridad digital
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setActiveTab('aes')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 flex items-center ${
                activeTab === 'aes'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : `${cardBg} border ${borderColor}`
              }`}
            >
              <Lock className="w-5 h-5 mr-2" />
              AES
            </button>
            <button
              onClick={() => setActiveTab('rsa')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 flex items-center ${
                activeTab === 'rsa'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : `${cardBg} border ${borderColor}`
              }`}
            >
              <Key className="w-5 h-5 mr-2" />
              RSA
            </button>
            <button
              onClick={() => setActiveTab('hash')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 flex items-center ${
                activeTab === 'hash'
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : `${cardBg} border ${borderColor}`
              }`}
            >
              <Hash className="w-5 h-5 mr-2" />
              SHA-256
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section id="methods" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Method Header */}
          <div className={`${cardBg} border ${borderColor} rounded-2xl p-8 mb-8 shadow-xl`}>
            <div className="flex items-start gap-6">
              <div className={`p-4 rounded-xl ${
                currentMethod.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' :
                currentMethod.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600' :
                'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600'
              }`}>
                {currentMethod.icon}
              </div>
              <div className="flex-1">
                <h2 className="text-4xl font-bold mb-2">{currentMethod.title}</h2>
                <p className={`text-xl mb-4 ${textSecondary}`}>{currentMethod.subtitle}</p>
                <p className={textSecondary}>{currentMethod.description}</p>
              </div>
            </div>
          </div>

          {/* What Is */}
          <div className={`${cardBg} border ${borderColor} rounded-2xl p-8 mb-8 shadow-lg`}>
            <h3 className="text-2xl font-bold mb-4 flex items-center">
              <CheckCircle className={`w-6 h-6 mr-3 ${
                currentMethod.color === 'blue' ? 'text-blue-600' :
                currentMethod.color === 'purple' ? 'text-purple-600' :
                'text-indigo-600'
              }`} />
              {currentMethod.whatIs.title}
            </h3>
            <p className={`mb-6 ${textSecondary} text-lg`}>{currentMethod.whatIs.content}</p>
            <div className="grid md:grid-cols-2 gap-4">
              {currentMethod.whatIs.keyPoints.map((point, idx) => (
                <div key={idx} className={`flex items-start p-4 rounded-lg ${codeBg}`}>
                  <ArrowRight className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                    currentMethod.color === 'blue' ? 'text-blue-600' :
                    currentMethod.color === 'purple' ? 'text-purple-600' :
                    'text-indigo-600'
                  }`} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* How It Works */}
          <div className={`${cardBg} border ${borderColor} rounded-2xl p-8 mb-8 shadow-lg`}>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <Zap className={`w-6 h-6 mr-3 ${
                currentMethod.color === 'blue' ? 'text-blue-600' :
                currentMethod.color === 'purple' ? 'text-purple-600' :
                'text-indigo-600'
              }`} />
              {currentMethod.howWorks.title}
            </h3>
            <div className="space-y-6">
              {currentMethod.howWorks.steps.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0 ${
                    currentMethod.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' :
                    currentMethod.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600' :
                    'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600'
                  }`}>
                    {step.number}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold mb-1">{step.title}</h4>
                    <p className={textSecondary}>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div className={`${cardBg} border ${borderColor} rounded-2xl p-8 mb-8 shadow-lg`}>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <FileText className={`w-6 h-6 mr-3 ${
                currentMethod.color === 'blue' ? 'text-blue-600' :
                currentMethod.color === 'purple' ? 'text-purple-600' :
                'text-indigo-600'
              }`} />
              Casos de Uso
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {currentMethod.useCases.map((useCase, idx) => (
                <div key={idx} className={`p-6 rounded-xl border ${borderColor} hover:shadow-lg transition-all`}>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                    currentMethod.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' :
                    currentMethod.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600' :
                    'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600'
                  }`}>
                    {useCase.icon}
                  </div>
                  <h4 className="text-lg font-bold mb-2">{useCase.title}</h4>
                  <p className={textSecondary}>{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Importance */}
          <div className={`${cardBg} border ${borderColor} rounded-2xl p-8 mb-8 shadow-lg`}>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <AlertTriangle className={`w-6 h-6 mr-3 ${
                currentMethod.color === 'blue' ? 'text-blue-600' :
                currentMethod.color === 'purple' ? 'text-purple-600' :
                'text-indigo-600'
              }`} />
              ¿Por qué es Importante?
            </h3>
            <div className="space-y-4">
              {currentMethod.importance.map((point, idx) => (
                <div key={idx} className={`flex items-start p-4 rounded-lg ${codeBg}`}>
                  <CheckCircle className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                    currentMethod.color === 'blue' ? 'text-blue-600' :
                    currentMethod.color === 'purple' ? 'text-purple-600' :
                    'text-indigo-600'
                  }`} />
                  <span className="text-lg">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Code Example */}
          <div className={`${cardBg} border ${borderColor} rounded-2xl p-8 shadow-lg`}>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <Code className={`w-6 h-6 mr-3 ${
                currentMethod.color === 'blue' ? 'text-blue-600' :
                currentMethod.color === 'purple' ? 'text-purple-600' :
                'text-indigo-600'
              }`} />
              Ejemplo de Código
            </h3>
            <div className={`${codeBg} rounded-lg p-6 overflow-x-auto`}>
              <pre className={`text-sm ${textSecondary} font-mono`}>
                {currentMethod.codeExample}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-800/30' : 'bg-gray-50'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Comparación de Métodos</h2>
          <p className={`text-center mb-12 text-xl ${textSecondary}`}>
            Elige el método correcto para tu caso de uso
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* AES Card */}
            <div className={`${cardBg} border ${borderColor} rounded-xl p-6 hover:shadow-xl transition-all`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <Lock className="w-6 h-6 text-blue-600" />
                </div>
                <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full text-sm font-bold">
                  Simétrico
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">AES</h3>
              <p className={`mb-4 ${textSecondary}`}>Perfecto para encriptar grandes volúmenes de datos</p>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Muy rápido</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Eficiente en recursos</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Ideal para archivos grandes</span>
                </div>
                <div className="flex items-center">
                  <AlertTriangle className="w-4 h-4 text-yellow-500 mr-2" />
                  <span className="text-sm">Requiere compartir clave</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold mb-2">Mejor para:</p>
                <ul className={`text-sm space-y-1 ${textSecondary}`}>
                  <li>• Bases de datos</li>
                  <li>• Archivos locales</li>
                  <li>• Comunicación rápida</li>
                </ul>
              </div>
            </div>

            {/* RSA Card */}
            <div className={`${cardBg} border ${borderColor} rounded-xl p-6 hover:shadow-xl transition-all`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Key className="w-6 h-6 text-purple-600" />
                </div>
                <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full text-sm font-bold">
                  Asimétrico
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">RSA</h3>
              <p className={`mb-4 ${textSecondary}`}>Ideal para intercambio seguro de claves y firmas</p>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">No requiere canal seguro</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Firmas digitales</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Clave pública compartible</span>
                </div>
                <div className="flex items-center">
                  <AlertTriangle className="w-4 h-4 text-yellow-500 mr-2" />
                  <span className="text-sm">Más lento que AES</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold mb-2">Mejor para:</p>
                <ul className={`text-sm space-y-1 ${textSecondary}`}>
                  <li>• SSL/TLS</li>
                  <li>• Autenticación</li>
                  <li>• Email seguro</li>
                </ul>
              </div>
            </div>

            {/* Hash Card */}
            <div className={`${cardBg} border ${borderColor} rounded-xl p-6 hover:shadow-xl transition-all`}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                  <Hash className="w-6 h-6 text-indigo-600" />
                </div>
                <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-full text-sm font-bold">
                  Hash
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">SHA-256</h3>
              <p className={`mb-4 ${textSecondary}`}>Esencial para verificar integridad de datos</p>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Irreversible</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Detección de cambios</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Muy rápido</span>
                </div>
                <div className="flex items-center">
                  <AlertTriangle className="w-4 h-4 text-yellow-500 mr-2" />
                  <span className="text-sm">No es encriptación</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-semibold mb-2">Mejor para:</p>
                <ul className={`text-sm space-y-1 ${textSecondary}`}>
                  <li>• Contraseñas</li>
                  <li>• Blockchain</li>
                  <li>• Verificación de archivos</li>
                </ul>
              </div>
            </div>
          </div>

          {/* When to Use Table */}
          <div className={`${cardBg} border ${borderColor} rounded-xl p-8 mt-12 shadow-lg overflow-x-auto`}>
            <h3 className="text-2xl font-bold mb-6 text-center">¿Cuándo usar cada método?</h3>
            <table className="w-full">
              <thead>
                <tr className={`border-b ${borderColor}`}>
                  <th className="text-left py-4 px-4">Escenario</th>
                  <th className="text-center py-4 px-4">Método Recomendado</th>
                  <th className="text-left py-4 px-4">Razón</th>
                </tr>
              </thead>
              <tbody className={textSecondary}>
                <tr className={`border-b ${borderColor}`}>
                  <td className="py-4 px-4">Encriptar archivos locales</td>
                  <td className="text-center py-4 px-4">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full text-sm font-bold">
                      AES
                    </span>
                  </td>
                  <td className="py-4 px-4">Rápido y eficiente para grandes volúmenes</td>
                </tr>
                <tr className={`border-b ${borderColor}`}>
                  <td className="py-4 px-4">Enviar mensajes a desconocidos</td>
                  <td className="text-center py-4 px-4">
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full text-sm font-bold">
                      RSA
                    </span>
                  </td>
                  <td className="py-4 px-4">No necesitas compartir secretos previamente</td>
                </tr>
                <tr className={`border-b ${borderColor}`}>
                  <td className="py-4 px-4">Almacenar contraseñas</td>
                  <td className="text-center py-4 px-4">
                    <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-full text-sm font-bold">
                      SHA-256
                    </span>
                  </td>
                  <td className="py-4 px-4">Nunca almacenes contraseñas en texto plano</td>
                </tr>
                <tr className={`border-b ${borderColor}`}>
                  <td className="py-4 px-4">Firmar documentos digitalmente</td>
                  <td className="text-center py-4 px-4">
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full text-sm font-bold">
                      RSA
                    </span>
                  </td>
                  <td className="py-4 px-4">Proporciona autenticación y no-repudio</td>
                </tr>
                <tr className={`border-b ${borderColor}`}>
                  <td className="py-4 px-4">Verificar integridad de archivos</td>
                  <td className="text-center py-4 px-4">
                    <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-full text-sm font-bold">
                      SHA-256
                    </span>
                  </td>
                  <td className="py-4 px-4">Detecta cualquier modificación</td>
                </tr>
                <tr>
                  <td className="py-4 px-4">Comunicación en tiempo real</td>
                  <td className="text-center py-4 px-4">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full text-sm font-bold">
                      AES
                    </span>
                  </td>
                  <td className="py-4 px-4">Velocidad óptima para streaming</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Best Practices Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Mejores Prácticas</h2>
          <p className={`text-center mb-12 text-xl ${textSecondary}`}>
            Consejos para implementar criptografía de forma segura
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className={`${cardBg} border ${borderColor} rounded-xl p-6 shadow-lg`}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">✓ Haz esto</h3>
                  <ul className={`space-y-2 ${textSecondary}`}>
                    <li>• Usa AES-256 para encriptación simétrica</li>
                    <li>• Genera claves aleatorias fuertes (mínimo 256 bits)</li>
                    <li>• Usa RSA-2048 o superior para asimétrica</li>
                    <li>• Implementa salt único para cada hash de contraseña</li>
                    <li>• Mantén las claves privadas... privadas</li>
                    <li>• Usa bibliotecas criptográficas probadas</li>
                    <li>• Actualiza regularmente tus dependencias</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className={`${cardBg} border ${borderColor} rounded-xl p-6 shadow-lg`}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">✗ Evita esto</h3>
                  <ul className={`space-y-2 ${textSecondary}`}>
                    <li>• Nunca implementes tu propio algoritmo criptográfico</li>
                    <li>• No uses MD5 o SHA-1 (están comprometidos)</li>
                    <li>• No hardcodees claves en el código fuente</li>
                    <li>• No reutilices IVs (vectores de inicialización)</li>
                    <li>• No almacenes contraseñas sin hash</li>
                    <li>• No uses RSA para datos grandes (es lento)</li>
                    <li>• No compartas claves privadas por email o chat</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Security Levels */}
          <div className={`${cardBg} border ${borderColor} rounded-xl p-8 mt-8 shadow-lg`}>
            <h3 className="text-2xl font-bold mb-6">Niveles de Seguridad Recomendados</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg border border-green-500 bg-green-50 dark:bg-green-900/10">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div>
                    <p className="font-bold text-green-700 dark:text-green-400">Alto (Recomendado)</p>
                    <p className={`text-sm text-gray-600 ${textSecondary}`}>AES-256, RSA-2048+, SHA-256</p>
                  </div>
                </div>
                <span className="text-2xl">🛡️</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border border-yellow-500 bg-yellow-50 dark:bg-yellow-900/10">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div>
                    <p className="font-bold text-yellow-700 dark:text-yellow-400">Medio (Aceptable)</p>
                    <p className={`text-sm  text-gray-600 ${textSecondary}`}>AES-192, RSA-1024, SHA-1 (solo legacy)</p>
                  </div>
                </div>
                <span className="text-2xl">⚠️</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-lg border border-red-500 bg-red-50 dark:bg-red-900/10">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div>
                    <p className="font-bold text-red-700 dark:text-red-400">Bajo (Inseguro)</p>
                    <p className={`text-sm  text-gray-600 ${textSecondary}`}>DES, MD5, contraseñas sin hash</p>
                  </div>
                </div>
                <span className="text-2xl">❌</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gradient-to-r from-blue-900/20 to-purple-900/20' : 'bg-gradient-to-r from-blue-50 to-purple-50'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <Shield className="w-16 h-16 mx-auto mb-6 text-blue-600 animate-pulse" />
          <h2 className="text-4xl font-bold mb-6">
            Comienza a Usar Criptografía Hoy
          </h2>
          <p className={`text-xl mb-8 ${textSecondary}`}>
            Implementa estos métodos criptográficos en tu aplicación con nuestra API simple y segura
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center group text-white">
              <Zap className="mr-2 w-5 h-5" />
              Empezar Ahora
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/docs/api" className={`${cardBg} border ${borderColor} px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center`}>
              <FileText className="mr-2 w-5 h-5" />
              Ver Documentación
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-900/50 border-t border-gray-800' : 'bg-gray-50 border-t border-gray-200'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Cryptofy
                </span>
              </div>
              <p className={`text-sm ${textSecondary}`}>
                Soluciones criptográficas de nivel empresarial para desarrolladores modernos.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Producto</h4>
              <ul className={`space-y-2 text-sm ${textSecondary}`}>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Características</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">API</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Precios</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Changelog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Recursos</h4>
              <ul className={`space-y-2 text-sm ${textSecondary}`}>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Documentación</a></li>
                <li><a href="#methods" className="hover:text-blue-600 transition-colors">Guía de Métodos</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Estado del servicio</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className={`space-y-2 text-sm ${textSecondary}`}>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Acerca de</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Contacto</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Privacidad</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Términos</a></li>
              </ul>
            </div>
          </div>

          <div className={`pt-8 border-t ${borderColor} text-center ${textSecondary} text-sm`}>
            <p>&copy; 2025 Cryptofy. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}