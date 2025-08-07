// 📆 Génère la date du jour
const date = new Date();
document.getElementById('date').textContent = date.toLocaleDateString('fr-FR', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});

// 🔮 Horoscope du jour – extrait depuis mydailyhoroscope.org via iframe proxy (simplifié)
fetch('https://api.allorigins.win/raw?url=https://mydailyhoroscope.org/horoscope.php?sign=libra')
  .then(response => response.text())
  .then(html => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const p = doc.querySelector('div.main-horoscope p');
    if (p) {
      document.getElementById('horoscope').innerText = p.innerText.trim();
    } else {
      document.getElementById('horoscope').innerText = "Impossible de charger l'horoscope.";
    }
  })
  .catch(() => {
    document.getElementById('horoscope').innerText = "Erreur de chargement.";
  });

// ✨ Citation aléatoire
const quotes = [
  "« Ce que vous cherchez vous cherche. » – Rumi",
  "« L'équilibre est dans l'harmonie entre le cœur et l'esprit. »",
  "« L’univers conspire toujours en faveur de votre alignement. »",
  "« En tant que Balance, ta mission est d'apaiser, mais pas de t'oublier. »",
  "« Chaque jour est un miroir de ton propre rayonnement. »"
];
const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
document.getElementById('quote').textContent = `✨ ${randomQuote}`;
