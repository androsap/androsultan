// SEMUA ISI WEBSITE ADA DI FILE INI.
// Gambar: taruh di folder public/, lalu tulis '/nama-file.jpg'.
// Proyek tanpa `image` memakai ilustrasi dari src/motifs.js (lihat `motif`).

export const content = {
  firstName: 'Andro',
  lastName: 'Sultan',
  fullName: 'Andro Sultan Adhi Putra',
  photo: '/andro.webp',
  avatar: '/andro-avatar.webp?v=2', // foto bulat di bagian ajakan kontak
  heroPhoto: '/andro-hero.webp', // latar foto harus putih supaya menyatu dengan hero
  // Teks berjalan di hero
  marquee: ['Design with Andro Sultan', 'Develop with Andro Sultan'],
  role: 'UI/UX and Software Engineer',
  intro:
    'I turn business needs into easy-to-use interfaces, then help build them.',
  location: 'Jakarta, Indonesia',

  email: 'andro.adhiputra@gmail.com',
  phone: '+62 821 2325 3056',
  socials: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/androsultanadhiputra' }],
  contactTitle: 'Have an idea? Let’s talk about it.',

  about:
    'I have been designing and developing software since 2020, from mapping complex business flows to delivering interfaces that are ready to use.',
  // Kalimat pendukung di beranda, di samping tombol About me
  aboutShort:
    'I work closely with product managers, analysts, developers, and QA teams, so what we design is what gets built.',
  aboutMore:
    'I am used to working with both technical and non-technical stakeholders, from product managers and solution analysts to front-end developers and QA teams. I am interested in using data analysis, forecasting, and technology to make processes more efficient.',

  // Lima proyek pertama tampil di beranda. `slug` menjadi alamat halamannya.
  projects: [
    {
      slug: 'asyst-website', title: 'Asyst Website', type: 'Company website',
      client: 'PT Aero Systems Indonesia', period: '2026 – Present', year: '2026–now',
      text: 'Designing and developing the Asyst company website.',
      image: '', url: 'http://asyst.co.id/', color: '#b9a2f2', motif: 'grid',
    },
    {
      slug: 'garudamiles', title: 'GarudaMiles', type: 'Loyalty management',
      client: 'PT Garuda Indonesia', period: 'January 2021 – Present', year: '2021–now',
      text: 'Developing loyalty management software and its email templates, with interfaces for managing and analyzing customer loyalty programs.',
      image: '', url: '', color: '#ff5b35', motif: 'arcs',
    },
    {
      slug: 'garuda-indonesia-web', title: 'Garuda Indonesia Website', type: 'Internet booking engine',
      client: 'PT Garuda Indonesia', period: 'December 2024 – Present', year: '2024–now',
      text: 'Developing several homepage modules and designing a responsive UI/UX for the Internet Booking Engine search module on the official Garuda Indonesia website.',
      image: '', url: 'https://www.garuda-indonesia.com', color: '#6fc7b2', motif: 'route',
    },
    {
      slug: 'e-procurement', title: 'E-Procurement', type: 'Procurement web app',
      client: 'PT Garuda Indonesia', period: 'May 2023 – Present', year: '2023–now',
      text: 'Designing a procurement website with a user-centered approach, so that it meets the needs of its users while staying aligned with business goals.',
      image: '', url: '', color: '#f5c84c', motif: 'steps',
    },
    {
      slug: 'ship-maintenance', title: 'Digital Ship Maintenance', type: 'Maintenance system',
      client: 'PT ASDP Indonesia Ferry', period: 'December 2024 – Present', year: '2024–now',
      text: 'Designing an efficient, responsive web application that digitizes and integrates ship maintenance management.',
      image: '', url: '', color: '#b9a2f2', motif: 'waves',
    },
    {
      slug: 'email-marketing', title: 'Email Marketing Delivery', type: 'Email campaign platform',
      client: 'PT Garuda Indonesia', period: 'April 2025 – Present', year: '2025–now',
      text: 'Designing a web-based platform for managing campaigns and sending promotional emails in bulk.',
      image: '', url: '', color: '#f5c84c', motif: 'mail',
    },
    {
      slug: 'linkmiles', title: 'LinkMiles', type: 'Loyalty management',
      client: 'PT Citilink Indonesia', period: 'May 2021 – February 2025', year: '2021–2025',
      text: 'Developed loyalty management software with interfaces for managing and analyzing customer loyalty programs.',
      image: '', url: '', color: '#6fc7b2', motif: 'arcs',
    },
    {
      slug: 'point-of-sale', title: 'Point of Sale', type: 'Point-of-sale web app',
      client: 'Apotek Roxy', period: 'September 2022 – January 2023', year: '2022–2023',
      text: 'Consulted with stakeholders and designed a web-based POS interface that works alongside the existing offline desktop application.',
      image: '', url: '', color: '#ff5b35', motif: 'grid',
    },
    {
      slug: 'banking-rpa', title: 'Robotic Process Automation', type: 'Banking process automation',
      client: 'PT ONE Indonesia', period: 'May 2020 – September 2020', year: '2020',
      text: 'Worked with stakeholders to identify and implement automation that improved the operational efficiency of banking processes.',
      image: '', url: '', color: '#b9a2f2', motif: 'steps',
    },
    {
      slug: 'iot-blood-pressure', title: 'IoT Blood Pressure Monitor', type: 'Biomedical and IoT',
      client: 'Telkom University', period: 'March 2019 – March 2020', year: '2019–2020',
      text: 'Developed an IoT-based blood pressure monitor using Arduino, an ESP8266, and an MPX5700AP sensor, along with an Android app for visualizing and analyzing the data.',
      image: '', url: '', color: '#ff5b35', motif: 'pulse',
    },
  ],

  history: [
    {
      heading: 'Work experience',
      items: [
        { title: 'UI/UX and Software Engineer', place: 'PT Aero Systems Indonesia, Tangerang', period: 'November 2020 – Present', text: 'Gathering requirements with stakeholders, analyzing business processes, and designing high-fidelity interfaces, then developing them and connecting them to existing services.' },
        { title: 'QA/QC and Data Strategy Intern', place: 'PT Telkom Indonesia', period: 'May 2018 – July 2019', text: 'Collected data, tested the quality of optical products, and prepared test reports with recommendations for improvement.' },
      ],
    },
    {
      heading: 'Education',
      items: [
        { title: 'Bachelor’s Degree in Telecommunications Engineering', place: 'Telkom University', period: 'August 2016 – January 2020', text: 'GPA: 3.61' },
      ],
    },
  ],

  skills: [
    { title: 'Design', text: 'UI/UX design, Figma, graphic design, business process design' },
    { title: 'Development', text: 'JavaScript, React, HTML, CSS, Python' },
    { title: 'Ways of working', text: 'Agile, Scrum, project management, leadership, collaboration' },
  ],
}
