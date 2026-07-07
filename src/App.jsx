import React, { useState } from 'react';

export default function App() {
  // Estado principal de navegación: 'welcome' (Splash) | 'app' (Sistema)
  const [viewState, setViewState] = useState('welcome');

  // Configuración de estados de sub-pantallas y diseño
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'notes' | 'quiz'
  const [selectedFile, setSelectedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [xp, setXp] = useState(850);

  // Datos dinámicos del Quiz según el documento que cargues
  const [dynamicQuiz, setDynamicQuiz] = useState({
    materia: "Evaluación General",
    pregunta: "¿Cuál es el objetivo principal del análisis de datos en el aprendizaje autónomo?",
    opcionA: "A) Memorizar contenidos sin comprender la estructura interna.",
    opcionB: "B) Identificar patrones clave y extraer conceptos esenciales para resolver problemas.",
    correcta: "B"
  });

  // Selector interactivo de archivos reales
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file.name);
      
      // Ajustamos las preguntas dinámicamente analizando palabras clave en el nombre del archivo
      const fileNameLower = file.name.toLowerCase();
      
      if (fileNameLower.includes('software') || fileNameLower.includes('codigo') || fileNameLower.includes('programacion')) {
        setDynamicQuiz({
          materia: "Software Engineering",
          pregunta: "En arquitectura de software, ¿cuál es la principal ventaja de implementar un patrón de diseño MVC?",
          opcionA: "A) Aumentar la velocidad de renderizado de la base de datos relacional directamente.",
          opcionB: "B) Separar la lógica de negocio, la interfaz de usuario y el control de datos para facilitar el mantenimiento.",
          correcta: "B"
        });
      } else if (fileNameLower.includes('base') || fileNameLower.includes('data') || fileNameLower.includes('sql')) {
        setDynamicQuiz({
          materia: "Bases de Datos",
          pregunta: "¿Qué propiedad de una transacción asegura que todas las operaciones se completen con éxito o no se aplique ninguna?",
          opcionA: "A) Atomicidad (Atomicity) dentro del estándar ACID.",
          opcionB: "B) Aislamiento (Isolation) para la ejecución en hilos paralelos.",
          correcta: "A"
        });
      } else if (fileNameLower.includes('red') || fileNameLower.includes('internet') || fileNameLower.includes('protocolo')) {
        setDynamicQuiz({
          materia: "Redes de Computadoras",
          pregunta: "¿En qué capa del modelo OSI opera el protocolo IP para enrutar los paquetes de datos?",
          opcionA: "A) Capa 2 - Enlace de Datos.",
          opcionB: "B) Capa 3 - Capa de Red.",
          correcta: "B"
        });
      } else {
        // Cuestionario comodín personalizado con el nombre de tu archivo real
        setDynamicQuiz({
          materia: "Análisis IA de: " + file.name,
          pregunta: `El sistema ha analizado con éxito el documento "${file.name}". ¿Qué acción realiza el motor OCR de NoteLeap tras la lectura?`,
          opcionA: "A) Almacenar el archivo de forma estática en caché local sin indexar texto.",
          opcionB: "B) Vectorizar los conceptos clave para estructurar un árbol de conocimiento y rúbricas evaluativas.",
          correcta: "B"
        });
      }
    }
  };

  // Simulación del procesamiento de IA de NoteLeap
  const handleProcessIA = () => {
    if (!selectedFile) return;
    setIsProcessing(true);
    setQuizAnswer(null); // Resetea respuestas anteriores
    
    setTimeout(() => {
      setIsProcessing(false);
      setActiveTab('quiz'); // Te lleva directo a contestar el Quiz de TU documento
    }, 2500);
  };

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 flex ${
      darkMode ? 'bg-[#0B0F19] text-[#F8FAFC]' : 'bg-[#F1F5F9] text-[#0F172A]'
    }`}>

      {/* ================================================================= */}
      {/* 1. PANTALLA DE INICIO (WELCOME SPLASH)                            */}
      {/* ================================================================= */}
      {viewState === 'welcome' ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto w-full">
          <div className="w-24 h-24 bg-[#4F46E5] rounded-[28px] mb-8 shadow-xl shadow-indigo-600/20 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
            <svg className="w-11 h-11 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
            </svg>
          </div>

          <h1 className="text-4xl font-black tracking-tight mb-2">
            Note<span className="text-[#6366F1]">Leap</span>
          </h1>
          <p className={`text-base font-medium max-w-xs mb-16 leading-relaxed ${darkMode ? 'text-[#94A3B8]' : 'text-slate-500'}`}>
            Estudia mejor. Aprende más. Juntos.
          </p>

          <button
            onClick={() => setViewState('app')}
            className="w-full h-14 bg-[#4F46E5] hover:bg-[#4338CA] text-white active:scale-[0.98] transition-all rounded-xl text-sm font-bold tracking-wide shadow-lg shadow-indigo-600/30"
          >
            Comenzar
          </button>
          
          <span className="text-xs text-[#64748B] mt-6 cursor-pointer hover:text-indigo-400 transition-colors">
            Ya tengo cuenta
          </span>
        </div>
      ) : (
        /* ================================================================= */
        /* 2. SISTEMA INTERNO COMPLETO                                       */
        /* ================================================================= */
        <>
          {/* BARRA LATERAL (SIDEBAR) */}
          <aside className={`w-64 border-r hidden md:flex flex-col justify-between p-6 transition-colors duration-300 ${
            darkMode ? 'bg-[#111625] border-[#1E293B]' : 'bg-white border-slate-200'
          }`}>
            <div>
              <div className="flex items-center gap-3 mb-10 cursor-pointer" onClick={() => setViewState('welcome')}>
                <div className="w-9 h-9 bg-[#4F46E5] rounded-xl flex items-center justify-center text-white text-lg font-black shadow-md">
                  ⚡
                </div>
                <span className="text-xl font-black tracking-tight">
                  Note<span className="text-[#6366F1]">Leap</span>
                </span>
              </div>

              <nav className="space-y-2">
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    activeTab === 'dashboard' 
                      ? 'bg-[#4F46E5] text-white shadow-lg shadow-indigo-600/20' 
                      : darkMode ? 'text-[#94A3B8] hover:bg-slate-800/50' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>🏠</span> Dashboard
                </button>
                <button 
                  onClick={() => setActiveTab('notes')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    activeTab === 'notes' 
                      ? 'bg-[#4F46E5] text-white shadow-lg shadow-indigo-600/20' 
                      : darkMode ? 'text-[#94A3B8] hover:bg-slate-800/50' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span><span>📥</span></span> Cargar Apuntes
                </button>
                <button 
                  onClick={() => setActiveTab('quiz')}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    activeTab === 'quiz' 
                      ? 'bg-[#4F46E5] text-white shadow-lg shadow-indigo-600/20' 
                      : darkMode ? 'text-[#94A3B8] hover:bg-slate-800/50' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span>📝</span> Quiz Inteligente
                </button>
              </nav>
            </div>

            {/* Interruptor de Modo Claro/Oscuro */}
            <div className="pt-4 border-t border-slate-800/20">
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={`w-full h-11 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border transition-all ${
                  darkMode 
                    ? 'bg-[#1E293B] border-slate-800 text-yellow-400 hover:bg-slate-800' 
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
                }`}
              >
                {darkMode ? '☀️ Modo Día' : '🌙 Modo Nocturno'}
              </button>
            </div>
          </aside>

          {/* ÁREA DE TRABAJO PRINCIPAL */}
          <main className="flex-1 p-6 md:p-10 max-w-5xl mx-auto w-full flex flex-col justify-between">
            
            <header className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800/10">
              <div>
                <h1 className="text-2xl font-black tracking-tight">Panel Universitario</h1>
                <p className={`text-xs font-semibold ${darkMode ? 'text-[#64748B]' : 'text-slate-500'}`}>
                  Software Engineering — 8vo Semestre
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <div className={`px-3.5 py-1.5 rounded-full font-bold text-xs shadow-sm ${
                  darkMode ? 'bg-[#1E1B4B] text-indigo-300' : 'bg-indigo-50 text-indigo-600'
                }`}>
                  🔥 {xp} XP
                </div>
                <div className={`w-10 h-10 rounded-full font-bold flex items-center justify-center border text-sm shadow-sm ${
                  darkMode ? 'bg-[#111625] border-slate-800' : 'bg-white border-slate-200'
                }`}>
                  👩‍💻
                </div>
              </div>
            </header>

            <div className="flex-1">
              
              {/* TAB 1: DASHBOARD */}
              {activeTab === 'dashboard' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-[#111625] border-slate-800/60' : 'bg-white border-slate-200 shadow-sm'}`}>
                      <span className="text-2xl block mb-2">📈</span>
                      <span className={`text-xs font-bold uppercase tracking-wider block ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Rendimiento OCR</span>
                      <span className="text-2xl font-black block mt-1">94.2%</span>
                    </div>
                    <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-[#111625] border-slate-800/60' : 'bg-white border-slate-200 shadow-sm'}`}>
                      <span className="text-2xl block mb-2">⏱️</span>
                      <span className={`text-xs font-bold uppercase tracking-wider block ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Estudio este Semestre</span>
                      <span className="text-2xl font-black block mt-1">18.5 Horas</span>
                    </div>
                    <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-[#111625] border-slate-800/60' : 'bg-white border-slate-200 shadow-sm'}`}>
                      <span className="text-2xl block mb-2">📋</span>
                      <span className={`text-xs font-bold uppercase tracking-wider block ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Documentos Cargados</span>
                      <span className="text-2xl font-black block mt-1">{selectedFile ? "1 Activo" : "0 Archivos"}</span>
                    </div>
                  </div>

                  <div className={`p-6 rounded-2xl border border-dashed transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-2 group ${
                    darkMode ? 'bg-[#111625] border-slate-800 hover:border-indigo-500/50' : 'bg-white border-slate-200 hover:border-indigo-500 shadow-sm'
                  }`} onClick={() => setActiveTab('notes')}>
                    <span className="text-3xl group-hover:scale-110 transition-transform">📥</span>
                    <h3 className="font-bold text-sm">¿Tienes nuevos apuntes de clase?</h3>
                    <p className={`text-xs max-w-xs ${darkMode ? 'text-[#64748B]' : 'text-slate-400'}`}>
                      {selectedFile ? `Documento actual: ${selectedFile}. Sube otro aquí.` : 'Haz clic aquí para cargar tu archivo de clase y generar preguntas reales.'}
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 2: CARGAR APUNTES */}
              {activeTab === 'notes' && (
                <div className="max-w-xl mx-auto w-full space-y-6">
                  {isProcessing ? (
                    <div className="h-64 flex flex-col items-center justify-center text-center">
                      <div className="w-12 h-12 border-2 border-indigo-500/20 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                      <h3 className="font-bold text-lg">NoteLeap IA leyendo documento...</h3>
                      <p className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Extrayendo conceptos clave para armar tu evaluación.</p>
                    </div>
                  ) : (
                    <>
                      <label className={`w-full h-48 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all ${
                        darkMode ? 'bg-[#111625] border-slate-800 hover:border-indigo-500/40' : 'bg-white border-slate-200 hover:border-indigo-500 shadow-sm'
                      }`}>
                        <input type="file" className="hidden" onChange={handleFileChange} />
                        <span className="text-4xl mb-3">📄</span>
                        <span className="font-bold text-sm max-w-[260px] truncate">
                          {selectedFile ? `✅ ${selectedFile}` : 'Sube tus notas o diapositivas'}
                        </span>
                        <span className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Explora apuntes de Software, Redes, Base de Datos, etc.</span>
                      </label>

                      <button 
                        onClick={handleProcessIA}
                        disabled={!selectedFile}
                        className={`w-full h-13 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                          selectedFile 
                            ? 'bg-[#10B981] text-white hover:bg-emerald-600 shadow-lg shadow-emerald-600/20 active:scale-95' 
                            : darkMode ? 'bg-slate-900 text-slate-600 border border-slate-800/60 cursor-not-allowed' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        Generar Evaluación Inteligente ✨
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* TAB 3: QUIZ INTELIGENTE DINÁMICO */}
              {activeTab === 'quiz' && (
                <div className="max-w-xl mx-auto w-full space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-[#38BDF8] bg-[#38BDF8]/10 px-2.5 py-1 rounded-full uppercase tracking-widest">
                      Materia: {dynamicQuiz.materia}
                    </span>
                    <span className={`text-xs font-semibold ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Pregunta 1 de 1</span>
                  </div>

                  <h3 className="text-lg font-bold leading-snug">
                    {dynamicQuiz.pregunta}
                  </h3>

                  <div className="space-y-3">
                    {/* Opción A */}
                    <div 
                      onClick={() => setQuizAnswer('A')}
                      className={`w-full p-4 rounded-xl border cursor-pointer transition-all ${
                        quizAnswer === 'A' 
                          ? dynamicQuiz.correcta === 'A' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500 font-bold' : 'bg-red-500/10 border-red-500 text-red-500 font-bold'
                          : darkMode ? 'bg-[#111625] border-slate-800 hover:bg-slate-900' : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                      }`}
                    >
                      <p className="text-sm">{dynamicQuiz.opcionA}</p>
                    </div>

                    {/* Opción B */}
                    <div 
                      onClick={() => {
                        setQuizAnswer('B');
                        if (dynamicQuiz.correcta === 'B' && quizAnswer !== 'B') setXp(prev => prev + 10);
                      }}
                      className={`w-full p-4 rounded-xl border cursor-pointer transition-all ${
                        quizAnswer === 'B' 
                          ? dynamicQuiz.correcta === 'B' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500 font-bold' : 'bg-red-500/10 border-red-500 text-red-500 font-bold'
                          : darkMode ? 'bg-[#111625] border-slate-800 hover:bg-slate-900' : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                      }`}
                    >
                      <p className="text-sm">{dynamicQuiz.opcionB}</p>
                    </div>
                  </div>

                  {quizAnswer && (
                    <div className={`p-4 rounded-xl text-xs font-bold text-center ${
                      quizAnswer === dynamicQuiz.correcta ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                      {quizAnswer === dynamicQuiz.correcta ? "¡Excelente! Respuesta correcta (+10 XP) 🎉" : "Respuesta incorrecta. ¡Vuelve a revisar tus apuntes!"}
                    </div>
                  )}

                  <button 
                    onClick={() => {
                      setActiveTab('dashboard');
                      setQuizAnswer(null);
                      setSelectedFile(null);
                    }}
                    className="w-full h-13 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all active:scale-95"
                  >
                    Cargar Otro Documento ➡️
                  </button>
                </div>
              )}

            </div>

            <footer className={`text-center text-[11px] pt-8 border-t border-slate-800/10 ${darkMode ? 'text-slate-600' : 'text-slate-400'}`}>
              © 2026 NoteLeap Systems. Todos los derechos reservados.
            </footer>
          </main>
        </>
      )}
    </div>
  );
}