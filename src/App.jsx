/**
 * Componente Principal (Orquestrador) - App.jsx
 */
import React, { useState } from 'react';
import bannerImage from './assets/banner.jpeg';

import { Projetos } from './components/Projetos';
import { Contato } from './components/Contato';

const App = () => {
  const [isDarkMode] = useState(true);

  const theme = {
    bgApp: '#0d1117',
    bgSection: '#161b22',
    cardBg: '#1c2128',
    textPrimary: '#c9d1d9',
    textSecondary: '#8b949e',
    accent: '#58a6ff',
    border: '#30363d',
    inputBg: '#0d1117'
  };

  const styles = {
    container: {
      backgroundColor: theme.bgApp,
      color: theme.textPrimary,
      fontFamily: 'Inter, sans-serif',
      minHeight: '100vh',
      width: '100%',
      overflowX: 'hidden'
    },
    text: { lineHeight: '1.8', color: theme.textSecondary },
    card: {
      backgroundColor: theme.cardBg,
      border: `1px solid ${theme.border}`,
      borderRadius: '8px',
      padding: '24px'
    },
    tag: {
      backgroundColor: 'rgba(88, 166, 255, 0.1)',
      color: theme.accent,
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '0.8rem',
      margin: '3px',
      display: 'inline-block'
    },
    btnOutline: {
      border: `1px solid ${theme.accent}`,
      borderRadius: '6px',
      color: theme.accent,
      fontWeight: '500',
      backgroundColor: 'transparent',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>

      {/* 1. NAVEGACAO */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backgroundColor: 'rgba(13, 17, 23, 0.8)',
        backdropFilter: 'blur(10px)',
        padding: '25px 0',
        display: 'flex',
        justifyContent: 'center',
        gap: '40px'
      }}>
        <a href="#sobre" style={{ color: '#fff', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem', letterSpacing: '0.5px' }}>Sobre</a>
        <a href="#projetos" style={{ color: '#fff', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem', letterSpacing: '0.5px' }}>Projetos</a>
        <a href="#contato" style={{ color: '#fff', textDecoration: 'none', fontWeight: '500', fontSize: '0.95rem', letterSpacing: '0.5px' }}>Contato</a>
      </nav>

      {/* 2. HERO SECTION - tela cheia com rosto centralizado */}
      <section style={{
        width: '100%',
        minHeight: '100vh',
        backgroundImage: `linear-gradient(to right, rgba(13, 17, 23, 0.75), rgba(13, 17, 23, 0.4)), url(${bannerImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'top center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        padding: '0 20px',
        margin: 0
      }}>
        <h1 style={{ fontSize: '3.5rem', color: '#fff', marginBottom: '10px', fontWeight: '700', letterSpacing: '-1px', textAlign: 'center' }}>
          Marcos Vinicius
        </h1>
        <h2 style={{ fontSize: '1.6rem', color: '#8b949e', fontWeight: '300', margin: 0, letterSpacing: '0.5px', textAlign: 'center' }}>
          Programador Junior Full Stack
        </h2>
      </section>

      {/* 3. PROJETOS */}
      <Projetos theme={theme} styles={styles} />

      {/* 4. CONTATO */}
      <Contato theme={theme} styles={styles} />

      {/* 5. RODAPE */}
      <footer style={{
        textAlign: 'center',
        padding: '40px',
        borderTop: `1px solid ${theme.border}`,
        backgroundColor: theme.bgApp,
        color: theme.textSecondary,
        fontSize: '0.9rem'
      }}>
        <p>2026 Marcos Vinicius | Programador Junior Full Stack. Todos os direitos reservados.</p>
      </footer>

    </div>
  );
};

export default App;
