"use client";
import { useState, useEffect } from 'react';
import { Moon, Sun, ArrowLeft, User, Mail, Calendar, Key, Shield, Activity, EyeOff, Eye, Copy, Clock, Hash, Lock, Unlock, FileSignature, CheckCircle, XCircle, Edit2, Save, X, Download, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';

export default function ProfileModule() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('info');
  const [isEditing, setIsEditing] = useState(false);

  const [showPrivateKey, setShowPrivateKey] = useState(false);

  const [modalPassword, setModalPassword] = useState("");
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedField, setCopiedField] = useState("");
  const [countUpdates, setCountUpdates] = useState(0);

  const [generateData, setGenerateData] = useState({
    publicKey: '',
    privateKey: ''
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
  // Datos del usuario (simulados - vendrían de la API)
  const [userData, setUserData] = useState({
    id: '',
    name: '',
    email: '',
    createdAt: '',
    updatedAt: '',
    publicKey: '',
  });

  const [editForm, setEditForm] = useState({
    name: userData.name,
    email: userData.email
  });
  // Historial de acciones (simulado)
  type UserAction = {
    id: string;
    type: string;
    createdAt: string;
    fileName?: string;
    inputHash?: string;
    resultHash?: string;
    signature?: string;
    verified?: boolean;
  };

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

  const [userActions, setUserActions] = useState<UserAction[]>([]);

  useEffect(() => {
    fetchUserData();
    fetchUserHistory();
  }, [countUpdates]);

  //Get información Usuario
  const fetchUserData = async () => {
    const token = sessionStorage.getItem('token');
    if (!token) return;
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.status === 200) {
        setUserData(response.data);
        setEditForm({
          name: response.data.name,
          email: response.data.email
        });
        sessionStorage.removeItem('userEmail');
        sessionStorage.removeItem('userName');
        sessionStorage.setItem('userEmail', response.data.email);
        sessionStorage.setItem('userName', response.data.name);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const fetchUserHistory = async () => {
    const token = sessionStorage.getItem('token');
    if (!token) return;
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/users/me/history`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.status === 200) {
        // Aquí podrías actualizar el estado con el historial
        setUserActions(response.data);
      }
    } catch (error) {
      console.error('Error fetching user history:', error);
    }
  };


  // Estadísticas
  const stats = {
    totalActions: userActions.length,
    hashGenerated: userActions.filter(a => a.type === 'HASH').length,
    signed: userActions.filter(a => a.type === 'SIGN').length,
    encrypted: userActions.filter(a => a.type === 'ENCRYPT').length,
    verified: userActions.filter(a => a.type === 'VERIFY').length,
    decrypted: userActions.filter(a => a.type === 'DECRYPT').length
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

  const formatDate = (dateString: string | number | Date) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getActionIcon = (type: string) => {
    const icons = {
      HASH: Hash,
      SIGN: FileSignature,
      VERIFY: CheckCircle,
      ENCRYPT: Lock,
      DECRYPT: Unlock
    } as const;
    type IconKey = keyof typeof icons;
    return (icons[type as IconKey] ?? Activity);
  };

  const getActionColor = (type: string) => {
    const colors: Record<string, string> = {
      HASH: 'text-green-500 bg-green-500/20',
      SIGN: 'text-blue-500 bg-blue-500/20',
      VERIFY: 'text-purple-500 bg-purple-500/20',
      ENCRYPT: 'text-orange-500 bg-orange-500/20',
      DECRYPT: 'text-pink-500 bg-pink-500/20'
    };
    return colors[type] || 'text-gray-500 bg-gray-500/20';
  };

  const getActionLabel = (type: string) => {
    const labels = {
      HASH: 'Hash Generado',
      SIGN: 'Firma Digital',
      VERIFY: 'Verificación',
      ENCRYPT: 'Encriptación',
      DECRYPT: 'Desencriptación'
    } as const;
    type LabelKey = keyof typeof labels;
    return labels[type as LabelKey] ?? type;
  };

  const handleSaveProfile = async () => {

    const token = sessionStorage.getItem('token');
    if (!token) return;
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/users/me/update/profile`, {
        name: editForm.name,
        email: editForm.email
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.status === 200) {
      setUserData({
        ...userData,
        name: response.data.name,
        email: response.data.email
      });
      setEditForm({
        name: response.data.name,
        email: response.data.email
      });
      
      
      }
    } catch (error) {
      console.error('Error updating profile:', error);
    }

      sessionStorage.removeItem('userEmail');
      sessionStorage.removeItem('userName');

      sessionStorage.setItem('userEmail', editForm.email);
      sessionStorage.setItem('userName', editForm.name);
      setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditForm({
      name: userData.name,
      email: userData.email
    });
    setIsEditing(false);
  };

  const exportHistory = () => {
    const dataStr = JSON.stringify(userActions, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cryptofy-history-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: 'info', label: 'Información', icon: User },
    { id: 'activity', label: 'Historial', icon: Activity },
    { id: 'stats', label: 'Estadísticas', icon: TrendingUp },
    { id: 'security', label: 'Seguridad', icon: Shield }
  ];

  return (
    <div className={`min-h-screen ${bgClass} ${textClass} transition-all duration-500`}>
      {/* Floating background elements */}
      <div className="fixed top-20 left-20 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl animate-float"></div>
      <div className="fixed bottom-20 right-20 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-float animation-delay-1000"></div>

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
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold">Mi Perfil</h1>
                  <p className="text-xs text-gray-500">Gestiona tu cuenta</p>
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

        {/* User Header Card */}
        <div className={`${cardBg} rounded-2xl p-6 shadow-xl border ${borderColor} mb-8 animate-fade-in`}>
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
              {editForm.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h2 className={`text-2xl font-bold ${textClass} mb-1`}>{editForm.name}</h2>
              <p className={`${textSecondary} flex items-center space-x-2`}>
                <Mail className="w-4 h-4" />
                <span>{editForm.email}</span>
              </p>
              <p className={`text-sm ${textSecondary} mt-2 flex items-center space-x-2`}>
                <Calendar className="w-4 h-4" />
                <span>Miembro desde {formatDate(userData.createdAt)}</span>
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`px-4 py-2 rounded-lg ${darkMode ? 'bg-green-900/20 text-green-400' : 'bg-green-100 text-green-700'}`}>
                <span className="text-sm font-semibold">Activo</span>
              </div>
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
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg scale-105'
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

          {/* Info Tab */}
          {activeTab === 'info' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Información Personal</h3>
                  <p className={textSecondary}>Gestiona los datos de tu cuenta</p>
                </div>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all hover:scale-105 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                      }`}
                  >
                    <Edit2 className="w-4 h-4" />
                    <span>Editar</span>
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSaveProfile}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition-all hover:scale-105"
                    >
                      <Save className="w-4 h-4" />
                      <span>Guardar</span>
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all hover:scale-105 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                        }`}
                    >
                      <X className="w-4 h-4" />
                      <span>Cancelar</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-semibold ${textClass} mb-2`}>Nombre Completo</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    disabled={!isEditing}
                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} focus:outline-none focus:ring-2 focus:ring-orange-500 ${!isEditing && 'cursor-not-allowed opacity-75'
                      }`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-semibold ${textClass} mb-2`}>Correo Electrónico</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    disabled={!isEditing}
                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} focus:outline-none focus:ring-2 focus:ring-orange-500 ${!isEditing && 'cursor-not-allowed opacity-75'
                      }`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-semibold ${textClass} mb-2`}>ID de Usuario</label>
                  <input
                    type="text"
                    value={userData.id}
                    disabled
                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm cursor-not-allowed opacity-75`}
                  />
                </div>

                <div>
                  <label className={`block text-sm font-semibold ${textClass} mb-2`}>Última Actualización</label>
                  <input
                    type="text"
                    value={formatDate(userData.updatedAt)}
                    disabled
                    className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} cursor-not-allowed opacity-75`}
                  />
                </div>
              </div>

              <div className={`p-4 rounded-xl ${darkMode ? 'bg-blue-900/20 border-blue-700' : 'bg-blue-50 border-blue-200'} border mt-6`}>
                <p className={`text-sm ${textSecondary}`}>
                  💡 Tu información está protegida y encriptada. Solo tú tienes acceso a tus claves privadas.
                </p>
              </div>
            </div>
          )}

          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Historial de Actividad</h3>
                  <p className={textSecondary}>Registro completo de todas tus operaciones</p>
                </div>
                <button
                  onClick={exportHistory}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all hover:scale-105 ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                >
                  <Download className="w-4 h-4" />
                  <span>Exportar</span>
                </button>
              </div>

              <div className="space-y-3">
                {userActions.map((action) => {
                  const Icon = getActionIcon(action.type);
                  const colorClass = getActionColor(action.type);

                  return (
                    <div
                      key={action.id}
                      className={`p-4 rounded-xl border ${borderColor} hover:shadow-md transition-all ${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'
                        }`}
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`w-10 h-10 rounded-lg ${colorClass} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className={`font-semibold ${textClass}`}>{getActionLabel(action.type)}</h4>
                            <span className={`text-xs ${textSecondary} flex items-center space-x-1`}>
                              <Clock className="w-3 h-3" />
                              <span>{formatDate(action.createdAt)}</span>
                            </span>
                          </div>

                          {action.fileName && (
                            <p className={`text-sm ${textSecondary} mb-1`}>
                              <span className="font-medium">Archivo:</span> {action.fileName}
                            </p>
                          )}

                          {action.inputHash && (
                            <p className={`text-sm ${textSecondary} mb-1 truncate`}>
                              <span className="font-medium">Entrada:</span> {action.inputHash}
                            </p>
                          )}

                          {action.resultHash && (
                            <p className={`text-sm ${textSecondary} font-mono text-xs truncate`}>
                              <span className="font-medium font-sans">Hash:</span> {action.resultHash}
                            </p>
                          )}

                          {action.signature && (
                            <p className={`text-sm ${textSecondary} font-mono text-xs truncate`}>
                              <span className="font-medium font-sans">Firma:</span> {action.signature}
                            </p>
                          )}

                          {action.type === 'VERIFY' && (
                            <div className="flex items-center space-x-2 mt-2">
                              {action.verified ? (
                                <>
                                  <CheckCircle className="w-4 h-4 text-green-500" />
                                  <span className="text-sm text-green-500 font-medium">Verificado exitosamente</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4 text-red-500" />
                                  <span className="text-sm text-red-500 font-medium">Verificación fallida</span>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {userActions.length === 0 && (
                <div className="text-center py-12">
                  <Activity className={`w-16 h-16 mx-auto mb-4 ${textSecondary}`} />
                  <p className={`text-lg ${textClass} mb-2`}>No hay actividad reciente</p>
                  <p className={textSecondary}>Tus operaciones aparecerán aquí</p>
                </div>
              )}
            </div>
          )}

          {/* Stats Tab */}
          {activeTab === 'stats' && (
            <div className="space-y-6">
              <div>
                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Estadísticas de Uso</h3>
                <p className={textSecondary}>Resumen de tus operaciones criptográficas</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className={`p-6 rounded-xl border ${borderColor} ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <Activity className="w-8 h-8 text-blue-500" />
                  </div>
                  <p className={`text-3xl font-bold ${textClass} mb-1`}>{stats.totalActions}</p>
                  <p className={`text-sm ${textSecondary}`}>Total Operaciones</p>
                </div>

                <div className={`p-6 rounded-xl border ${borderColor} ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <Hash className="w-8 h-8 text-green-500" />
                  </div>
                  <p className={`text-3xl font-bold ${textClass} mb-1`}>{stats.hashGenerated}</p>
                  <p className={`text-sm ${textSecondary}`}>Hashes Generados</p>
                </div>

                <div className={`p-6 rounded-xl border ${borderColor} ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <FileSignature className="w-8 h-8 text-blue-500" />
                  </div>
                  <p className={`text-3xl font-bold ${textClass} mb-1`}>{stats.signed}</p>
                  <p className={`text-sm ${textSecondary}`}>Firmas Digitales</p>
                </div>

                <div className={`p-6 rounded-xl border ${borderColor} ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <Lock className="w-8 h-8 text-orange-500" />
                  </div>
                  <p className={`text-3xl font-bold ${textClass} mb-1`}>{stats.encrypted}</p>
                  <p className={`text-sm ${textSecondary}`}>Encriptaciones</p>
                </div>

                <div className={`p-6 rounded-xl border ${borderColor} ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <CheckCircle className="w-8 h-8 text-purple-500" />
                  </div>
                  <p className={`text-3xl font-bold ${textClass} mb-1`}>{stats.verified}</p>
                  <p className={`text-sm ${textSecondary}`}>Verificaciones</p>
                </div>

                <div className={`p-6 rounded-xl border ${borderColor} ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <Unlock className="w-8 h-8 text-pink-500" />
                  </div>
                  <p className={`text-3xl font-bold ${textClass} mb-1`}>{stats.decrypted}</p>
                  <p className={`text-sm ${textSecondary}`}>Desencriptaciones</p>
                </div>
              </div>

              {/* Activity Chart Placeholder */}
              <div className={`p-6 rounded-xl border ${borderColor} ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                <h4 className={`text-lg font-bold ${textClass} mb-4`}>Actividad Reciente</h4>
                <div className="h-48 flex items-center justify-center">
                  <div className={textSecondary}>
                    <TrendingUp className="w-12 h-12 mx-auto mb-2" />
                    <p className="text-sm">Gráfico de actividad próximamente</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div>
                <h3 className={`text-2xl font-bold ${textClass} mb-2`}>Seguridad de la Cuenta</h3>
                <p className={textSecondary}>Gestiona las claves y la seguridad de tu cuenta</p>
              </div>

              {/* Public Key */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className={`text-sm font-semibold ${textClass} flex items-center space-x-2`}>
                    <Key className="w-4 h-4 text-green-500" />
                    <span>Clave Pública RSA</span>
                  </label>
                  <span className={`px-3 py-1 rounded-lg text-xs font-medium ${darkMode ? 'bg-green-900/20 text-green-400' : 'bg-green-100 text-green-700'
                    }`}>
                    Disponible
                  </span>
                </div>
                <textarea
                  value={userData.publicKey}
                  readOnly
                  rows={5}
                  className={`w-full px-4 py-3 ${inputBg} border rounded-xl ${textClass} font-mono text-sm resize-none cursor-not-allowed`}
                />
                <p className={`text-xs ${textSecondary} mt-2`}>
                  ✓ Puedes compartir esta clave públicamente para que otros encripten mensajes para ti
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
              {/* Security Recommendations */}
              <div className={`p-6 rounded-xl border ${borderColor} ${darkMode ? 'bg-gray-700/30' : 'bg-gray-50'}`}>
                <h4 className={`text-lg font-bold ${textClass} mb-4 flex items-center space-x-2`}>
                  <Shield className="w-5 h-5 text-orange-500" />
                  <span>Recomendaciones de Seguridad</span>
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className={`font-medium ${textClass}`}>Nunca compartas tu clave privada</p>
                      <p className={`text-sm ${textSecondary}`}>Tu clave privada es personal e intransferible</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className={`font-medium ${textClass}`}>Mantén una copia de seguridad</p>
                      <p className={`text-sm ${textSecondary}`}>Descarga y guarda tu clave privada en un lugar seguro</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className={`font-medium ${textClass}`}>Usa contraseñas fuertes</p>
                      <p className={`text-sm ${textSecondary}`}>Tu clave privada está protegida por tu contraseña</p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className={`font-medium ${textClass}`}>Cierra sesión en dispositivos públicos</p>
                      <p className={`text-sm ${textSecondary}`}>No dejes tu sesión abierta sin supervisión</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          )}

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

        </div>
      </main>

      {/* Custom Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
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
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
          animation-fill-mode: backwards;
        }
        
        .animation-delay-300 {
          animation-delay: 0.3s;
          animation-fill-mode: backwards;
        }
      `}</style>
    </div>
  );
}