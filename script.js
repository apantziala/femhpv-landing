// Διαδραστικός Προσωπικός Οδηγός (WHO 2021 / ΕΟΔΥ / ASCCP)
const calcBtn = document.getElementById('calcBtn');
const resultBox = document.getElementById('resultBox');

calcBtn.addEventListener('click', () => {
  const age = parseInt(document.getElementById('age').value);
  const hasHiv = document.getElementById('hiv').checked;
  const positiveHpv = document.getElementById('positiveHpv').checked;

  let message = '';

  if (!age || age < 18 || age > 80) {
    message = 'Παρακαλώ εισάγετε μια έγκυρη ηλικία (18–80).';
  } else if (positiveHpv) {
    message = 'Σύσταση (ASCCP): Λόγω θετικού HPV Test, συνιστάται επικοινωνία με γυναικολόγο για περαιτέρω διερεύνηση (π.χ. κολποσκόπηση / triage).';
  } else if (hasHiv) {
    message = 'Σύσταση (WHO 2021): Για γυναίκες με HIV/ανοσοκαταστολή, συνιστάται HPV DNA Test κάθε 3 έτη (από την ηλικία των 25 ετών).';
  } else if (age < 21) {
    message = 'Σύσταση (ΕΟΔΥ): Δεν απαιτείται ακόμη προληπτικός έλεγχος ρουτίνας. Ενημερωθείτε για τον εμβολιασμό HPV.';
  } else if (age >= 21 && age <= 29) {
    message = 'Σύσταση (ΕΟΔΥ): Προτείνεται διενέργεια Pap-test κάθε 3 έτη.';
  } else if (age >= 30 && age <= 65) {
    message = 'Σύσταση (WHO 2021 / ΕΟΔΥ): Προτείνεται HPV DNA Test κάθε 5 έτη ως πρωταρχικός έλεγχος.';
  } else {
    message = 'Σύσταση: Συμβουλευτείτε τον ιατρό σας βάσει του προηγούμενου ιστορικού εξετάσεων.';
  }

  resultBox.textContent = message;
  resultBox.classList.remove('hidden');
});

// Lightbox για μεγέθυνση screenshots
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = document.getElementById('closeLightbox');
const zoomableImages = document.querySelectorAll('.zoomable');

zoomableImages.forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.remove('hidden');
  });
});

closeLightbox.addEventListener('click', () => {
  lightbox.classList.add('hidden');
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.add('hidden');
  }
});