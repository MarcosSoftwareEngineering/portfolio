/**
 * src/components/Contato.jsx
 * Componente de Contato utilizando React Icons
 */
import React, { useState } from 'react';
import { FaWhatsapp, FaGithub, FaLinkedin, FaFilePdf } from 'react-icons/fa';

export function Contato({ theme, styles }) {
  const [formData, setFormData] = useState({ nome: '', email: '', mensagem: '' });
  const [formStatus, setFormStatus] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('Enviando...');
    setTimeout(() => {
      setFormStatus('Mensagem enviada com sucesso!');
      setFormData({ nome: '', email: '', mensagem: '' });
    }, 1000);
  };

  return (
    <section id="contato" style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
      <h2 style={{ fontSize: '2rem', color: '#fff', textAlign: 'center', marginBottom: '40px' }}>Contato</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>

        {/* LADO ESQUERDO: Links Sociais */}
        <div>
          <p style={styles.text}>Disponível para novos projetos e parcerias em engenharia de software.</p>

          <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <a href="https://wa.me/5571987772415" target="_blank" rel="noopener noreferrer"
              style={{ color: theme.accent, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaWhatsapp size={24} /> WhatsApp
            </a>
            <a href="https://github.com/MarcosSoftwareEngineering" target="_blank" rel="noopener noreferrer"
              style={{ color: theme.accent, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaGithub size={24} /> GitHub
            </a>
            <a href="https://linkedin.com/in/seu-perfil" target="_blank" rel="noopener noreferrer"
              style={{ color: theme.accent, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FaLinkedin size={24} /> LinkedIn
            </a>
          </div>

          {/* ✅ CORRIGIDO: usa styles.btnOutline que agora existe no App.jsx */}
          <div style={{ marginTop: '40px' }}>
            <a
              href="/Currículo_Marcos.pdf"
              download
              style={{
                ...styles.btnOutline,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 24px',
                textDecoration: 'none'
              }}
            >
              <FaFilePdf size={20} /> Baixar CV
            </a>
          </div>
        </div>

        {/* LADO DIREITO: Formulário */}
        <div style={styles.card}>
          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleInputChange}
              required
              placeholder="Nome"
              style={{
                padding: '14px',
                borderRadius: '6px',
                border: `1px solid ${theme.border}`,
                backgroundColor: theme.inputBg,
                color: '#fff',
                outline: 'none',
                fontSize: '1rem'
              }}
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="Email"
              style={{
                padding: '14px',
                borderRadius: '6px',
                border: `1px solid ${theme.border}`,
                backgroundColor: theme.inputBg,
                color: '#fff',
                outline: 'none',
                fontSize: '1rem'
              }}
            />
            <textarea
              name="mensagem"
              value={formData.mensagem}
              onChange={handleInputChange}
              required
              placeholder="Mensagem"
              rows="4"
              style={{
                padding: '14px',
                borderRadius: '6px',
                border: `1px solid ${theme.border}`,
                backgroundColor: theme.inputBg,
                color: '#fff',
                resize: 'vertical',
                outline: 'none',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
            />
            <button
              type="submit"
              style={{
                backgroundColor: theme.accent,
                color: '#000',
                padding: '14px',
                borderRadius: '6px',
                fontWeight: 'bold',
                border: 'none',
                cursor: 'pointer',
                fontSize: '1rem'
              }}
            >
              Enviar
            </button>
            {formStatus && (
              <p style={{ color: theme.accent, textAlign: 'center', marginTop: '10px' }}>
                {formStatus}
              </p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
}
