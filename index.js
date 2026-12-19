document.addEventListener('DOMContentLoaded', () => {

  // =====================================================
  // DESKTOP ACCOMMODATION DROPDOWN
  // =====================================================

  function setupDropdown(triggerId, menuId) {
    const trigger = document.getElementById(triggerId);
    const menu = document.getElementById(menuId);

    // Stop if the elements don't exist
    if (!trigger || !menu) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();

      const isOpen = menu.classList.contains('open');

      // Close any other dropdowns
      document.querySelectorAll('.dropdown.open').forEach(dropdown => {
        dropdown.classList.remove('open');
      });

      document
        .querySelectorAll('.nav-link[aria-expanded="true"]')
        .forEach(button => {
          button.setAttribute('aria-expanded', 'false');
        });

      // Open Accommodation dropdown
      if (!isOpen) {
        menu.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  }


  // Keep the Accommodation dropdown on desktop
  setupDropdown('accommodationTrigger', 'accommodationMenu');


  // Close desktop dropdown when clicking somewhere else
  document.addEventListener('click', () => {

    document.querySelectorAll('.dropdown.open').forEach(dropdown => {
      dropdown.classList.remove('open');
    });

    document
      .querySelectorAll('.nav-link[aria-expanded="true"]')
      .forEach(button => {
        button.setAttribute('aria-expanded', 'false');
      });

  });


  // =====================================================
  // MOBILE SIDE DRAWER
  // =====================================================

  const menuToggle = document.getElementById('menuToggle');
  const closeDrawer = document.getElementById('closeDrawer');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');


  // Make sure the mobile menu elements exist
  if (menuToggle && mobileDrawer && drawerOverlay) {

    // Open the side drawer
    function openMenu() {
      mobileDrawer.classList.add('open');
      drawerOverlay.classList.add('open');

      menuToggle.setAttribute('aria-expanded', 'true');
    }


    // Close the side drawer
    function closeMenu() {
      mobileDrawer.classList.remove('open');
      drawerOverlay.classList.remove('open');

      menuToggle.setAttribute('aria-expanded', 'false');
    }


    // Hamburger button
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();

      if (mobileDrawer.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });


    // X button inside the drawer
    if (closeDrawer) {
      closeDrawer.addEventListener('click', closeMenu);
    }


    // Click the dark overlay to close
    drawerOverlay.addEventListener('click', closeMenu);
  }


  // =====================================================
  // CAROUSEL
  // =====================================================

  const track = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');


  if (track && prevBtn && nextBtn) {

    function scrollAmount() {

      const item = track.querySelector('.placeholder');

      if (!item) return 0;

      return item.offsetWidth + 22;
    }


    prevBtn.addEventListener('click', () => {

      track.scrollBy({
        left: -scrollAmount(),
        behavior: 'smooth'
      });

    });


    nextBtn.addEventListener('click', () => {

      track.scrollBy({
        left: scrollAmount(),
        behavior: 'smooth'
      });

    });

  }

});