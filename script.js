
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('imageInput');
const result = document.getElementById('result');
const uploadedImage = document.getElementById('uploadedImage');
const ratingText = document.getElementById('ratingText');
const loadingText = document.getElementById('loadingText');
const ratingSound = document.getElementById('ratingSound');

dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.style.background = '#2a2a2a';
});
dropZone.addEventListener('dragleave', () => {
  dropZone.style.background = '#1e1e1e';
});
dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  fileInput.files = e.dataTransfer.files;
  dropZone.style.background = '#1e1e1e';
  showLoadingPhrase();
  previewImage();
});

fileInput.addEventListener('change', () => {
  showLoadingPhrase();
  previewImage();
});

function showLoadingPhrase() {
  const phrases = [
    "Analyzing curvature...",
    "Booty recognition in progress...",
    "Evaluating cheeks...",
    "Running jiggle test...",
    "Inspecting dumptruck status..."
  ];
  loadingText.innerText = phrases[Math.floor(Math.random() * phrases.length)];
}

function previewImage() {
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    uploadedImage.src = e.target.result;
    result.classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function rateAss() {
  const phrases = [
    "Certified Dumptruck",
    "Flat AF",
    "Respectable Peach",
    "Degen Booty",
    "NPC Rump",
    "Thiccness Overload",
    "Worthy of Worship",
    "Needs More Squats"
  ];
  const randomScore = (Math.random() * 9 + 1).toFixed(1);
  const phrase = phrases[Math.floor(Math.random() * phrases.length)];
  const fullText = `${phrase} – ${randomScore}/10`;
  ratingText.innerText = fullText;
  ratingText.classList.add('animated-text');
  ratingSound.play();
}

function shareTwitter() {
  const text = document.getElementById('ratingText').innerText;
  const url = encodeURIComponent(window.location.href);
  const tweet = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`;
  window.open(tweet, '_blank');
}

function downloadMeme() {
  html2canvas(document.getElementById('result')).then(canvas => {
    const link = document.createElement('a');
    link.download = 'assrate-meme.png';
    link.href = canvas.toDataURL();
    link.click();
  });
}
