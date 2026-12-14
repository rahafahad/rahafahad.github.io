const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
}));

document.querySelector('[data-modal="healthcare"]').addEventListener('click', () => document.querySelector('#healthcare-modal').showModal());
document.querySelector('.modal-close').addEventListener('click', () => document.querySelector('#healthcare-modal').close());
document.querySelector('#healthcare-modal').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

const skillContent = {
  languages: { title: 'Programming languages', description: 'Languages and querying skills used to work with data and build project workflows.', chips: ['Python', 'SQL', 'R (learning)'] },
  analysis: { title: 'Data analysis', description: 'Working with datasets to understand structure, quality, trends and useful patterns.', chips: ['Pandas', 'NumPy', 'Exploratory Data Analysis', 'Data Cleaning', 'Statistics', 'Matplotlib', 'Seaborn'] },
  ml: { title: 'Machine learning', description: 'Building and evaluating supervised learning models as part of academic project work.', chips: ['Scikit-learn', 'Classification', 'Logistic Regression', 'Decision Trees', 'Random Forest', 'XGBoost', 'Model Evaluation'] },
  tools: { title: 'Tools & development', description: 'Tools used to develop, test and present data science applications and project workflows.', chips: ['Jupyter Notebook', 'Google Colab', 'VS Code', 'Flask', 'SQLite', 'GitHub', 'HTML', 'CSS', 'JavaScript'] }
};
document.querySelectorAll('.skill-tab').forEach((tab, index) => tab.addEventListener('click', () => {
  document.querySelectorAll('.skill-tab').forEach(item => { item.classList.remove('active'); item.setAttribute('aria-selected', 'false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected', 'true');
  const content = skillContent[tab.dataset.skill];
  document.querySelector('#skill-index').textContent = `0${index + 1} — 04`;
  document.querySelector('#skill-title').textContent = content.title;
  document.querySelector('#skill-description').textContent = content.description;
  document.querySelector('#skill-chips').innerHTML = content.chips.map(chip => `<span>${chip}</span>`).join('');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
