/* =========================================================
   CONTENIDO DEL CV — edita solo este archivo.
   main.js lo pinta en la página.
   Lo marcado con [COMPLETAR] falta por rellenar.
   ========================================================= */
window.CV = {
  profile: {
    name: "Juan Sergio Lora Ruiz",
    focus: "Administrador de Sistemas",
    location: "Sevilla · presencial o híbrido",
    status: "Disponible",
    email: "contactojuansergio@gmail.com",
    linkedin: "https://www.linkedin.com/in/juansergiolora/",
    github: "https://github.com/juanslr",
    cv: "assets/docs/CV-Juan-Sergio-Lora.pdf"
  },

  about: [
    "Técnico Superior en ASIR y DAW, con experiencia en soporte técnico, gestión de incidencias y atención a usuarios en proyectos para Bankinter y la DGT.",
    "En mis prácticas en Syrsa Automoción gestioné cuentas de usuario y permisos, instalé y configuré equipos y servicios, y resolví incidencias. Tengo conocimientos en administración de sistemas Windows y Linux, redes y virtualización, y una base de desarrollo en Java y Python.",
    "Busco un puesto como administrador de sistemas, técnico de soporte IT o técnico de sistemas y redes."
  ],

  // from / to: años para la gráfica de la portada (to = fin aproximado)
  // type: "practicas" marca las prácticas con otro estilo en la gráfica.
  // skills: competencias de cada etapa. El nivel (puntos) sube cada vez que
  // una competencia se repite en una etapa posterior; la primera vez sale "New".
  experience: [
    {
      type: "practicas", date: "2026", from: 2026, to: 2026.5, role: "Soporte Técnico IT", company: "Syrsa Automoción", detail: "Prácticas FCT",
      skills: ["Soporte a usuarios", "Gestión de incidencias", "Gestión de permisos", "Windows", "Instalación de equipos", "Configuración de servicios"],
      tasks: [
        "Gestión de cuentas de usuario y permisos.",
        "Instalación y configuración de equipos.",
        "Configuración de servicios.",
        "Resolución de incidencias y atención a usuarios."
      ]
    },
    {
      date: "2022 — 2023", from: 2022, to: 2024, role: "Técnico de Soporte", company: "Accenture", detail: "Cliente DGT",
      skills: ["Soporte a usuarios", "Gestión de incidencias", "Gestión de permisos", "Desarrollo web"],
      tasks: [
        "Resolución de incidencias en la aplicación GEISER para otorgar, modificar o eliminar permisos a los usuarios.",
        "Mantenimiento de la web para modificar o añadir nuevas funcionalidades."
      ]
    },
    {
      date: "2021 — 2022", from: 2021, to: 2023, role: "Técnico de Soporte Web", company: "NTT DATA", detail: "Cliente Bankinter",
      skills: ["Soporte a usuarios", "Gestión de incidencias", "Java", "Spring", "Desarrollo web"],
      tasks: [
        "Atención a usuarios, resolución de incidencias y corrección de fallos web.",
        "Mejora y actualización de la plataforma (Java / Spring)."
      ]
    },
    {
      type: "practicas", date: "2020", from: 2020.67, to: 2020.96, role: "Técnico de Soporte de Aplicaciones", company: "WiZink", detail: "Prácticas",
      skills: ["Gestión de incidencias", "Mantenimiento de aplicaciones", "Tareas programadas"],
      tasks: [
        "Mantenimiento de la aplicación y gestión de incidencias.",
        "Corrección de errores reportados por los usuarios.",
        "Tareas de mantenimiento programadas."
      ]
    }
  ],

  education: [
    { date: "2024 — 2026", from: 2024, to: 2026.5, title: "Técnico Superior en ASIR", org: "CESUR Sevilla · FP Dual",
      skills: ["Windows", "Linux", "Active Directory", "Redes y VLAN", "Instalación de equipos", "Configuración de servicios", "VMware · Proxmox", "Docker", "Bash · Python"] },
    { date: "abr. — sept. 2022", from: 2022.25, to: 2022.7, short: "Java Web · EOI", title: "Programación Java Web (588 h)", org: "Escuela de Organización Industrial (EOI) · Certificado de Programador Java",
      skills: ["Java", "Spring", "Desarrollo web", "MySQL / MariaDB"] },
    { date: "sept. 2019 — dic. 2020", from: 2019.67, to: 2020.96, title: "Técnico Superior en DAW", org: "ADA Instituto Tecnológico Superior",
      skills: ["Java", "Desarrollo web", "MySQL / MariaDB", "Git"] }
  ],

  // at: posición en la gráfica (año + fracción del mes)
  certs: [
    { at: 2025.42, title: "Ciberseguridad en el Teletrabajo", org: "Google", date: "jun. 2025", skills: ["Fundamentos de ciberseguridad"] },
    { at: 2025.0, title: "Hacking Ético: Malware y Troyanos", org: "Udemy", date: "ene. 2025", skills: ["Fundamentos de ciberseguridad", "Windows", "VirtualBox"] },
    { at: 2024.83, title: "Hardware Basics", org: "Cisco", date: "nov. 2024", skills: ["Hardware"] },
    { at: 2024.83, title: "Ethical Hacker", org: "Cisco", date: "nov. 2024", skills: ["Fundamentos de ciberseguridad"] },
    { at: 2024.67, title: "Introduction to Cybersecurity", org: "Cisco", date: "sept. 2024", skills: ["Fundamentos de ciberseguridad"] }
  ],

  languages: [
    { title: "Español", level: "Nativo" },
    { title: "Inglés", level: "B1 · Cambridge Certificate" }
  ],

  skills: [
    { group: "Sistemas", items: ["Windows", "Linux", "Active Directory", "LDAP", "Copias de seguridad"] },
    { group: "Redes", items: ["TCP/IP", "DHCP", "DNS", "VLAN", "Cisco Packet Tracer"] },
    { group: "Virtualización", items: ["VMware", "Proxmox", "Docker"] },
    { group: "Soporte", items: ["Soporte a usuarios", "Gestión de incidencias", "Gestión de permisos"] },
    { group: "Scripting y desarrollo", items: ["Bash", "Python", "Java", "Git"] },
    { group: "Bases de datos", items: ["MySQL", "MariaDB"] }
  ]
};
