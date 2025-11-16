const kontenDiv = document.getElementById('konten');

  document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault();
      const kataBaru = this.getAttribute('data-tambah');
      kontenDiv.textContent = " " + kataBaru;  // Menambahkan kata ke konten div
    });
  });
