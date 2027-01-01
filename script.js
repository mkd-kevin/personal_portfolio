
const portfolio = {
  about: 'I am a Software Engineering and IT student at Adventist University of Central Africa (AUCA), interested in software development, data analytics, databases and intelligent systems. Through academic and practical projects, I have gained experience working with Java, Python, SQL, web technologies and data analysis tools. I enjoy solving real-world problems, learning new technologies and building practical solutions that turn ideas and data into useful results.',

  skills: {
    Programming: [
      'Java',
      'Python',
      'C',
      'JavaScript',
      'SQL',
      'PL/SQL'
    ],

    'Data Analytics': [
      'Data Cleaning',
      'Data Exploration',
      'Data Analysis',
      'Data Visualization',
      'Forecasting',
      'Statistical Analysis'
    ],

    'Software Development': [
      'Object-Oriented Programming',
      'Data Structures & Algorithms',
      'React',
      'REST API Integration',
      'MVC Architecture',
      'Web Development',
      'Database Development'
    ],

  Tools: [
  'Git',
  'GitHub',
  'Oracle Database',
  'Tableau Public',
  'Jupyter Notebook',
  'Ollama',
  'HTML',
  'CSS',
  'Maven'
]
  },

  projects: [
    {
      title: 'CommodityIQ',
      type: 'Global Commodity Price Prediction & Early Warning System',
      category: 'Data',

      description: 'An integrated data analytics and forecasting project that analyzes global agricultural commodity prices, investigates historical market trends, generates price forecasts and identifies potential market risks.',

      technologies: [
        'Python',
        'Pandas',
        'Oracle Database',
        'SQL',
        'PL/SQL',
        'Tableau',
        'Ollama',
        'Llama 3.2'
      ],

      features: [
        'Historical commodity price analysis',
        'Data cleaning and quality validation',
        'Predictive price forecasting',
        'Market early-warning generation',
        'Interactive data visualizations',
        'AI-assisted agricultural insights'
      ],

      accent: 'cobalt',
      symbol: '📊'
    },

    {
      title: 'EcoTrack',
      type: 'Waste Management & Collection System',
      category: 'Development',

      description: 'A waste management application designed to connect residents, waste collectors and collection services through a web-based platform. The system supports waste collection requests, resident management and waste record tracking.',

      technologies: [
        'React',
        'Java',
        'Spring Boot',
        'REST API',
        'Axios',
        'JavaScript'
      ],

      features: [
        'Resident management',
        'Waste collection requests',
        'Waste type management',
        'Collector management',
        'Waste record tracking',
        'Dashboard summary integration'
      ],

      accent: 'mint',
      symbol: '♻'
    }
  ],

  education: [
    {
      period: 'Current',
      institution: 'Adventist University of Central Africa (AUCA)',
      qualification: 'Software Engineering / Information Technology',
      detail: 'Expected graduation: November 2027'
    },

    {
      period: 'Previous',
      institution: '[Your High School Name]',
      qualification: 'MPC — Mathematics, Physics and Computer Science',
      detail: '[Add dates]'
    }
  ],

  experience: [
    {
      period: '[Add dates]',
      institution: 'ETS MKS Rwanda Ltd',
      role: 'Technical Credit Manager & Assistant Financial Manager',
      detail: '[Add your exact responsibilities, outcomes and technologies used.]'
    },

    {
      period: '[Add dates]',
      institution: '[Company or project name]',
      role: 'Web Development Experience',
      detail: '[Add the project, responsibilities, tools and measurable outcome.]'
    }
  ],

  services: [
    [
      'Data Analytics',
      'Exploring, cleaning and analyzing datasets to identify useful patterns and support informed decisions.'
    ],

    [
      'Python Programming',
      'Using Python for data processing, automation, analysis and forecasting applications.'
    ],

    [
      'Database Development',
      'Working with relational databases, SQL queries, PL/SQL procedures and database operations.'
    ],

    [
      'Data Visualization',
      'Presenting analytical findings through charts, dashboards and visual reports.'
    ],

    [
      'Software Development',
      'Building structured applications using Java, React and modern development practices.'
    ],

    [
      'Web Development',
      'Creating responsive websites and integrating frontend applications with REST APIs.'
    ]
  ]
};


const $ = (selector) => document.querySelector(selector);


const escapeHtml = (value) =>
  String(value).replace(/[&<>'"]/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  }[c]));


function renderSkills() {
  const icons = ['&lt;/&gt;', '▦', '▣', '✦'];

  $('#skillsGrid').innerHTML =
    Object.entries(portfolio.skills).map(([group, skills], i) =>
      `<div class="skill-group">
        <div class="skill-icon">${icons[i]}</div>
        <h3>${escapeHtml(group)}</h3>
        <div class="skill-tags">
          ${skills.map((s) =>
            s === 'Tableau Public'
              ? `<span class="learning-skill">
                   Tableau Public
                   <small>Currently learning</small>
                 </span>`
              : `<span>${escapeHtml(s)}</span>`
          ).join('')}
        </div>
      </div>`
    ).join('');
}


function renderProjects(filter = 'All') {
  const projects = portfolio.projects.filter(
    (p) => filter === 'All' || p.category === filter
  );

  $('#projectGrid').innerHTML = projects.map((p, i) =>
    `<article class="project-card ${p.accent}">
      <div class="project-visual">
        <span>0${i + 1}</span>
        <div class="project-symbol">${p.symbol}</div>
        <div class="visual-lines"></div>
      </div>

      <div class="project-body">
        <p class="card-kicker">${escapeHtml(p.type)}</p>

        <h3>${escapeHtml(p.title)}</h3>

        <p>${escapeHtml(p.description)}</p>

        <div class="project-features">
          ${p.features.map((f) =>
            `<span>✓ ${escapeHtml(f)}</span>`
          ).join('')}
        </div>

        <div class="tech-row">
          ${p.technologies.map((t) =>
            `<span>${escapeHtml(t)}</span>`
          ).join('')}
        </div>
      </div>
    </article>`
  ).join('');
}


function renderTimeline(target, items, roleKey) {
  $(target).innerHTML = items.map((item) =>
    `<div class="timeline-item">
      <span class="timeline-period">
        ${escapeHtml(item.period)}
      </span>

      <div>
        <h4>${escapeHtml(item.institution)}</h4>
        <p>${escapeHtml(item[roleKey])}</p>
        <small>${escapeHtml(item.detail)}</small>
      </div>
    </div>`
  ).join('');
}


function renderServices() {
  $('#serviceList').innerHTML =
    portfolio.services.map(([title, desc], i) =>
      `<div class="service-item">
        <span>0${i + 1}</span>

        <div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(desc)}</p>
        </div>

        <span>↗</span>
      </div>`
    ).join('');
}


function setupInteractions() {
  const app = $('#app');

  $('#themeToggle').addEventListener('click', () => {
    const dark = app.classList.toggle('dark');

    $('#themeToggle').textContent = dark ? '☀' : '◐';

    $('#themeToggle').setAttribute(
      'aria-label',
      dark ? 'Use light mode' : 'Use dark mode'
    );
  });


  $('#menuToggle').addEventListener('click', () => {
    const open = $('#navLinks').classList.toggle('open');

    $('#menuToggle').textContent = open ? '×' : '☰';

    $('#menuToggle').setAttribute(
      'aria-expanded',
      String(open)
    );
  });


  document.querySelectorAll('#navLinks a').forEach((link) =>
    link.addEventListener('click', () => {
      $('#navLinks').classList.remove('open');

      $('#menuToggle').textContent = '☰';

      $('#menuToggle').setAttribute(
        'aria-expanded',
        'false'
      );
    })
  );


  document.querySelectorAll('[data-filter]').forEach((btn) =>
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach((b) =>
        b.classList.remove('active')
      );

      btn.classList.add('active');

      renderProjects(btn.dataset.filter);
    })
  );


  $('#contactForm').addEventListener('submit', (e) => {
    e.preventDefault();

    $('#formStatus').textContent =
      'Thank you for your message. The contact form still needs an email service connection.';
  });
}


// Display portfolio content

$('#aboutText').textContent = portfolio.about;

renderSkills();

renderProjects();

renderTimeline(
  '#educationTimeline',
  portfolio.education,
  'qualification'
);

renderTimeline(
  '#experienceTimeline',
  portfolio.experience,
  'role'
);

renderServices();

setupInteractions();
