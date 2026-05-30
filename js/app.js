const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.panel;

    tabs.forEach((button) => button.classList.toggle('active', button === tab));
    panels.forEach((panel) => {
      panel.classList.toggle('active', panel.id === target);
    });
  });
});

// Keep the default overview panel visible on load
window.addEventListener('DOMContentLoaded', () => {
  const overview = document.querySelector('#overview');
  if (overview) {
    overview.classList.add('active');
  }
});
