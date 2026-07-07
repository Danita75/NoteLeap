import React, { useState } from 'react';

export default function App() {
// Estado principal de navegación: 'welcome' (Splash) | 'app' (Sistema)
const [viewState, setViewState] = useState('welcome');

// Configuración de estados de sub-pantallas y diseño
const [darkMode, setDarkMode] = useState(true);
const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'notes' | 'quiz' | 'flashcards' | 'summary'
const [selectedFile, setSelectedFile] = useState(null);
const [isProcessing, setIsProcessing] = useState(false);
const [xp, setXp] = useState(850);

// Estados del Quiz Multijugador/Multi-pregunta
const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
const [quizAnswer, setQuizAnswer] = useState(null); // null | 'A' | 'B'
const [score, setScore] = useState(0);
const [quizFinished, setQuizFinished] = useState(false);

// Estados para Flashcards interactivas
const [flippedCardIndex, setFlippedCardIndex] = useState(null);

// Banco de preguntas y recursos dinámicos por materia (Múltiples preguntas por PDF)
const [quizDatabase, setQuizDatabase] = useState([
{
materia: "Evaluación General",
preguntas: [
{
pregunta: "¿Cuál es el objetivo principal del análisis de datos en el aprendizaje autónomo?",
opcionA: "A) Memorizar contenidos de forma secuencial sin interpretar.",
opcionB: "B) Identificar patrones clave y extraer conceptos esenciales para resolver problemas.",
correcta: "B"
},
{
pregunta: "¿Cuál es el método más efectivo para consolidar información en la memoria de largo plazo?",
opcionA: "A) Repaso activo mediante autoevaluaciones periódicas (Active Recall).",
opcionB: "B) Relectura pasiva de textos destacados múltiples veces.",
correcta: "A"
},
{
pregunta: "¿Qué porcentaje de retención aproximado se logra al explicar un tema a un compañero?",
opcionA: "A) Alrededor del 90% del concepto.",
opcionB: "B) Cerca del 30% del concepto.",
correcta: "A"
}
],
flashcards: [
{ front: "🧠 Active Recall", back: "Técnica de estudio que consiste en forzar al cerebro a recordar la información de forma activa en lugar de leer pasivamente." },
{ front: "🔥 Curva del Olvido", back: "Fórmula matemática que ilustra cómo se pierde la información memorizada con el paso del tiempo si no se repasa periódicamente." },
{ front: "🚀 Aprendizaje Espaciado", back: "Distribuir las sesiones de estudio a lo largo del tiempo para consolidar la memoria sin saturarse." }
],
resumen: "El aprendizaje autónomo potenciado con herramientas de Inteligencia Artificial como NoteLeap permite optimizar de manera exponencial las sesiones académicas. Al digitalizar y vectorizar notas, el estudiante pasa de una fase de adquisición pasiva a una fase de autoevaluación activa. Esto reduce los tiempos de estudio a la mitad mientras duplica la retención de largo plazo gracias a la repetición espaciada."
}
]);

// Detector y lector dinámico del PDF o apunte
const handleFileChange = (e) => {
const file = e.target.files[0];
if (file) {
setSelectedFile(file.name);
const fileNameLower = file.name.toLowerCase();

  // Inyección de preguntas múltiples basadas en el tipo de documento cargado
  if (fileNameLower.includes('software') || fileNameLower.includes('codigo') || fileNameLower.includes('programacion')) {
    setQuizDatabase([
      {
        materia: "Software Engineering",
        preguntas: [
          {
            pregunta: "En arquitectura de software, ¿cuál es la principal ventaja de implementar un patrón MVC?",
            opcionA: "A) Incrementa el rendimiento de almacenamiento de archivos binarios.",
            opcionB: "B) Separa la lógica de negocio, la interfaz y el flujo de datos facilitando su escalabilidad.",
            correcta: "B"
          },
          {
            pregunta: "¿Cuál es el propósito principal de usar interfaces en programación orientada a objetos?",
            opcionA: "A) Definir un contrato de comportamiento sin obligar a implementar una estructura rígida.",
            opcionB: "B) Acelerar el compilado de variables globales dinámicas.",
            correcta: "A"
          },
          {
            pregunta: "¿Qué metodología ágil promueve reuniones diarias de 15 minutos para sincronizar tareas?",
            opcionA: "A) Metodología Scrum (Daily Standup).",
            opcionB: "B) Patrón de Cascada tradicional.",
            correcta: "A"
          }
        ],
        flashcards: [
          { front: "🏛️ Patrón MVC", back: "Modelo-Vista-Controlador. Arquitectura que separa la interfaz (Vista) de la base de datos (Modelo) y de las operaciones lógicas (Controlador)." },
          { front: "🧩 Polimorfismo", back: "Capacidad de múltiples objetos de responder de forma distinta al mismo mensaje o invocación de método." },
          { front: "💨 Scrum Standup", back: "Reunión diaria del equipo ágil para discutir qué se hizo ayer, qué se hará hoy y qué impedimentos existen." }
        ],
        resumen: "El desarrollo de Software moderno exige arquitecturas desacopladas y escalables. Los patrones de diseño como MVC permiten que los equipos trabajen en paralelo reduciendo conflictos en el código. Las metodologías ágiles como Scrum complementan este enfoque técnico acelerando las entregas funcionales mediante ciclos iterativos llamados Sprints de retroalimentación continua."
      }
    ]);
  } else if (fileNameLower.includes('base') || fileNameLower.includes('data') || fileNameLower.includes('sql')) {
    setQuizDatabase([
      {
        materia: "Bases de Datos",
        preguntas: [
          {
            pregunta: "¿Qué propiedad de una transacción asegura que todas las operaciones se completen con éxito o ninguna se guarde?",
            opcionA: "A) Atomicidad (Atomicity) bajo el estándar ACID.",
            opcionB: "B) Aislamiento (Isolation) en ejecuciones distribuidas.",
            correcta: "A"
          },
          {
            pregunta: "¿Qué tipo de llave se utiliza en bases de datos relacionales para conectar tablas secundarias con la tabla principal?",
            opcionA: "A) Llave Foránea (Foreign Key).",
            opcionB: "B) Llave Primaria Auto-incremental.",
            correcta: "A"
          },
          {
            pregunta: "¿Qué cláusula SQL se utiliza para agrupar filas que tienen los mismos valores en columnas especificadas?",
            opcionA: "A) GROUP BY.",
            opcionB: "B) HAVING ORDER.",
            correcta: "A"
          }
        ],
        flashcards: [
          { front: "🔒 Propiedades ACID", back: "Atomicidad, Consistencia, Aislamiento y Durabilidad. Conjunto de propiedades que garantizan transacciones seguras en bases de datos." },
          { front: "🔗 Llave Foránea", back: "Campo que apunta a la Llave Primaria de otra tabla para estructurar relaciones relacionales." },
          { front: "📊 Indexación SQL", back: "Estructura de datos optimizada para acelerar las consultas de búsqueda dentro de tablas masivas." }
        ],
        resumen: "El diseño óptimo de bases de datos relacionales asegura la integridad del negocio mediante el cumplimiento de las normas ACID. Las transacciones atómicas evitan pérdidas parciales de registros durante incidentes de red. Además, el correcto enlazado por llaves foráneas y el uso inteligente de índices optimizan la velocidad de consultas complejas (Queries) en ambientes de alta concurrencia."
      }
    ]);
  } else {
    // Opción comodín genérica con el nombre del documento real del estudiante
    setQuizDatabase([
      {
        materia: "Análisis NoteLeap de: " + file.name,
        preguntas: [
          {
            pregunta: `El sistema ha leído con éxito el apunte "${file.name}". ¿Cuál es el primer paso que realiza el algoritmo OCR de NoteLeap?`,
            opcionA: "A) Almacenar el archivo binario sin clasificar el contenido textual.",
            opcionB: "B) Segmentar las imágenes e interpretar la escritura para vectorizar los párrafos clave.",
            correcta: "B"
          },
          {
            pregunta: "¿Cuál es la ventaja de transformar tus diapositivas en múltiples flashcards interactivas?",
            opcionA: "A) Evitar las fases de lectura profunda mediante técnicas de adivinación activa.",
            opcionB: "B) Segmentar el conocimiento en tarjetas compactas para acelerar el repaso memorístico.",
            correcta: "B"
          },
          {
            pregunta: "¿Cómo te beneficia el sistema de acumulación de puntos (XP) implementado en NoteLeap?",
            opcionA: "A) Gamifica el estudio promoviendo la constancia y el hábito diario.",
            opcionB: "B) Sustituye las calificaciones oficiales del aula de clases universitaria.",
            correcta: "A"
          }
        ],
        flashcards: [
          { front: "📄 OCR NoteLeap", back: "Reconocimiento Óptico de Caracteres optimizado con modelos de lenguaje para entender notas manuales y capturas borrosas." },
          { front: "🎯 Gamificación", back: "Aplicación de mecánicas de juego (puntos, rachas, niveles) en entornos educativos para aumentar la motivación." },
          { front: "⚡ Resumen IA", back: "Extracción automática de conceptos fundamentales y síntesis estructurada del documento adjunto." }
        ],
        resumen: `El motor de NoteLeap procesó exitosamente "${file.name}". Tras el análisis semántico y OCR, se identificó el contexto de estudio y se estructuró un set de rúbricas automáticas. Este documento digitalizado ahora cuenta con un resumen consolidado, tarjetas inteligentes tipo flashcard listas para repasar y un cuestionario dinámico diseñado específicamente para medir el nivel de comprensión lectora.`
      }
    ]);
  }
}


};

// Simulación del procesamiento de IA de NoteLeap
const handleProcessIA = () => {
if (!selectedFile) return;
setIsProcessing(true);
setQuizAnswer(null);
setCurrentQuestionIndex(0);
setScore(0);
setQuizFinished(false);

setTimeout(() => {
  setIsProcessing(false);
  setActiveTab('quiz'); // Te lleva directo a contestar las preguntas múltiples del PDF
}, 2500);


};

// Controlador de las respuestas del Quiz
const handleQuizSelection = (option) => {
if (quizAnswer !== null) return; // Evita doble selección de respuesta
setQuizAnswer(option);

const isCorrect = option === quizDatabase[0].preguntas[currentQuestionIndex].correcta;
if (isCorrect) {
  setScore(prev => prev + 1);
  setXp(prev => prev + 10);
}


};

// Cambiar a la siguiente pregunta del Quiz
const handleNextQuestion = () => {
setQuizAnswer(null);
if (currentQuestionIndex + 1 < quizDatabase[0].preguntas.length) {
setCurrentQuestionIndex(prev => prev + 1);
} else {
setQuizFinished(true);
}
};

// Reiniciar el quiz actual
const handleRestartQuiz = () => {
setQuizAnswer(null);
setCurrentQuestionIndex(0);
setScore(0);
setQuizFinished(false);
};

return (
<div className={`min-h-screen font-sans antialiased transition-colors duration-300 flex ${darkMode ? 'bg-[#0B0F19] text-[#F8FAFC]' : 'bg-[#F1F5F9] text-[#0F172A]'}`}>

  {/* ================================================================= */}
  {/* 1. PANTALLA DE WELCOME / SPLASH                                   */}
  {/* ================================================================= */}
  {viewState === 'welcome' ? (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto w-full animate-fadeIn">
      {/* Logo NoteLeap */}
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
        className="w-full h-10 bg-[#4F46E5] hover:bg-[#4338CA] text-white active:scale-[0.98] transition-all rounded-xl text-base font-extrabold tracking-wide shadow-lg shadow-indigo-600/30"
      >
        Comenzar
      </button>
      
      <span className="text-xs text-[#64748B] mt-6 cursor-pointer hover:text-indigo-400 transition-colors">
        Ya tengo cuenta
      </span>
    </div>
  ) : (
    /* ================================================================= */
    /* 2. PANEL DE TRABAJO PRINCIPAL (SIDEBAR + CONTENT)                 */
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
              <span>📥</span> Cargar Apuntes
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
            <button 
              onClick={() => setActiveTab('flashcards')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === 'flashcards' 
                  ? 'bg-[#4F46E5] text-white shadow-lg shadow-indigo-600/20' 
                  : darkMode ? 'text-[#94A3B8] hover:bg-slate-800/50' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>📇</span> Flashcards
            </button>
            <button 
              onClick={() => setActiveTab('summary')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                activeTab === 'summary' 
                  ? 'bg-[#4F46E5] text-white shadow-lg shadow-indigo-600/20' 
                  : darkMode ? 'text-[#94A3B8] hover:bg-slate-800/50' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>⚡</span> Resumen IA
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

      {/* CUERPO CENTRAL DE LA APP */}
      <main className="flex-1 p-6 md:p-10 max-w-4xl mx-auto w-full flex flex-col justify-between">
        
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
          
          {/* VISTA A: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-[#111625] border-slate-800/60' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <span className="text-2xl block mb-2">📈</span>
                  <span className={`text-xs font-bold uppercase tracking-wider block ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Aciertos de Cuestionarios</span>
                  <span className="text-2xl font-black block mt-1">94.2%</span>
                </div>
                <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-[#111625] border-slate-800/60' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <span className="text-2xl block mb-2">⏱️</span>
                  <span className={`text-xs font-bold uppercase tracking-wider block ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Estudio Sincrónico</span>
                  <span className="text-2xl font-black block mt-1">18.5 Horas</span>
                </div>
                <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-[#111625] border-slate-800/60' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <span className="text-2xl block mb-2">📋</span>
                  <span className={`text-xs font-bold uppercase tracking-wider block ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Apuntes Activos</span>
                  <span className="text-2xl font-black block mt-1">{selectedFile ? "1 PDF Cargado" : "0 Archivos"}</span>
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

          {/* VISTA B: CARGAR APUNTES */}
          {activeTab === 'notes' && (
            <div className="max-w-xl mx-auto w-full space-y-6">
              {isProcessing ? (
                <div className="h-64 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 border-2 border-indigo-500/20 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                  <h3 className="font-bold text-lg">NoteLeap IA leyendo documento...</h3>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Analizando apuntes de manera profunda.</p>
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
                    <span className={`text-xs mt-1 ${darkMode ? 'text-[#64748B]' : 'text-slate-500'}`}>Explora apuntes de Software, Redes, Base de Datos, etc.</span>
                  </label>

                  {/* BOTÓN ULTRA GRUESO CORRECTO DE LA IMAGEN 5A0497.PNG */}
                  <button 
                    onClick={handleProcessIA}
                    disabled={!selectedFile}
                    className={`w-full py-4.5 min-h-[58px] rounded-xl font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2 border-2 ${
                      selectedFile 
                        ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-white hover:from-[#34D399] hover:to-[#10B981] border-[#10B981] shadow-lg shadow-emerald-500/20 hover:scale-[1.01] active:scale-[0.98]' 
                        : darkMode 
                          ? 'bg-slate-900/60 text-[#334155] border-slate-800 cursor-not-allowed' 
                          : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                    }`}
                  >
                    GENERAR EVALUACIÓN INTELIGENTE ✨
                  </button>
                </>
              )}
            </div>
          )}

          {/* VISTA C: QUIZ INTELIGENTE DINÁMICO DE MULTI-PREGUNTAS */}
          {activeTab === 'quiz' && (
            <div className="max-w-xl mx-auto w-full space-y-6">
              {!quizFinished ? (
                <>
                  {/* Cabecera del Quiz con Barra de Progreso */}
                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="text-[10px] font-bold text-[#38BDF8] bg-[#38BDF8]/10 px-2.5 py-1 rounded-full uppercase tracking-widest">
                        Materia: {quizDatabase[0].materia}
                      </span>
                      <span className={`text-xs font-semibold ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                        Pregunta {currentQuestionIndex + 1} de {quizDatabase[0].preguntas.length}
                      </span>
                    </div>
                    {/* Barra de progreso visual */}
                    <div className={`w-full h-1.5 rounded-full overflow-hidden ${darkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                      <div 
                        className="bg-indigo-500 h-full transition-all duration-300 rounded-full" 
                        style={{ width: `${((currentQuestionIndex + 1) / quizDatabase[0].preguntas.length) * 100}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Pregunta Activa */}
                  <h3 className="text-lg font-bold leading-snug">
                    {quizDatabase[0].preguntas[currentQuestionIndex].pregunta}
                  </h3>

                  {/* Opciones */}
                  <div className="space-y-3">
                    {/* Opción A */}
                    <div 
                      onClick={() => handleQuizSelection('A')}
                      className={`w-full p-4 rounded-xl border cursor-pointer transition-all ${
                        quizAnswer === 'A' 
                          ? quizDatabase[0].preguntas[currentQuestionIndex].correcta === 'A' 
                            ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500 font-bold' 
                            : 'bg-red-500/10 border-red-500 text-red-500 font-bold'
                          : darkMode ? 'bg-[#111625] border-slate-800 hover:bg-slate-900' : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                      }`}
                    >
                      <p className="text-sm">{quizDatabase[0].preguntas[currentQuestionIndex].opcionA}</p>
                    </div>

                    {/* Opción B */}
                    <div 
                      onClick={() => handleQuizSelection('B')}
                      className={`w-full p-4 rounded-xl border cursor-pointer transition-all ${
                        quizAnswer === 'B' 
                          ? quizDatabase[0].preguntas[currentQuestionIndex].correcta === 'B' 
                            ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500 font-bold' 
                            : 'bg-red-500/10 border-red-500 text-red-500 font-bold'
                          : darkMode ? 'bg-[#111625] border-slate-800 hover:bg-slate-900' : 'bg-white border-slate-200 hover:bg-slate-50 shadow-sm'
                      }`}
                    >
                      <p className="text-sm">{quizDatabase[0].preguntas[currentQuestionIndex].opcionB}</p>
                    </div>
                  </div>

                  {/* Retroalimentación Textual */}
                  {quizAnswer && (
                    <div className={`p-4 rounded-xl text-xs font-bold text-center ${
                      quizAnswer === quizDatabase[0].preguntas[currentQuestionIndex].correcta 
                        ? 'bg-emerald-500/10 text-emerald-400' 
                        : 'bg-red-500/10 text-red-400'
                    }`}>
                      {quizAnswer === quizDatabase[0].preguntas[currentQuestionIndex].correcta 
                        ? "¡Excelente! Respuesta correcta (+10 XP) 🎉" 
                        : "Respuesta incorrecta. Recuerda analizar el concepto clave en tus apuntes."}
                    </div>
                  )}

                  {/* Botón de control de Flujo */}
                  {quizAnswer && (
                    <button 
                      onClick={handleNextQuestion}
                      className="w-full h-10 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all active:scale-95"
                    >
                      {currentQuestionIndex + 1 < quizDatabase[0].preguntas.length ? "Siguiente Pregunta ➡️" : "Ver Resultados 🏆"}
                    </button>
                  )}
                </>
              ) : (
                /* PANTALLA DE RESULTADOS DE FIN DE QUIZ */
                <div className="text-center py-6 space-y-6">
                  <div className="inline-flex w-16 h-16 bg-[#FCD34D]/10 rounded-full items-center justify-center text-3xl mb-2">
                    🏆
                  </div>
                  <h2 className="text-2xl font-black text-white">¡Evaluación Completada!</h2>
                  
                  <div className={`p-6 rounded-2xl max-w-sm mx-auto border ${
                    darkMode ? 'bg-[#111625] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                  }`}>
                    <span className="text-xs font-bold uppercase text-slate-500 block mb-1">Tu Rendimiento</span>
                    <span className="text-4xl font-black text-indigo-500">{score} / {quizDatabase[0].preguntas.length}</span>
                    <p className={`text-xs mt-3 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Aciertos totales de lectura. Has sumado un total de <strong className="text-emerald-500">+{score * 10} XP</strong> a tu perfil.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto pt-4">
                    <button 
                      onClick={handleRestartQuiz}
                      className="flex-1 h-12 bg-[#1E293B] hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all border border-slate-800"
                    >
                      Intentar de Nuevo 🔄
                    </button>
                    <button 
                      onClick={() => {
                        setActiveTab('dashboard');
                        setSelectedFile(null);
                      }}
                      className="flex-1 h-12 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                    >
                      Ir al Dashboard 🏠
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* VISTA D: FLASHCARDS INTERACTIVAS */}
          {activeTab === 'flashcards' && (
            <div className="max-w-xl mx-auto w-full space-y-6">
              <div className="text-center mb-6">
                <span className="text-[10px] font-bold text-[#38BDF8] bg-[#38BDF8]/10 px-2.5 py-1 rounded-full uppercase tracking-widest">
                  Repaso Activo
                </span>
                <h2 className="text-xl font-black text-white tracking-tight mt-2">Tarjetas de Repaso Rápido</h2>
                <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Toca cualquier tarjeta para voltearla y ver la respuesta.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {quizDatabase[0].flashcards.map((card, index) => (
                  <div 
                    key={index}
                    onClick={() => setFlippedCardIndex(flippedCardIndex === index ? null : index)}
                    className={`min-h-[160dp] h-40 rounded-2xl p-5 flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300 border ${
                      flippedCardIndex === index 
                        ? 'bg-gradient-to-br from-[#1E1B4B] to-[#12102E] border-indigo-500/40 text-[#C7D2FE]' 
                        : darkMode ? 'bg-[#111625] border-slate-800/80 hover:border-slate-700' : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
                    }`}
                  >
                    {flippedCardIndex === index ? (
                      <p className="text-xs font-semibold leading-relaxed">{card.back}</p>
                    ) : (
                      <>
                        <span className="text-2xl mb-2">📇</span>
                        <p className="text-sm font-black text-white">{card.front}</p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VISTA E: RESUMEN INTELIGENTE IA */}
          {activeTab === 'summary' && (
            <div className="max-w-2xl mx-auto w-full space-y-6">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="text-[10px] font-bold text-[#10B981] bg-[#10B981]/10 px-2.5 py-1 rounded-full uppercase tracking-widest">
                  Compresión de Lectura
                </span>
              </div>

              <div className={`p-6 rounded-2xl border ${
                darkMode ? 'bg-[#111625] border-slate-800/80' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <h2 className="text-lg font-black text-white tracking-tight mb-4">Resumen Ejecutivo del Apunte</h2>
                <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  {quizDatabase[0].resumen}
                </p>
              </div>

              <div className="flex justify-center pt-2">
                <button 
                  onClick={() => setActiveTab('quiz')}
                  className="h-12 px-6 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all active:scale-95 shadow-md shadow-indigo-600/10"
                >
                  Poner a Prueba con un Quiz 📝
                </button>
              </div>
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
