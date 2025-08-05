// heart icon functionality

function heartIcon() {
  let heartIcons = document.querySelectorAll(".heart--icon");

  if (heartIcons) {
    heartIcons.forEach((item) => {
      item.addEventListener("click", () => {
        item.classList.toggle("active");
      });
    });
  }
}

heartIcon();

// product details image showing functionality

function prodDetailsImage() {
  let detailsImageWrapper = document.querySelector(
    ".product--details--hero--content .details--img--area "
  );

  if (detailsImageWrapper) {
    let imgHolder = detailsImageWrapper.querySelector(".details--img--holder");

    let images = imgHolder.querySelectorAll(".single--details--img");

    let heroImage = detailsImageWrapper.querySelector(".hero--image--wrapper");

    images.forEach((item) => {
      item.addEventListener("click", () => {
        let src = item.querySelector("img").getAttribute("src");

        // setting the image soruce here
        heroImage.querySelector("img").setAttribute("src", src);
      });
    });
  }
}

prodDetailsImage();

function hamburgerIcon() {
  let icon = document.querySelector(".hamburger--icon");
  let header = document.querySelector(".products--header");

  if (icon) {
    // opening the navbar
    icon.addEventListener("click", () => {
      icon.classList.toggle("active");
      header.classList.toggle("open");
    });

    // closing the navbar on outside click
    document.addEventListener("click", (event) => {
      if (!header.contains(event.target) && !icon.contains(event.target)) {
        icon.classList.remove("active");
        header.classList.remove("open");
      }
    });
  }
}

hamburgerIcon();

function sidebarFilter() {
  let sidebar = document.querySelector(".products--sidebar--area--wrapper");
  let openBtn = document.querySelector(".filter--btn");
  let closeBtn = document.querySelector(".close--filter");

  if (sidebar) {
    openBtn.addEventListener("click", () => {
      sidebar.classList.add("open--wrapper");
      document.body.style.overflowY = "hidden";
    });
    closeBtn.addEventListener("click", () => {
      sidebar.classList.remove("open--wrapper");
      document.body.style.overflowY = "auto";
    });

    // closing the sidebar on outside click
    document.addEventListener("click", (event) => {
      if (!sidebar.contains(event.target) && !openBtn.contains(event.target)) {
        sidebar.classList.remove("open--wrapper");
        document.body.style.overflowY = "auto";
      }
    });
  }
}

sidebarFilter();
