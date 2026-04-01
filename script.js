const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const openChatBtn = document.getElementById('open-chat');
const bookingForm = document.getElementById('booking-form');
const bookingStatus = document.getElementById('booking-status');
const recommendationQuiz = document.getElementById('recommendation-quiz');
const quizResult = document.getElementById('quiz-result');
const faqBtn = document.getElementById('faq-btn');
const faqQuery = document.getElementById('faq-query');
const faqResult = document.getElementById('faq-result');
const destinationSelect = document.getElementById('destination');
const destCards = document.querySelectorAll('.btn-card');
const widgetToggle = document.getElementById('chat-widget-toggle');
const widget = document.getElementById('chat-widget');
const widgetClose = document.getElementById('chat-widget-close');
const widgetBody = document.getElementById('chat-widget-body');
const widgetForm = document.getElementById('chat-widget-form');
const widgetInput = document.getElementById('chat-widget-input');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (window.AOS) {
  window.AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
    disable: reducedMotion
  });
}

const faqKnowledge = [
  { q: 'portails', a: "Nos portails sont stabilisés par un module quantique AI. Le voyage est protégé via des bulles temporelles et une équipe d'ingénieurs supervise chaque départ." },
  { q: 'sécurité', a: "Vous recevez un briefing sécurité complet 48h avant le départ. Notre protocole inclut un outil de retour instantané en cas de danger." },
  { q: 'vaccin', a: "Aucun vaccin spécial n'est actuellement requis, mais un test de santé rapide est effectué sur chaque voyageur." },
  { q: 'annulation', a: "Vous pouvez annuler jusqu'à 7 jours avant le départ et obtenir un remboursement partiel de 90%." },
  { q: 'durée', a: "Les missions varient de 3 à 12 jours selon la destination, avec options de séjour prolongé disponible." }
];

const destinationPricing = {
  paris: "Paris 1889 : a partir de 2 490 EUR / personne (4 jours, formule classique).",
  cretace: "Cretace -65M : a partir de 3 590 EUR / personne (3 jours, securite renforcee).",
  florence: "Florence 1504 : a partir de 2 790 EUR / personne (4 jours, parcours artistique premium)."
};

function pushMessage(role, text) {
  const wrapper = document.createElement('div');
  wrapper.className = `message ${role}`;
  const bubble = document.createElement('div');
  bubble.className = 'bubble';
  bubble.textContent = text;
  wrapper.appendChild(bubble);
  chatWindow.appendChild(wrapper);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function pushWidgetMessage(role, text) {
  if (!widgetBody) return;
  const bubble = document.createElement('div');
  bubble.className = `chat-widget-message ${role}`;
  bubble.textContent = text;
  widgetBody.appendChild(bubble);
  widgetBody.scrollTop = widgetBody.scrollHeight;
}

async function getAiReplyFromApi(input) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: input })
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }

  const data = await response.json();
  return String(data.reply || '').trim();
}

function getAiReply(input) {
  const normalized = input.toLowerCase();

  if (normalized.includes('prix') || normalized.includes('tarif') || normalized.includes('combien') || normalized.includes('budget')) {
    if (normalized.includes('paris')) return `${destinationPricing.paris} Je peux aussi vous proposer une version deluxe avec guide prive.`;
    if (normalized.includes('cretace') || normalized.includes('dino')) return `${destinationPricing.cretace} Cette offre inclut equipement de protection et guide scientifique.`;
    if (normalized.includes('florence') || normalized.includes('renaissance')) return `${destinationPricing.florence} Inclut acces privilegie a des ateliers d'artisans.`;
    return `Voici nos fourchettes de prix: ${destinationPricing.paris} ${destinationPricing.cretace} ${destinationPricing.florence}`;
  }

  if (normalized.includes('paris') || normalized.includes('1889') || normalized.includes('tour eiffel') || normalized.includes('belle epoque')) {
    return `Paris 1889 est ideal pour un voyage culturel et romantique: Exposition Universelle, Belle Epoque, premieres lumieres de la Tour Eiffel. ${destinationPricing.paris}`;
  }

  if (normalized.includes('cretace') || normalized.includes('dinosaure') || normalized.includes('dino') || normalized.includes('prehistorique')) {
    return `Le Cretace -65M est notre option aventure: faune prehistorique, expedition guidee et observation securisee. ${destinationPricing.cretace}`;
  }

  if (normalized.includes('florence') || normalized.includes('1504') || normalized.includes('renaissance') || normalized.includes('michel-ange') || normalized.includes('art')) {
    return `Florence 1504 est parfaite pour les passionnes d'art et d'histoire: ateliers de maitres, architecture et ambiance Renaissance. ${destinationPricing.florence}`;
  }

  if (normalized.includes('conseil') || normalized.includes('choisir') || normalized.includes('recommande')) {
    return "Si vous aimez l'art: Florence 1504. Si vous preferez la culture urbaine: Paris 1889. Si vous voulez de l'adrenaline: Cretace -65M. Dites-moi votre profil et je vous fais une recommandation precise.";
  }

  if (normalized.includes('securite') || normalized.includes('danger')) {
    return "La securite est prioritaire: briefing obligatoire, equipement adapte a l'epoque, balises de retour d'urgence et supervision en temps reel.";
  }

  if (normalized.includes('annulation') || normalized.includes('remboursement')) {
    return "Annulation possible jusqu'a 7 jours avant depart avec remboursement de 90%. A moins de 7 jours, report de voyage prioritaire propose.";
  }

  if (normalized.includes('rendez-vous') || normalized.includes('reservation') || normalized.includes('reserver')) {
    return "Pour reserver, utilisez le formulaire de reservation plus bas dans la page. Je peux vous aider a choisir la meilleure destination avant validation.";
  }

  if (normalized.includes('bonjour') || normalized.includes('salut') || normalized.includes('hello')) {
    return "Bonjour, je suis l'assistant virtuel de TimeTravel Agency. Souhaitez-vous une experience culturelle (Paris/Florence) ou aventure (Cretace) ?";
  }

  return "Je vous conseille avec plaisir. Indiquez-moi votre style de voyage (culture, aventure, art), votre budget, ou une destination cible.";
}

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const userText = userInput.value.trim();
  if (!userText) return;

  pushMessage('user', userText);
  userInput.value = '';

  setTimeout(async () => {
    try {
      const reply = await getAiReplyFromApi(userText);
      pushMessage('ai', reply || getAiReply(userText));
    } catch (_error) {
      pushMessage('ai', getAiReply(userText));
    }
  }, 450);
});

openChatBtn.addEventListener('click', () => {
  if (widget && widgetToggle) {
    widget.classList.add('is-open');
    widget.setAttribute('aria-hidden', 'false');
    widgetToggle.setAttribute('aria-expanded', 'true');
    if (widgetBody && widgetBody.children.length === 0) {
      pushWidgetMessage('ai', "Bonjour, je suis l'assistant virtuel TimeTravel Agency. Posez-moi vos questions sur destinations, prix ou conseils.");
    }
    widgetInput?.focus();
  } else {
    document.getElementById('chatbot').scrollIntoView({ behavior: 'smooth' });
    userInput.focus();
    if (chatWindow.children.length === 0) {
      pushMessage('ai', "Bonjour ! Je suis votre agent IA. Posez une question sur n'importe quelle destination ou demandez une recommandation personnalisée.");
    }
  }
});

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const destination = destinationSelect.value;
  const startDate = document.getElementById('start-date').value;
  const endDate = document.getElementById('end-date').value;
  const travelers = Number(document.getElementById('travelers').value);

  if (!destination || !startDate || !endDate || travelers < 1) {
    bookingStatus.textContent = 'Veuillez compléter tous les champs validement.';
    bookingStatus.style.color = '#f8b2b2';
    return;
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (end <= start) {
    bookingStatus.textContent = 'La date de retour doit être après la date de départ.';
    bookingStatus.style.color = '#f8b2b2';
    return;
  }

  const days = Math.ceil((end - start) / (1000*60*60*24));
  bookingStatus.textContent = `Réservation reçue : ${destination}, ${travelers} voyageur(s), ${days} jour(s). Notre équipe vous envoie le dossier de préparation immédiatement.`;
  bookingStatus.style.color = '#98f2a2';
  bookingForm.reset();
  destinationSelect.value = '';
});

faqBtn.addEventListener('click', () => {
  const q = faqQuery.value.trim().toLowerCase();
  if (!q) {
    faqResult.textContent = 'Merci de saisir un mot-clé pour la recherche.';
    return;
  }

  const found = faqKnowledge.find((item) => item.q && q.includes(item.q));
  if (found) {
    faqResult.textContent = found.a;
  } else {
    faqResult.textContent = "Désolé, je n'ai pas trouvé de réponse exacte, mais notre support est à votre disposition.";
  }
});

destCards.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    const selected = event.currentTarget.getAttribute('data-destination') || '';
    if (selected) {
      destinationSelect.value = selected;
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    }
  });
});

window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 36) { nav.classList.add('scrolled'); } else { nav.classList.remove('scrolled'); }
});

if (widgetToggle && widget && widgetClose && widgetForm && widgetInput) {
  const openWidget = () => {
    widget.classList.add('is-open');
    widget.setAttribute('aria-hidden', 'false');
    widgetToggle.setAttribute('aria-expanded', 'true');
    if (widgetBody && widgetBody.children.length === 0) {
      pushWidgetMessage('ai', "Bienvenue chez TimeTravel Agency. Je peux vous guider sur les destinations, les prix et la reservation.");
    }
    widgetInput.focus();
  };

  const closeWidget = () => {
    widget.classList.remove('is-open');
    widget.setAttribute('aria-hidden', 'true');
    widgetToggle.setAttribute('aria-expanded', 'false');
  };

  widgetToggle.addEventListener('click', () => {
    if (widget.classList.contains('is-open')) closeWidget();
    else openWidget();
  });

  widgetClose.addEventListener('click', closeWidget);

  widgetForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = widgetInput.value.trim();
    if (!text) return;
    pushWidgetMessage('user', text);
    widgetInput.value = '';
    setTimeout(async () => {
      try {
        const reply = await getAiReplyFromApi(text);
        pushWidgetMessage('ai', reply || getAiReply(text));
      } catch (_error) {
        pushWidgetMessage('ai', getAiReply(text));
      }
    }, 350);
  });
}

if (recommendationQuiz && quizResult) {
  recommendationQuiz.addEventListener('submit', (event) => {
    event.preventDefault();

    const values = {
      q1: document.getElementById('q1')?.value || '',
      q2: document.getElementById('q2')?.value || '',
      q3: document.getElementById('q3')?.value || '',
      q4: document.getElementById('q4')?.value || ''
    };

    if (!values.q1 || !values.q2 || !values.q3 || !values.q4) {
      quizResult.textContent = 'Merci de répondre aux 4 questions pour obtenir une recommandation.';
      quizResult.style.color = '#ffd0d0';
      return;
    }

    const score = {
      paris: 0,
      cretace: 0,
      florence: 0
    };

    const mapping = {
      q1: { culture: 'paris', aventure: 'cretace', elegance: 'florence' },
      q2: { moderne: 'paris', ancien: 'cretace', renaissance: 'florence' },
      q3: { urbain: 'paris', sauvage: 'cretace', architecture: 'florence' },
      q4: { monuments: 'paris', faune: 'cretace', musees: 'florence' }
    };

    Object.keys(mapping).forEach((key) => {
      const chosen = values[key];
      const destinationKey = mapping[key][chosen];
      if (destinationKey) score[destinationKey] += 1;
    });

    const topKey = Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];

    const recommendation = {
      paris: {
        title: 'Paris 1889',
        reason: "Votre profil privilégie l'élégance urbaine, les monuments et l'effervescence culturelle de la Belle Époque."
      },
      cretace: {
        title: 'Crétacé -65M',
        reason: "Votre profil recherche l'aventure, la nature brute et l'exploration de territoires hors du commun."
      },
      florence: {
        title: 'Florence 1504',
        reason: "Votre profil valorise l'art, l'architecture et le raffinement intellectuel de la Renaissance."
      }
    };

    const result = recommendation[topKey];
    quizResult.style.color = '#ffe9b9';
    quizResult.textContent = `Destination recommandée : ${result.title}\n${result.reason}`;

    if (destinationSelect && result?.title) {
      destinationSelect.value = result.title.includes('Crétacé') ? 'Crétacé' : result.title;
    }
  });
}
