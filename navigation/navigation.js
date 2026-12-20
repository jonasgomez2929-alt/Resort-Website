const navigationFile = new URL("navigation.html", document.currentScript.src)
  .href;

fetch(navigationFile)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not load navigation.html");
    }

    return response.text();
  })
  .then((data) => {
    document.getElementById("navigation").innerHTML = data;

    // -----------------------------
    // DESKTOP DROPDOWNS
    // -----------------------------

    function setupDropdown(triggerId, menuId) {
      const trigger = document.getElementById(triggerId);
      const menu = document.getElementById(menuId);

      if (!trigger || !menu) return;

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();

        const isOpen = menu.classList.contains("open");

        document
          .querySelectorAll(".dropdown.open")
          .forEach((dropdown) => dropdown.classList.remove("open"));

        document
          .querySelectorAll('.nav-link[aria-expanded="true"]')
          .forEach((button) => {
            button.setAttribute("aria-expanded", "false");
          });

        if (!isOpen) {
          menu.classList.add("open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    }

    setupDropdown("accommodationTrigger", "accommodationMenu");
    setupDropdown("amenitiesTrigger", "amenitiesMenu");

    // -----------------------------
    // CLOSE DROPDOWNS
    // -----------------------------

    document.addEventListener("click", () => {
      document
        .querySelectorAll(".dropdown.open")
        .forEach((dropdown) => dropdown.classList.remove("open"));

      document
        .querySelectorAll('.nav-link[aria-expanded="true"]')
        .forEach((button) => {
          button.setAttribute("aria-expanded", "false");
        });
    });

    // -----------------------------
    // MOBILE MENU
    // -----------------------------

    const menuToggle = document.getElementById("menuToggle");
    const closeDrawer = document.getElementById("closeDrawer");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const drawerOverlay = document.getElementById("drawerOverlay");

    if (!menuToggle || !closeDrawer || !mobileDrawer || !drawerOverlay) {
      return;
    }

    function openMenu() {
      mobileDrawer.classList.add("open");
      drawerOverlay.classList.add("open");
      menuToggle.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
      mobileDrawer.classList.remove("open");
      drawerOverlay.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      openMenu();
    });

    closeDrawer.addEventListener("click", closeMenu);
    drawerOverlay.addEventListener("click", closeMenu);
  })
  .catch((error) => {
    console.error("Navigation failed to load:", error);
  });
