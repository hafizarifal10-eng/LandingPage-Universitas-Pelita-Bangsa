document.addEventListener('DOMContentLoaded', function(){
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', ()=>{
    siteNav.classList.toggle('show');
  });

  // Dropdowns for touch devices: toggle on click
  document.querySelectorAll('.has-dropdown > .drop-toggle').forEach(btn=>{
    btn.addEventListener('click', function(e){
      e.preventDefault();
      const parent = btn.parentElement;
      parent.classList.toggle('show');
    });
  });
});
