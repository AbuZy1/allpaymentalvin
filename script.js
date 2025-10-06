function copyToClipboard(id) {
    const text = document.getElementById(id).innerText;
    navigator.clipboard.writeText(text).then(() => {
      alert(id.toUpperCase() + ' berhasil disalin: ' + text);
    });
  }

  function openModal() {
    const modal = document.getElementById("qrisModal");
    const img = document.getElementById("qrisFullImage");
    modal.style.display = "block";
    modal.style.opacity = 0;
    img.style.transform = "scale(0.7)";
    setTimeout(() => {
      modal.style.transition = "opacity 0.5s";
      modal.style.opacity = 1;
      img.style.transition = "transform 0.5s";
      img.style.transform = "scale(1)";
    }, 10);
  }

  function closeModal() {
    const modal = document.getElementById("qrisModal");
    const img = document.getElementById("qrisFullImage");
    modal.style.opacity = 1;
    img.style.transform = "scale(1)";
    setTimeout(() => {
      modal.style.transition = "opacity 0.5s";
      modal.style.opacity = 0;
      img.style.transition = "transform 0.5s";
      img.style.transform = "scale(0.7)";
      setTimeout(() => {
        modal.style.display = "none";
      }, 500);
    }, 10);
  }

  // Tutup modal jika klik di luar gambar
  window.onclick = function(event) {
    const modal = document.getElementById("qrisModal");
    if (event.target === modal) {
      closeModal();
    }
  }

  // Splash logic + animasi
  window.onload = function() {
    document.body.classList.add("noscroll");
    const splash = document.querySelector(".welcome-screen");
    const container = document.querySelector(".container");
    const cards = document.querySelectorAll(".payment-method");

    // delay sebelum hilang
    setTimeout(() => {
      splash.style.transition = "opacity 1s, transform 1s";
      splash.style.opacity = 0;
      splash.style.transform = "scale(1.1)";
      setTimeout(() => {
        splash.style.display = "none";
        container.style.display = "block";
        container.style.opacity = 0;
        container.style.transform = "translateY(30px)";
        container.style.transition = "opacity 1s, transform 1s";

        // animasi container
        setTimeout(() => {
          container.style.opacity = 1;
          container.style.transform = "translateY(0)";
        }, 50);

        // animasi kartu payment masuk satu per satu
        cards.forEach((card, i) => {
          card.style.opacity = 0;
          card.style.transform = "translateY(40px)";
          card.style.transition = "opacity 0.6s, transform 0.6s";
          setTimeout(() => {
            card.style.opacity = 1;
            card.style.transform = "translateY(0)";
          }, i * 200 + 300);
        });

        document.body.classList.remove("noscroll");
      }, 1000);
    }, 2800); // sesuai waktu splash
  }