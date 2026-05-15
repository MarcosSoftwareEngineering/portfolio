/**
 * Componente: Galeria de Projetos (Full-Width)
 * Responsabilidade: Renderizar os cards de projetos de forma responsiva e sem limites de margem lateral interna.
 */
import React from 'react';
import { projectsData } from '../data/projectsData';

export function Projetos({ theme }) {
  // Configuração interna de layout modular
  const sectionStyle = {
    backgroundColor: theme.bgSection,
    padding: '80px 40px',
    width: '100vw',         // Garante largura total da viewport
    boxSizing: 'border-box'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', // Grid fluida e responsiva
    gap: '30px',
    width: '100%',
    marginTop: '40px'
  };

  return (
    <section id="projetos" style={sectionStyle}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Título de Seção Minimalista */}
        <h2 style={{ 
          fontSize: '2rem', 
          fontWeight: '600', 
          color: theme.textPrimary,
          letterSpacing: '-0.5px'
        }}>
          Projetos em Destaque
        </h2>
        
        <div style={gridStyle}>
          {projectsData.map((project) => (
            <a 
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', color: 'inherit' }}
              className="project-card-wrapper"
            >
              {/* Card Container */}
              <div style={{
                backgroundColor: '#1c2128', // Fundo escuro fixo para os cards de tecnologia
                border: `1px solid ${theme.border}`,
                borderRadius: '8px',
                overflow: 'hidden',
                height: '100%',
                display: 'flex',
                flexDirection: 'column'
              }} className="hover-card">
                
                {/* Imagem do Projeto */}
                <div style={{ width: '100%', height: '180px', overflow: 'hidden', backgroundColor: '#0d1117' }}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                  />
                </div>

                {/* Conteúdo Informativo */}
                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#ffffff', marginBottom: '10px' }}>
                    {project.title}
                  </h3>
                  
                  <p style={{ fontSize: '0.9rem', color: '#8b949e', lineHeight: '1.5', flex: 1, marginBottom: '15px' }}>
                    {project.description}
                  </p>

                  {/* Badges de Stack */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {project.tags.map((tag) => (
                      <span 
                        key={tag} 
                        style={{
                          backgroundColor: 'rgba(88, 166, 255, 0.1)',
                          color: '#58a6ff',
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}