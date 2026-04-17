import { useState, useEffect } from 'react';
import projt from './assets/projt.jpeg';
import perfil from './assets/perfil.jpeg';
import ProjectCard from './assets/components/ProjectCard'; // ajuste o path se necessário
import './index.css';

function App() {
  // Smooth scroll com offset + cleanup
  useEffect(() => {
    const allLinks = document.querySelectorAll('a[href^="#"]');
    
    const handleClick = (e) => {
      const targetId = this.getAttribute('href');
      if (targetId === "#" || targetId === "") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const offsetTop = targetElement.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        
        // Fecha menu mobile se aberto
        const navLinks = document.getElementById('navLinks');
        const hamburger = document.getElementById('hamburger');
        if (navLinks?.classList.contains('active')) {
          navLinks.classList.remove('active');
          const icon = hamburger?.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        }
      }
    };

    allLinks.forEach(anchor => {
      anchor.addEventListener('click', handleClick);
    });

    return () => {
      allLinks.forEach(anchor => {
        anchor.removeEventListener('click', handleClick);
      });
    };
  }, []);

  // Menu mobile toggle com cleanup
  useEffect(() => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (!hamburger || !navLinks) return;

    const handleClick = (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('active');
      const icon = hamburger.querySelector('i');
      if (navLinks.classList.contains('active')) {
        icon?.classList.remove('fa-bars');
        icon?.classList.add('fa-times');
      } else {
        icon?.classList.remove('fa-times');
        icon?.classList.add('fa-bars');
      }
    };

    const handleDocumentClick = (event) => {
      if (!navLinks.contains(event.target) && !hamburger.contains(event.target) && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon?.classList.remove('fa-times');
        icon?.classList.add('fa-bars');
      }
    };

    hamburger.addEventListener('click', handleClick);
    document.addEventListener('click', handleDocumentClick);

    return () => {
      hamburger.removeEventListener('click', handleClick);
      document.removeEventListener('click', handleDocumentClick);
    };
  }, []);

  // Scroll reveal com IntersectionObserver + cleanup
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-up');
    if (!fadeElements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -30px 0px" });

    fadeElements.forEach(el => observer.observe(el));

    // Verifica elementos já visíveis no carregamento
    const handleLoad = () => {
      fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      });
    };
    window.addEventListener('load', handleLoad);

    return () => {
      observer.disconnect();
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  // Efeito de scroll no header
  useEffect(() => {
    const header = document.querySelector('header');
    if (!header) return;

    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.style.background = 'rgba(5, 7, 15, 0.95)';
        header.style.backdropFilter = 'blur(16px)';
      } else {
        header.style.background = 'rgba(5, 7, 15, 0.85)';
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header>
        <div className="nav-container">
          <div className="logo">Portifolio</div>
          <div className="hamburger" id="hamburger">
            <i className="fas fa-bars"></i>
          </div>
          <ul className="nav-links" id="navLinks">
            <li><a href="#sobre">Sobre mim</a></li>
            <li><a href="#projetos">Meus projetos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>
      </header>

      <main>
        {/* Hero section */}
        <section className="hero fade-up" id="home">
          <div className="hero-content">
            <p>Olá, me chamo Pelton Damasceno Saraiva. Tenho 45 anos, cristão evangélico, apaixonado pela família, casado e com dois filhos. Amante da fotografia, fotógrafo profissional.</p>
            <div className="btn-group">
              <a href="#projetos" className="btn"><i className="fas fa-arrow-down"></i> Ver projetos</a>
              <a href="#contato" className="btn btn-outline"><i className="fab fa-whatsapp"></i> Vamos conversar</a>
            </div>
          </div>
          <div className="profile-frame">
            <img src={perfil} alt="Pelton Damasceno Saraiva" className="profile-pic" />
          </div>
        </section>

        {/* Sobre mim */}
        <section id="sobre" className="fade-up">
          <h2 className="section-title">Sobre mim</h2>
          <div className="about-text">
            <p>
              <i className="fas fa-quote-left" style={{ color: '#6366f1', marginRight: '6px' }}></i>
              Me chamo Pelton Damasceno Saraiva, tenho 45 anos, cristão evangélico. Apaixonado por tecnologia, desenvolvo soluções web com performance e estética. Acredito que código também é arte: cada animação, cada transição, conta uma história.
            </p>
          </div>
        </section>

        {/* Meus projetos */}
        <section id="projetos" className="fade-up">
          <h2 className="section-title">Meus projetos</h2>
          <div className="projects-grid">
            <ProjectCard
              imageUrl={projt}
              title="Projeto a ser desenvolvido"
              description="Ainda será desenvolvido um projeto com animações suaves."
              techStack={["HTML", "CSS", "JS"]}
              githubUrl="https://github.com/peltonsaraiva/portifolio2"
            />
            {/* Adicione mais ProjectCard aqui conforme necessário */}
          </div>
        </section>

        {/* Contato */}
        <section id="contato" className="fade-up">
          <h2 className="section-title">Vamos nos conectar</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3><i className="fas fa-paper-plane"></i> Fale comigo</h3>
              <p>Estou sempre aberto a novos desafios, colaborações ou apenas um bate-papo sobre tecnologia. Me chame no WhatsApp ou explore meu código no GitHub.</p>
              <div className="contact-links">
                <a href="https://github.com/peltonsaraiva/portifolio2" target="_blank" className="contact-card" rel="noopener noreferrer">
                  <i className="fab fa-github"></i> GitHub
                </a>
                <a href="https://wa.me/558688032111" target="_blank" className="contact-card" rel="noopener noreferrer">
                  <i className="fab fa-whatsapp"></i> WhatsApp
                </a>
              </div>
              <div style={{ marginTop: '1.5rem' }}>
                <p><i className="fas fa-envelope" style={{ color: '#818cf8' }}></i> peltonsaraiva@gmail.com</p>
                <p><i className="fas fa-map-marker-alt"></i> Barro Duro, PI</p>
              </div>
            </div>
            <div className="social-quote">
              <i className="fas fa-quote-right" style={{ fontSize: '2rem', color: '#6366f1', opacity: 0.7 }}></i>
              <p style={{ fontSize: '1rem' }}>“O design não é apenas o que parece, mas como funciona — e a emoção que transmite.”</p>
              <span style={{ fontSize: '0.8rem' }}>Pelton Damasceno Saraiva</span>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Pelton Damasceno Saraiva</p>
        <p style={{ marginTop: '6px' }}><i className="fas fa-code-branch"></i> Todos os projetos são conceituais e representam minha paixão por tecnologia</p>
      </footer>
    </>
  );
}

export default App;
