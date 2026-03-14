import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';
import './index.css';
import NuevaRuta from './NuevaRuta';

function Tutorial() {
  const [activeTab, setActiveTab] = useState(0);

  const steps = [
    {
      title: "1. Justificación",
      content: (
        <div className="step-content">
          <h2>Justificación del Framework (React + Vite)</h2>
          
          <h3>¿Para qué sirve?</h3>
          <p>React es una biblioteca para construir interfaces de usuario interactivas y reactivas. Permite crear Single Page Applications (SPAs) donde la página no se recarga completamente al navegar.</p>

          <h3>¿Qué aplicaciones tiene?</h3>
          <p>Se utiliza para desarrollar desde aplicaciones web complejas (dashboards, plataformas de e-commerce, redes sociales) hasta aplicaciones móviles escalables (utilizando React Native).</p>

          <h3>¿Sobre qué lenguajes se apoya?</h3>
          <p>Se basa fundamentalmente en <strong>JavaScript (o TypeScript)</strong>. Además, utiliza <strong>JSX</strong>, que es una extensión de sintaxis que permite escribir código similar a HTML directamente dentro de JS, y se apoya en <strong>CSS</strong> para los estilos.</p>

          <h3>¿Qué prerrequisitos necesita?</h3>
          <p>Para empezar, necesitas conocimientos de HTML, CSS y bases de JavaScript moderno (ES6+). A nivel de software, requiere tener instalado <strong>Node.js</strong> y su gestor de paquetes <strong>npm</strong> (o yarn/pnpm).</p>
        </div>
      )
    },
    {
      title: "2. Instalación",
      content: (
        <div className="step-content">
          <h2>Proceso de Instalación</h2>

          <h3>¿Se precisa instalación y qué versiones se necesitan?</h3>
          <p>Sí, se requiere preparar el entorno. Necesitarás tener <strong>Node.js (versión 18+ recomendada)</strong> instalado en tu sistema operativo, el cual incluye npm.</p>

          <h3>¿Qué pasos hay que realizar?</h3>
          <p>Para crear un proyecto moderno se utiliza Vite (una herramienta de construcción rapidísima). Abre tu terminal y ejecuta:</p>
          <div className="code-block">
            <pre>
              <code>
                <span className="comment"># Crea el proyecto interactivo en la carpeta actual o una nueva</span>{'\n'}
                <span className="command">npm create vite@latest mi-proyecto -- --template react</span>{'\n'}
                <span className="command">cd mi-proyecto</span>{'\n'}
                <span className="comment"># Instala las dependencias del framework</span>{'\n'}
                <span className="command">npm install</span>
              </code>
            </pre>
          </div>

          <h3>Configuraciones extra (Rutas, Entorno, BD)</h3>
          <ul>
            <li><strong>Rutas:</strong> Todo el código fuente debe ir en la ruta de la carpeta <code>/src</code>.</li>
            <li><strong>Variables de entorno:</strong> Vite usa archivos <code>.env</code> en la raíz. Las variables deben empezar con <code>VITE_</code> para ser públicas.</li>
            <li><strong>Base de datos:</strong> React <strong>NO</strong> necesita base de datos por sí mismo, ya que corre en el navegador del cliente (Frontend). Para bases de datos, se debe conectar a una API externa (Backend).</li>
          </ul>
        </div>
      )
    },
    {
      title: "3. Primeros Pasos",
      content: (
        <div className="step-content">
          <h2>Tu primer "Hola Mundo"</h2>
          <p>La forma más rápida de ver React en acción es editar el archivo principal donde arranca la vista. Usualmente es <code>src/App.jsx</code>.</p>
          
          <p>Un componente en React es simplemente una función de JavaScript que retorna JSX:</p>
          <div className="code-block" style={{ borderLeftColor: '#f1c40f' }}>
            <pre>
              <code>
                <span className="keyword">function</span> <span className="function">HolaMundo</span>() {'{'}{'\n'}
                {'  '}<span className="keyword">return</span> ({'\n'}
                {'    '}&lt;<span className="tag">div</span> <span className="attribute">className</span>=<span className="string">"mi-clase"</span>&gt;{'\n'}
                {'      '}&lt;<span className="tag">h1</span>&gt;¡Hola Mundo desde React! 🌍&lt;/<span className="tag">h1</span>&gt;{'\n'}
                {'    '}&lt;/<span className="tag">div</span>&gt;{'\n'}
                {'  '});{'\n'}
                {'}'}{'\n'}
                {'\n'}
                <span className="keyword">export default</span> HolaMundo;
              </code>
            </pre>
          </div>
          <div className="demo-box interactive">
            <h1>¡Hola Mundo desde React! 🌍</h1>
            <p>Con solo unas líneas puedes pintar elementos complejos en la pantalla.</p>
          </div>
        </div>
      )
    },
    {
      title: "4. Utilización",
      content: (
        <div className="step-content">
          <h2>Creación y Ejecución del Proyecto</h2>

          <h3>¿Cómo empezar a crear una aplicación base?</h3>
          <p>Una vez ejecutado el comando de instalación de Vite, el framework te da una estructura de carpetas mínima:</p>
          <ul>
            <li><code>index.html</code>: El punto de entrada principal.</li>
            <li><code>src/main.jsx</code>: El script inicial de React que inyecta la app en el HTML.</li>
            <li><code>src/App.jsx</code>: Tu primer componente de interfaz. Aquí es donde comienzas a añadir tu código y llamar a otros componentes.</li>
          </ul>

          <h3>¿Cómo visualizar los resultados de la ejecución?</h3>
          <p>Vite incluye un servidor de desarrollo. En tu terminal, dentro de la carpeta del proyecto, ejecuta:</p>
          <div className="code-block">
            <pre>
              <code>
                <span className="command">npm run dev</span>
              </code>
            </pre>
          </div>
          <p className="note">💡 El servidor se iniciará y te dará una URL local (generalmente <code>http://localhost:5173</code>). Abre esa dirección en tu navegador web. Gracias al "Hot Reloading", cualquier cambio que guardes en tus archivos se verá reflejado instantáneamente sin recargar la página.</p>
        </div>
      )
    },
    {
      title: "5. Funcionamiento",
      content: (
        <div className="step-content">
          <h2>¿Cómo funciona React internamente?</h2>

          <h3>¿Actúa sobre páginas, ficheros, secciones?</h3>
          <p>React es para aplicaciones de "página única" (SPA). Actúa sobre un único archivo físico (<code>index.html</code>), y mediante JavaScript inyecta e intercambia "componentes" en una sección específica (generalmente un <code>&lt;div id="root"&gt;</code>). Para el usuario parece que cambia de páginas, pero en realidad solo se están redibujando componentes en la misma pantalla usando un <strong>Virtual DOM</strong> súper rápido.</p>

          <h3>¿Cómo se editan o modifican los ficheros?</h3>
          <p>Toda la interfaz se divide en componentes independientes (archivos <code>.jsx</code>). Usando tu editor de código (como VS Code), modificas estos archivos. Cada componente puede tener su propio estado, lógica y estilos. Cuando modificas un <code>.jsx</code> en <code>src/</code>, las herramientas de desarrollo lo compilan en tiempo real.</p>

          <h3>¿Cómo se referencian ficheros desde otras aplicaciones?</h3>
          <p>Si necesitas acceder a recursos externos, APIs de backend, o microservicios de otras aplicaciones, puedes referenciar dichas APIs a través de bibliotecas como <code>fetch()</code> o <code>axios</code> en tus componentes. Si incluyes una librería externa o un archivo local de la misma estructura de carpetas como estilos globales, se importan usando <code>import</code> según el estándar de ES Modules.</p>
        </div>
      )
    },
    {
      title: "6. Conclusiones",
      content: (
        <div className="step-content">
          <h2>Conclusiones del Alcance</h2>
          <p>React, impulsado por herramientas modernas como Vite, representa uno de los ecosistemas más completos, veloces y adoptados para el desarrollo web en la actualidad.</p>
          
          <ul>
            <li><strong>Potencia y Flexibilidad:</strong> Es excepcional para crear interfaces interactivas de cualquier tamaño, pero mantiene la premisa de ser solo una "librería de UI", por lo que puedes agregar herramientas a medida según el proyecto lo requiera (por ejemplo, React Router para navegación).</li>
            <li><strong>Curva de Aprendizaje:</strong> Aunque requiere dominar JavaScript moderno y el paradigma de componentes y estado, el flujo de desarrollo ("Hot Reload") hace que la experiencia sea muy ágil.</li>
            <li><strong>Alcance:</strong> Es la base ideal no solo para la web y Single Page Applications robustas, sino también como escalón para aplicaciones móviles y de escritorio mediante tecnologías hermanas como React Native o Electron. No importa qué tan grande sea un proyecto, esta arquitectura lo soporta adecuadamente.</li>
          </ul>

          <div className="demo-box">
            <h1 className="titulo-colorido" style={{textAlign: 'center', marginBottom: 0}}>¡Estás listo para programar! 🚀</h1>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="tutorial-layout">
      <nav className="sidebar">
        {steps.map((step, index) => (
          <button
            key={index}
            className={`step-btn ${activeTab === index ? 'active' : ''}`}
            onClick={() => setActiveTab(index)}
          >
            <div className="step-indicator">
              <div className="step-dot"></div>
            </div>
            <span>{step.title}</span>
          </button>
        ))}
      </nav>

      <section className="content-area">
        <div className="content-wrapper" key={activeTab}>
          {steps[activeTab].content}
        </div>

        <div className="navigation-controls">
          <button
            className="nav-btn prev"
            disabled={activeTab === 0}
            onClick={() => setActiveTab(Math.max(0, activeTab - 1))}
          >
            ← Anterior
          </button>
          <button
            className="nav-btn next"
            disabled={activeTab === steps.length - 1}
            onClick={() => setActiveTab(Math.min(steps.length - 1, activeTab + 1))}
          >
            {activeTab === steps.length - 1 ? '¡Finalizar!' : 'Siguiente →'}
          </button>
        </div>
      </section>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <div className="glow-orb top-left"></div>
        <div className="glow-orb bottom-right"></div>

        <main className="glass-panel">
          <header className="header">
            <div className="logo-container">
              <span className="react-logo">⚛️</span>
              <h1>Mi Tutorial de React</h1>
            </div>
            <p>Pasos para aprender React desde cero!</p>
            <nav className="main-nav">
              <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Tutorial
              </NavLink>
              <NavLink to="/nueva-ruta" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Nueva Ruta
              </NavLink>
            </nav>
          </header>

          <Routes>
            <Route path="/" element={<Tutorial />} />
            <Route path="/nueva-ruta" element={<NuevaRuta />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
