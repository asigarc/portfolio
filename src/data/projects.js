export const projectsData = [
  {
    id: 'eurocoin-sdis',
    title: {
      es: 'EuroCoin — Sistema Bancario Distribuido (Online & P2P Offline)',
      en: 'EuroCoin — Distributed Banking System (Online & P2P Offline)',
    },
    desc: {
      es: 'Arquitectura distribuida híbrida (Cliente-Servidor, Autoridad Central RMI y P2P) en Java para Sistemas Distribuidos (UVa). Implementa servidores bancarios concurrentes, carteras (Wallet) y TPVs con protocolos propios online (A1-A12) y offline (O1-O10), persistencia JSON, almacén PKCS12 y seguridad SHA-256/MAC.',
      en: 'Hybrid distributed architecture (Client-Server, RMI Central Authority, and P2P) in Java for Distributed Systems (UVa). Features concurrent bank servers, digital wallets, and POS terminals using custom online (A1-A12) and offline (O1-O10) protocols, JSON persistence, PKCS12 truststores, and SHA-256/MAC security.',
    },
    tags: ['Java', 'TCP Sockets & RMI', 'Multithreading', 'SHA-256 / MAC', 'PKCS12'],
    github: 'https://github.com/asigarc/eurocoin-sdis',
    gitlab: null,
    demo: null,
  },
  {
    id: 'hotel-microservices-dbcs',
    title: {
      es: 'Plataforma Hotelera en Microservicios',
      en: 'Microservices Hotel Booking Platform',
    },
    desc: {
      es: 'Sistema distribuido basado en microservicios independientes con Spring Boot (Autenticación, Hoteles, Reservas y Usuarios), interfaz SPA desarrollada en Angular, Kong API Gateway y despliegue orquestado mediante contenedores Docker y Docker Compose.',
      en: 'Distributed system built on independent Spring Boot microservices (Authentication, Hotels, Bookings, and Users), an Angular SPA frontend, Kong API Gateway, and containerized orchestration via Docker and Docker Compose.',
    },
    tags: ['Spring Boot', 'Angular', 'Kong Gateway', 'Docker Compose', 'MariaDB'],
    github: 'https://github.com/asigarc/grupo5-dbcs24-25',
    gitlab: null,
    demo: null,
  },
  {
    id: 'uvaeats-ssw',
    title: {
      es: 'UVaEats — Gestión de Pedidos en Cafeterías UVa',
      en: 'UVaEats — University Cafeteria Ordering Platform',
    },
    desc: {
      es: 'Aplicación web MVC desarrollada en Jakarta EE (Servlets, JSP y JDBC con Pool de Conexiones) para la gestión integral de menús, ofertas y pedidos online en las cafeterías universitarias con control de roles (clientes y administradores).',
      en: 'MVC web application built with Jakarta EE (Servlets, JSP, and JDBC Connection Pooling) for managing menus, offers, and online food orders across university cafeterias with role-based access control.',
    },
    tags: ['Jakarta EE', 'Servlets & JSP', 'JDBC / MySQL', 'HTML / CSS', 'MVC'],
    github: 'https://github.com/asigarc/ssw-uvaeats',
    gitlab: null,
    demo: null,
  },
  {
    id: 'bright-futures',
    title: {
      es: 'Bright Futures — App Educativa Gamificada',
      en: 'Bright Futures — Gamified Language Learning App',
    },
    desc: {
      es: 'Aplicación móvil Android desarrollada en equipo con Kotlin, Jetpack Compose (arquitectura MVVM) y Firebase. Incluye ejercicios interactivos, panel de gestión docente, sistema de gamificación con monedas y tipografía accesible OpenDyslexic.',
      en: 'Collaborative Android mobile app built with Kotlin, Jetpack Compose (MVVM architecture), and Firebase. Features interactive exercises, a teacher management dashboard, coin-based gamification, and OpenDyslexic accessibility font.',
    },
    tags: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Firebase', 'Android'],
    github: 'https://github.com/asigarc/bright-futures',
    gitlab: null,
    demo: null,
  },
  {
    id: 'transport-persistence-tds',
    title: {
      es: 'Sistema de Transporte y Persistencia Transaccional',
      en: 'Transport System & Transactional Persistence',
    },
    desc: {
      es: 'Aplicación empresarial en Java con mapeo objeto-relacional mediante Hibernate ORM y HSQLDB, control de niveles de aislamiento en transacciones concurrentes y validación exhaustiva mediante suites de pruebas unitarias y de integración con JUnit.',
      en: 'Enterprise Java application featuring object-relational mapping with Hibernate ORM and HSQLDB, concurrent transaction isolation control, and comprehensive unit and integration test suites using JUnit.',
    },
    tags: ['Java', 'Hibernate ORM', 'HSQLDB', 'JUnit', 'TDD'],
    github: 'https://github.com/asigarc/practica3-grupo5-tds',
    gitlab: null,
    demo: null,
  },
  {
    id: 'nfc-medic',
    title: {
      es: 'NFC Medic — Gestión Clínica de Medicación (En desarrollo)',
      en: 'NFC Medic — Clinical Medication Management (Work in Progress)',
    },
    desc: {
      es: 'Aplicación móvil accesible (WCAG AAA) en desarrollo con Flutter y Supabase para el control seguro de medicación mediante etiquetas NFC (NDEF). Implementa pautas por intervalos u horas fijas, modo paciente simplificado vinculado por PIN de 6 dígitos o Deep Links, aislamiento de datos por Row Level Security (RLS), cumplimiento RGPD sanitario (Art. 9, portabilidad JSON y derecho al olvido) y alertas automáticas a cuidadores mediante PostgreSQL (pg_cron), Edge Functions y OneSignal.',
      en: 'Accessible mobile application (WCAG AAA) in development built with Flutter and Supabase for safe medication tracking via NFC tags (NDEF). Features interval and fixed-time schedules, a simplified patient kiosk mode linked via 6-digit PIN or Deep Links, Row Level Security (RLS) data isolation, healthcare GDPR compliance (Art. 9, JSON portability, and right to erasure), and automated caregiver alerts powered by PostgreSQL (pg_cron), Edge Functions, and OneSignal.',
    },
    tags: [
      'Flutter / Dart',
      'Supabase (PostgreSQL & RLS)',
      'NFC (NDEF)',
      'Edge Functions',
      'WCAG AAA / RGPD',
      'En desarrollo',
    ],
    github: null,
    gitlab: null,
    demo: null,
  },
];