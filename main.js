const tabs = document.querySelectorAll(".menu-tabs div");
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
      });
    });

    const navIcons = document.querySelectorAll(".nav-icon");
    const pages = document.querySelectorAll(".page");

    navIcons.forEach(icon => {
      icon.addEventListener("click", () => {
        const target = icon.getAttribute("data-page");

        navIcons.forEach(n => n.classList.remove("active"));
        icon.classList.add("active");

        pages.forEach(p => p.classList.remove("active"));
        const page = document.getElementById("page-" + target);
        if (page) {
          page.classList.add("active");
        } else {
            
          document.getElementById("page-home").classList.add("active");
        }
      });
    });