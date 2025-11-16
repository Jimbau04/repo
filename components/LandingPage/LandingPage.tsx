'use client';

import React from 'react';
import { ChevronRight, Star, Check, Radar, Zap } from 'lucide-react';
import styles from './LandingPage.module.css';

// Importamos lógica y datos
import { useScrollEffect, features, testimonials } from './useLandingPage';

export default function LandingPage() {

  const scrollY = useScrollEffect();

  return (
    <div className={styles.container}>
      {/* Video Background */}
      <div className={styles.videoContainer}>
        <div className={styles.videoOverlay}></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className={styles.video}
        >
          <source src="/video-bg.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* Hero Section */}
        <div className={styles.heroSection}>
          <div 
            className={styles.heroContent}
            style={{
              transform: `translateY(${scrollY * 0.5}px)`,
              opacity: 1 - scrollY / 500
            }}
          >
            {/* Logo/Icon */}
            <div className={styles.logoContainer}>
              <div className={styles.logoWrapper}>
                <div className={styles.logoGlow}></div>
                <Radar className={styles.logoIcon} />
              </div>
            </div>

            {/* Main Title */}
            <h1 className={styles.mainTitle}>
              Radar Talento
            </h1>

            {/* Subtitle */}
            <p className={styles.subtitle}>
              Tu talento en el radar de las mejores oportunidades
            </p>

            {/* Description */}
            <p className={styles.description}>
              Una plataforma inteligente que conecta profesionales con oportunidades perfectas. 
              Crea tu perfil, activa el radar y recibe matches que realmente importan.
            </p>

            {/* CTA Button */}
            <button className={styles.ctaButton}>
              Crear mi Perfil de Talento
              <ChevronRight className={`w-6 h-6 ${styles.ctaIcon}`} />
              <div className={styles.ctaButtonGlow}></div>
            </button>

            {/* Stats */}
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <div className={`${styles.statNumber} ${styles.statNumberPurple}`}>5K+</div>
                <div className={styles.statLabel}>Talentos Activos</div>
              </div>
              <div className={styles.statItem}>
                <div className={`${styles.statNumber} ${styles.statNumberPink}`}>500+</div>
                <div className={styles.statLabel}>Empresas</div>
              </div>
              <div className={styles.statItem}>
                <div className={`${styles.statNumber} ${styles.statNumberPurple}`}>95%</div>
                <div className={styles.statLabel}>Match Rate</div>
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className={styles.scrollIndicator}>
            <div className={styles.scrollMouse}>
              <div className={styles.scrollDot}></div>
            </div>
          </div>
        </div>

        {/* How It Works Section */}
        <div className={styles.section} id="como-funciona">
          <div className="max-w-7xl mx-auto">
            <h2 className={styles.sectionTitle}>
              ¿Cómo Funciona?
            </h2>
            <p className={styles.sectionSubtitle}>
              Cuatro pasos simples para conectar con tu próxima gran oportunidad
            </p>

            <div className={styles.featuresGrid}>
              {features.map((feature, index) => (
                <div key={index} style={{ position: 'relative' }}>
                  <div className={styles.featureCard}>
                    <div className={styles.featureIconWrapper}>
                      {feature.icon}
                    </div>
                    <div className={styles.featureNumber}>
                      {index + 1}
                    </div>
                    <h3 className={styles.featureTitle}>
                      {feature.title}
                    </h3>
                    <p className={styles.featureDescription}>
                      {feature.description}
                    </p>
                  </div>
                  {index < features.length - 1 && (
                    <div className={styles.featureArrow}>
                      <ChevronRight className="w-8 h-8 text-purple-500/50" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Demo Visual Section */}
        <div className={styles.sectionAlt}>
          <div className="max-w-6xl mx-auto">
            <h2 className={styles.sectionTitle}>
              Matchmaking Inteligente
            </h2>

            <div className={styles.demoContainer}>
              {/* Animated Radar Effect */}
              <div className={styles.radarEffect}>
                <div className={styles.radarCircles}>
                  <div className={styles.radarCircle}></div>
                  <div className={`${styles.radarCircle} ${styles.radarCircle2}`}></div>
                  <div className={`${styles.radarCircle} ${styles.radarCircle3}`}></div>
                </div>
              </div>

              <div className={styles.demoContent}>
                <div>
                  <Radar className={styles.radarIcon} />
                </div>
                <h3 className={styles.demoTitle}>Análisis en Tiempo Real</h3>
                <p className={styles.demoDescription}>
                  Nuestro radar analiza miles de oportunidades cada segundo para encontrar 
                  los matches perfectos basados en tus habilidades y preferencias
                </p>
                
                <div className={styles.checkGrid}>
                  <div className={styles.checkItem}>
                    <Check className={styles.checkIcon} />
                    <div className={styles.checkLabel}>Coincidencia de Skills</div>
                  </div>
                  <div className={styles.checkItem}>
                    <Check className={styles.checkIcon} />
                    <div className={styles.checkLabel}>Cultura Compatible</div>
                  </div>
                  <div className={styles.checkItem}>
                    <Check className={styles.checkIcon} />
                    <div className={styles.checkLabel}>Salario Alineado</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className={styles.section} id="testimonios">
          <div className="max-w-7xl mx-auto">
            <h2 className={styles.sectionTitle}>
              Lo que Dicen Nuestros Talentos
            </h2>
            <p className={styles.sectionSubtitle}>
              Historias reales de profesionales que encontraron su match perfecto
            </p>

            <div className={styles.testimonialsGrid}>
              {testimonials.map((testimonial, index) => (
                <div key={index} className={styles.testimonialCard}>
                  <div className={styles.starsContainer}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className={styles.star} />
                    ))}
                  </div>
                  <p className={styles.testimonialText}>
                    "{testimonial.content}"
                  </p>
                  <div className={styles.testimonialAuthor}>
                    <div className={styles.authorName}>{testimonial.name}</div>
                    <div className={styles.authorRole}>{testimonial.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Final CTA Section */}
        <div className={styles.sectionAlt} id="contacto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className={styles.sectionTitle} style={{ fontSize: '3.75rem' }}>
              ¿Listo para Encontrar tu Match Perfecto?
            </h2>
            <p className={styles.description}>
              Únete a miles de profesionales que ya están conectando con oportunidades increíbles
            </p>
            <button className={styles.ctaButton} style={{ fontSize: '1.5rem', padding: '1.5rem 3rem' }}>
              Comenzar Ahora
              <Zap className="w-7 h-7" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
