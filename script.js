// mobile menu
const burger = document.querySelector('.burger');
const links = document.querySelector('.links');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  links.classList.toggle('open');
  burger.setAttribute('aria-expanded', links.classList.contains('open'));
});

// skill bars: width comes from the data-level in the HTML
window.addEventListener('load', () => {
  document.querySelectorAll('.bar i').forEach(bar => {
    bar.style.width = bar.dataset.level + '%';
  });
});

// inquiry form: opens your email app with the answers filled in
const form = document.getElementById('inquiry');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = new FormData(form);
    const body =
      'Name: ' + d.get('name') + '\n' +
      'Email: ' + d.get('email') + '\n' +
      'Service: ' + d.get('service') + '\n' +
      'Budget: ' + d.get('budget') + '\n' +
      'Timeline: ' + d.get('timeline') + '\n\n' +
      d.get('details');
    window.location.href = 'mailto:dman87911@gmail.com?subject=' +
      encodeURIComponent('Project inquiry from ' + d.get('name')) +
      '&body=' + encodeURIComponent(body);
  });
}
