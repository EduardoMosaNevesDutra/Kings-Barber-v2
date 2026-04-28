// Formulário
const form = document.getElementById('form')
const sucesso = document.getElementById('sucesso')

form.addEventListener('submit', function(e) {
  e.preventDefault()
  sucesso.style.display = 'block'
  form.reset()
  setTimeout(() => {
    sucesso.style.display = 'none'
  }, 4000)
})

// Navbar scroll
const navbar = document.querySelector('.navbar')

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(13,13,13,0.98)'
  } else {
    navbar.style.background = 'rgba(13,13,13,0.95)'
  }
})

// Animação ao scrollar
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1'
      entry.target.style.transform = 'translateY(0)'
    }
  })
}, { threshold: 0.1 })

document.querySelectorAll('.card').forEach(card => {
  card.style.opacity = '0'
  card.style.transform = 'translateY(20px)'
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.2s'
  observer.observe(card)
})