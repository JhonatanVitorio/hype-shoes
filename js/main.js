// Tela Loading
window.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
        document.getElementById('loading').style.opacity = '0';
        setTimeout(function () {
            document.getElementById('loading').style.display = 'none';
        }, 760);
    }, 2000);
});

// Filtro Galeria
document.querySelectorAll('.filters button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        let filter = btn.dataset.filter;
        document.querySelectorAll('.shoe-card').forEach(card => {
            card.style.display = (filter == 'all' || card.dataset.brand == filter) ? 'flex' : 'none';
        });
    });
});

// Lightbox
const lightbox = document.getElementById('lightbox');
document.querySelectorAll('.shoelightbox').forEach(img => {
    img.addEventListener('click', () => {
        lightbox.querySelector('img').src = img.src;
        lightbox.classList.add('show');
    });
});
lightbox.querySelector('.close-lightbox').onclick = () => {
    lightbox.classList.remove('show');
    lightbox.querySelector('img').src = '';
};
lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.classList.remove('show');
});

// Carrossel MARCAS (rolagem smooth no mobile)
const brands = document.querySelector('.brands-carousel');
let isDown = false, startX, scrollLeft;
brands.addEventListener('mousedown', (e) => {
    isDown = true; brands.classList.add('active'); startX = e.pageX - brands.offsetLeft; scrollLeft = brands.scrollLeft;
});
brands.addEventListener('mouseleave', () => { isDown = false; brands.classList.remove('active'); });
brands.addEventListener('mouseup', () => { isDown = false; brands.classList.remove('active'); });
brands.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - brands.offsetLeft;
    brands.scrollLeft = scrollLeft - (x - startX);
});

// Formulário (UX fake)
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('form-success').style.display = 'block';
    setTimeout(() => { document.getElementById('form-success').style.display = 'none' }, 3400);
    document.getElementById('contactForm').reset();
});

document.querySelector('.menu-btn').onclick = () => {
    document.querySelector('.nav-mobile ul').classList.toggle('show');
};


function setupMobileMenuToggle() {
  const toggleBtn = document.getElementById("mobile-toggle");
  if (toggleBtn) {
    const menus = document.querySelectorAll(".nav-menu");
    toggleBtn.addEventListener("click", () => {
      menus.forEach(menu => menu.classList.toggle("active"));
    });
  }
}

function initPageScripts() {
  setupMobileMenuToggle();
}

document.addEventListener("DOMContentLoaded", initPageScripts);