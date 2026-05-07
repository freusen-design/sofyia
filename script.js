const bouton = document.querySelector('#btn-generer')
const cartes = document.querySelectorAll('.carte')

function couleurAleatoire() {
  const lettres = '0123456789ABCDEF'
  let couleur = '#'
  for (let i = 0; i < 6; i++) {
    couleur += lettres[Math.floor(Math.random() * 16)]
  }
  return couleur
}

function genererPalette() {
  cartes.forEach(function(carte) {
    const couleur = couleurAleatoire()
    carte.style.backgroundColor = couleur
    carte.innerHTML = '<span>' + couleur + '</span>'
    carte.dataset.couleur = couleur
  })
}

cartes.forEach(function(carte) {
  carte.addEventListener('click', function() {
    const couleur = carte.dataset.couleur
    navigator.clipboard.writeText(couleur)
    afficherMessage('Copié : ' + couleur)
  })
})

function afficherMessage(texte) {
  const ancien = document.querySelector('.copie-msg')
  if (ancien) ancien.remove()
  const msg = document.createElement('div')
  msg.className = 'copie-msg'
  msg.textContent = texte
  document.body.appendChild(msg)
  setTimeout(function() {
    msg.remove()
  }, 1500)
}

bouton.addEventListener('click', genererPalette)
genererPalette()