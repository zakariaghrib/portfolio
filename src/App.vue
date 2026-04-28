<script setup>
import { ref, onMounted } from 'vue'

// --- GESTION DE L'INTERFACE ---
const isMobileMenuOpen = ref(false)
const isDarkMode = ref(false)

// Initialisation du Dark Mode au chargement
onMounted(() => {
  if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    isDarkMode.value = true
    document.documentElement.classList.add('dark')
  } else {
    isDarkMode.value = false
    document.documentElement.classList.remove('dark')
  }
})

// Bascule du Dark Mode
const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  if (isDarkMode.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

// --- GESTION DU FORMULAIRE DE CONTACT ---
const formStatus = ref({ type: '', message: '' })
const isSubmitting = ref(false)

const handleFormSubmit = async (e) => {
  e.preventDefault()
  isSubmitting.value = true
  formStatus.value = { type: '', message: '' }

  const formData = new FormData(e.target)

  try {
    // ⚠️ Remplace 'VOTRE_ID_FORMSPREE' par ton vrai ID formspree.io
    const response = await fetch('https://formspree.io/f/VOTRE_ID_FORMSPREE', {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    })

    if (response.ok) {
      formStatus.value = { type: 'success', message: 'Votre message a été envoyé avec succès ! Je vous répondrai très vite.' }
      e.target.reset()
    } else {
      formStatus.value = { type: 'error', message: 'Une erreur est survenue lors de l\'envoi.' }
    }
  } catch (error) {
    formStatus.value = { type: 'error', message: 'Erreur de connexion. Veuillez réessayer.' }
  } finally {
    isSubmitting.value = false
  }
}

// --- DONNÉES DU CV ---
const portfolioData = {
  hero: {
    name: "GHRIB ZAKARIA",
    title: "Ingénieur FullStack MERN",
    tagline: "Je transforme des idées innovantes en solutions web performantes."
  },
  contact: {
    email: "zikoghb12@gmail.com",
    phone: "0679412403",
    linkedin: "https://www.linkedin.com/in/zakaria-ghrib-164169273",
    github: "https://github.com/zakariaghrib",
  },
  about: "Ingénieur en génie informatique spécialisé en développement Full-Stack MERN, je transforme des idées innovantes en solutions web performantes. Passionné par les défis techniques, je suis à la recherche d'un poste qui me permettra de mettre à profit mes compétences en gestion de projet, bases de données et dans l'écosystème JavaScript pour contribuer au succès de votre entreprise.",
  skills: [
    { category: "Frontend", techs: "React JS, React Native, HTML5, CSS3, Tailwind CSS", icon: "🎨" },
    { category: "Backend", techs: "Node.js, Express.js, Typescript", icon: "⚙️" },
    { category: "Bases de données", techs: "PostgreSQL, MySQL, MongoDB, SQL Server", icon: "🗄️" },
    { category: "Cloud, DevOps & Outils", techs: "AWS, Docker, GitHub, CI/CD, Swagger API, Postman", icon: "☁️" }
  ],
  experiences: [
    {
      id: 1,
      company: "Ark-x Talent Solutions",
      role: "Développeur Full-stack",
      period: "Août 2025 - Nov 2025",
      tasks: [
        "Développement et conception d'une plateforme SaaS complète, de l'analyse des besoins au MVP fonctionnel.",
        "Implémentation des fonctionnalités clés: gestion de projet (Kanban), facturation PDF et authentification.",
        "Mise en place de la conteneurisation (Docker) et d'une stratégie de tests pour assurer la robustesse du code."
      ],
      techs: ["React.js", "Node.js", "Express.js", "MongoDB", "Docker", "Jest", "Cypress", "Socket.IO"]
    },
    {
      id: 2,
      company: "SUPMTI",
      role: "Développeur Full-stack",
      period: "Jan 2024 - Mar 2024",
      tasks: [
        "Développement d'une application de Gestion Scolaire complète avec une interface utilisateur moderne et réactive (Material-UI).",
        "Implémentation d'un système d'authentification JWT avec gestion d'accès basée sur les rôles.",
        "Création de portails dédiés pour la gestion des notes, la consultation et l'export de bulletins en PDF."
      ],
      techs: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Material-UI", "Framer Motion"]
    },
    {
      id: 3,
      company: "ESCANDO",
      role: "Développeur Full-stack",
      period: "Mai 2023 - Juil 2023",
      tasks: [
        "Développement d'une plateforme de recrutement complète avec une interface utilisateur moderne et responsive.",
        "Implémentation d'un système d'authentification JWT avec gestion d'accès basée sur les rôles.",
        "Création de portails dédiés pour la gestion des offres (CRUD), la candidature avec upload de CV, et le suivi des postulants."
      ],
      techs: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Multer", "Docker"]
    }
  ],
  education: [
    { degree: "Cycle d'ingénieur en systèmes d'information", school: "SUPMTI", period: "2023 - en cours" },
    { degree: "Technicien Spécialisé en Développement Informatique", school: "ESIAM", period: "2021 - 2023" }
  ],
  certifications: [
    "Full Stack JS MERN (Ark-x X JobinTech)",
    "NodeJS & Express (Codecademy)",
    "React Module (Codecademy)",
    "Docker (Ark-x)",
    "MongoDB Module (Codecademy)",
    "API Testing with Postman (Ark-x)",
    "Advanced Git & GitHub (Ark-x)"
  ]
}
</script>

<template>
  <div class="min-h-screen bg-[#fcfdfd] dark:bg-slate-900 font-sans text-slate-800 dark:text-slate-200 selection:bg-blue-500 selection:text-white overflow-x-hidden transition-colors duration-300">
    
    <header class="fixed top-0 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md z-50 border-b border-gray-100 dark:border-slate-800 transition-colors duration-300">
      <div class="container mx-auto px-6 py-4 flex items-center justify-between">
        
        <div class="flex items-center gap-2 cursor-pointer" @click="window.scrollTo(0,0)">
          <div class="flex">
            <div class="w-4 h-8 bg-blue-500 rounded-l-md"></div>
            <div class="w-4 h-8 bg-blue-600 rounded-r-md mt-2 -ml-1"></div>
          </div>
          <span class="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">ZG<span class="text-blue-600">.</span></span>
        </div>

        <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-300">
          <a href="#about" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">À propos</a>
          <a href="#skills" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Expertise</a>
          <a href="#experience" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Expériences</a>
          <a href="#education" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Formation</a>
        </nav>

        <div class="hidden md:flex items-center gap-4">
          <button @click="toggleDarkMode" class="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors" aria-label="Toggle Dark Mode">
            <svg v-if="!isDarkMode" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </button>

          <a href="#contact-form" class="bg-[#3b82f6] hover:bg-blue-600 text-white text-sm font-medium px-6 py-2.5 rounded-md shadow-md shadow-blue-500/20 transition-all">
            Contactez-moi
          </a>
        </div>

        <div class="md:hidden flex items-center gap-4">
          <button @click="toggleDarkMode" class="p-2 text-gray-500 dark:text-gray-400">
            <svg v-if="!isDarkMode" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </button>

          <button @click="isMobileMenuOpen = !isMobileMenuOpen" class="p-2 text-gray-600 dark:text-gray-300">
            <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      </div>

      <div v-if="isMobileMenuOpen" class="md:hidden bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 absolute w-full shadow-lg transition-colors duration-300">
        <div class="flex flex-col px-6 py-4 gap-4 text-sm font-medium text-gray-600 dark:text-gray-300">
          <a href="#about" @click="isMobileMenuOpen = false" class="hover:text-blue-600 dark:hover:text-blue-400">À propos</a>
          <a href="#skills" @click="isMobileMenuOpen = false" class="hover:text-blue-600 dark:hover:text-blue-400">Expertise</a>
          <a href="#experience" @click="isMobileMenuOpen = false" class="hover:text-blue-600 dark:hover:text-blue-400">Expériences</a>
          <a href="#education" @click="isMobileMenuOpen = false" class="hover:text-blue-600 dark:hover:text-blue-400">Formation</a>
          <a href="#contact-form" @click="isMobileMenuOpen = false" class="text-blue-600 dark:text-blue-400 font-bold mt-2">Contactez-moi</a>
        </div>
      </div>
    </header>

    <main class="pt-24">
      
      <section id="about" class="container mx-auto px-6 py-12 md:py-20">
        <div class="grid lg:grid-cols-2 gap-12 items-center relative">
          <div class="absolute -left-10 top-0 opacity-30 dark:opacity-10 -z-10 hidden lg:block">
            <div class="grid grid-cols-6 gap-2">
              <div v-for="i in 36" :key="i" class="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
            </div>
          </div>

          <div class="max-w-xl z-10">
            <div class="flex flex-col lg:flex-row items-center lg:items-center gap-6">
              
              <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0f172a] dark:text-white leading-[1.15] tracking-tight text-center lg:text-left">
                Ingénieur <br />
                Full-Stack MERN <br />
                & Innovation
              </h1>
            </div>

            <p class="mt-8 text-lg text-gray-500 dark:text-gray-400 font-medium text-center lg:text-left">
              {{ portfolioData.hero.tagline }}
            </p>
            <div class="mt-6 text-gray-600 dark:text-gray-300 text-center lg:text-left">
              <p>{{ portfolioData.about }}</p>
            </div>

            <div class="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#experience" class="bg-[#3b82f6] hover:bg-blue-600 text-white text-center px-8 py-3 rounded-lg font-medium shadow-lg shadow-blue-500/30 transition-all">
                Voir mon parcours
              </a>
              
              <a href="/Ghrib--Zakaria.pdf" download="CV_Ghrib_Zakaria_Ingenieur_MERN.pdf" class="border-2 border-gray-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-800 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 text-center px-8 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                Télécharger CV
              </a>
            </div>
          </div>

          <div class="relative w-full max-w-md mx-auto lg:max-w-none h-[400px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center mt-10 lg:mt-0">
            <div class="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
            <div class="text-center z-10 p-8">
              <h3 class="text-white text-2xl font-bold">Stack Technique</h3>
              <p class="text-blue-200 mt-2">MERN | Vue 3 | Tailwind</p>
              <div class="mt-6 flex flex-wrap justify-center gap-2">
                 <span class="bg-white/10 text-white text-xs px-3 py-1 rounded-full border border-white/10">MongoDB</span>
                 <span class="bg-white/10 text-white text-xs px-3 py-1 rounded-full border border-white/10">Express</span>
                 <span class="bg-white/10 text-white text-xs px-3 py-1 rounded-full border border-white/10">React</span>
                 <span class="bg-white/10 text-white text-xs px-3 py-1 rounded-full border border-white/10">Node.js</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" class="bg-slate-50 dark:bg-slate-800/50 py-20 transition-colors duration-300">
        <div class="container mx-auto px-6">
          <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Domaines d'Expertise</h2>
            <p class="text-gray-500 dark:text-gray-400 mt-4">Les technologies avec lesquelles je travaille au quotidien.</p>
          </div>
          
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div v-for="skill in portfolioData.skills" :key="skill.category" class="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 hover:shadow-md transition-all duration-300">
              <div class="text-4xl mb-4">{{ skill.icon }}</div>
              <h3 class="text-xl font-bold text-slate-800 dark:text-white mb-3">{{ skill.category }}</h3>
              <p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{{ skill.techs }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" class="container mx-auto px-6 py-20">
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white text-center mb-16">Parcours Professionnel</h2>
        
        <div class="max-w-3xl mx-auto">
          <div v-for="exp in portfolioData.experiences" :key="exp.id" class="relative pl-8 md:pl-0 mb-12">
            
            <div class="hidden md:block absolute left-[50%] top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-slate-700 -translate-x-1/2"></div>
            
            <div class="md:flex items-center justify-between w-full">
              <div class="md:w-5/12 text-left md:text-right mb-2 md:mb-0">
                <span class="text-sm font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-800/30">{{ exp.period }}</span>
              </div>
              
              <div class="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-blue-500 border-4 border-white dark:border-slate-900 shadow -translate-x-[5px] md:-translate-x-1/2 mt-1.5 md:mt-0 z-10 transition-colors duration-300"></div>
              
              <div class="md:w-5/12 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 relative mt-4 md:mt-0 transition-colors duration-300">
                <h3 class="text-xl font-bold text-slate-800 dark:text-white">{{ exp.role }}</h3>
                <h4 class="text-md font-semibold text-gray-500 dark:text-gray-400 mb-4">{{ exp.company }}</h4>
                <ul class="text-sm text-gray-600 dark:text-gray-300 list-disc pl-4 space-y-2 mb-4">
                  <li v-for="(task, index) in exp.tasks" :key="index">{{ task }}</li>
                </ul>
                <div class="flex flex-wrap gap-2 mt-4">
                  <span v-for="tech in exp.techs" :key="tech" class="text-xs font-medium bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-600 px-2 py-1 rounded-md">
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="education" class="bg-slate-900 text-white py-20">
        <div class="container mx-auto px-6">
          <div class="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
            
            <div>
              <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
                <span>🎓</span> Formations Académiques
              </h2>
              <div class="space-y-8">
                <div v-for="edu in portfolioData.education" :key="edu.degree" class="border-l-2 border-blue-500 pl-4">
                  <h3 class="text-xl font-bold text-white">{{ edu.degree }}</h3>
                  <p class="text-blue-400 mt-1">{{ edu.school }}</p>
                  <p class="text-sm text-gray-400 mt-2">{{ edu.period }}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
                <span>📜</span> Certifications
              </h2>
              <ul class="space-y-4">
                <li v-for="cert in portfolioData.certifications" :key="cert" class="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                  <svg class="w-6 h-6 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <span class="text-gray-300">{{ cert }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="contact-form" class="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
        <div class="container mx-auto px-6 max-w-4xl">
          <div class="text-center mb-12">
            <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Envoyez-moi un message</h2>
            <p class="text-gray-500 dark:text-gray-400 mt-4">Remplissez ce formulaire et je vous répondrai dans les plus brefs délais.</p>
          </div>

          <div class="bg-slate-50 dark:bg-slate-800 p-8 md:p-10 rounded-3xl border border-gray-100 dark:border-slate-700 shadow-sm transition-colors duration-300">
            <form @submit="handleFormSubmit" class="space-y-6">
              <div class="grid md:grid-cols-2 gap-6">
                <div>
                  <label for="name" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nom complet</label>
                  <input type="text" id="name" name="name" required class="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors" placeholder="John Doe">
                </div>
                <div>
                  <label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Adresse Email</label>
                  <input type="email" id="email" name="email" required class="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors" placeholder="john@example.com">
                </div>
              </div>
              <div>
                <label for="subject" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Sujet</label>
                <input type="text" id="subject" name="subject" required class="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors" placeholder="Proposition de projet, opportunité...">
              </div>
              <div>
                <label for="message" class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Message</label>
                <textarea id="message" name="message" rows="5" required class="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition-colors" placeholder="Bonjour Zakaria, je vous contacte pour..."></textarea>
              </div>

              <div v-if="formStatus.message" :class="formStatus.type === 'success' ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800'" class="p-4 rounded-xl border text-sm font-medium text-center">
                {{ formStatus.message }}
              </div>

              <button type="submit" :disabled="isSubmitting" class="w-full bg-[#3b82f6] hover:bg-blue-600 disabled:bg-blue-400 text-white font-medium py-4 rounded-xl transition-all shadow-lg shadow-blue-500/30 flex justify-center items-center gap-2">
                <span v-if="isSubmitting" class="flex items-center gap-2">
                  <svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Envoi en cours...
                </span>
                <span v-else>Envoyer le message</span>
              </button>
            </form>
          </div>
        </div>
      </section>

    </main>

    <footer class="bg-[#0f172a] text-white pt-24 pb-10 relative overflow-hidden">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

      <div class="container mx-auto px-6">
        <div class="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-10 md:p-16 text-center backdrop-blur-sm relative z-10 shadow-2xl">
          <h2 class="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">Prêt à collaborer ?</h2>
          <p class="text-blue-200/80 mb-10 max-w-2xl mx-auto text-lg font-light">
            Que vous ayez une idée de projet, une opportunité professionnelle ou simplement l'envie de discuter de l'écosystème JavaScript, je suis à votre écoute !
          </p>
          
          <div class="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <a href="#contact-form" class="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-medium transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-3 group">
              <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              M'envoyer un message
            </a>
            <a :href="portfolioData.contact.linkedin" target="_blank" class="bg-white/10 hover:bg-white/20 text-white border border-white/10 px-8 py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-3 group">
              <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              Connectons-nous
            </a>
          </div>
        </div>

        <div class="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div class="flex flex-col items-center md:items-start">
            <span class="text-3xl font-bold tracking-tight text-white">ZG<span class="text-blue-500">.</span></span>
            <p class="text-gray-400 text-sm mt-2 font-medium">{{ portfolioData.hero.title }}</p>
          </div>

          <div class="flex gap-4">
            <a :href="portfolioData.contact.github" target="_blank" class="w-12 h-12 rounded-full bg-white/5 hover:bg-blue-600 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-all group">
              <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd" /></svg>
            </a>
            <a :href="'tel:' + portfolioData.contact.phone" class="w-12 h-12 rounded-full bg-white/5 hover:bg-blue-600 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white transition-all group">
              <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
            </a>
          </div>
        </div>

        <div class="mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {{ new Date().getFullYear() }} Zakaria Ghrib. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
    
  </div>
</template>

<style scoped>
html {
  scroll-behavior: smooth;
}
</style>