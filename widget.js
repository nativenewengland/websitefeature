const travelForm = document.querySelector('#travel-form');
const origin = travelForm.elements.origin;
const destination = travelForm.elements.destination;
const partnerCode = document.querySelector('#partner-code');
const comparisonStatus = document.querySelector('#comparison-status');
const cabinStatus = document.querySelector('#cabin-status');
const cabinStatusIcon = document.querySelector('#cabin-status-icon');
const cabinDetail = document.querySelector('#cabin-detail');
const petDetail = document.querySelector('#pet-detail');
const bookingStatus = document.querySelector('#booking-status');
const quoteDialog = document.querySelector('#quote-dialog');
const quoteSummary = document.querySelector('#quote-summary');
const copyStatus = document.querySelector('#copy-status');

const cabinExamples = {
  large: ['Under-seat carrier requirements not met in this example', 'The selected crate is larger than the compact carrier in this demo.'],
  medium: ['Under-seat carrier requirements not met in this example', 'The selected crate is larger than the compact carrier in this demo.'],
  small: ['Compact carrier selected', 'Ask the airline to confirm that the carrier fits under the seat on your aircraft.'],
  unknown: ['Carrier dimensions needed', 'Measure your carrier and check the airline’s limits for your flight.'],
};

function validateRoute() {
  destination.setCustomValidity(
    origin.value === destination.value ? 'Choose a destination different from your origin.' : '',
  );
}

function refreshComparison() {
  const pet = travelForm.elements.pet.value.toLowerCase();
  const weight = travelForm.elements.weight.value;
  const crate = travelForm.elements.crate.value;
  const [status, detail] = cabinExamples[crate];
  comparisonStatus.textContent = `Example comparison for ${origin.value} to ${destination.value}`;
  cabinStatus.textContent = status;
  const statusIcon = { small: 'check', unknown: 'crate' }[crate] ?? 'alert';
  cabinStatusIcon.setAttribute('href', `#icon-${statusIcon}`);
  cabinDetail.textContent = detail;
  bookingStatus.textContent = crate === 'large' || crate === 'medium'
    ? 'Standard cabin booking unavailable in this example'
    : 'Confirm standard cabin eligibility with the airline';
  petDetail.textContent = `Your ${weight} lb ${pet === 'other' ? 'pet' : pet} needs an individual eligibility check.`;
}

travelForm.addEventListener('input', () => {
  validateRoute();
  comparisonStatus.textContent = 'Trip details changed. Compare options to update this example.';
});

travelForm.addEventListener('submit', (event) => {
  event.preventDefault();
  refreshComparison();
});

document.querySelector('#quote-button').addEventListener('click', () => {
  validateRoute();
  if (!travelForm.reportValidity()) return;
  refreshComparison();

  const crate = travelForm.elements.crate;
  const summary = [
    `Route: ${origin.selectedOptions[0].text} to ${destination.selectedOptions[0].text}`,
    `Pet: ${travelForm.elements.pet.value}`,
    `Pet weight: ${travelForm.elements.weight.value} lb`,
    `Travel crate: ${crate.selectedOptions[0].text}`,
  ];
  const code = partnerCode.value.trim();
  if (code) summary.push(`Partner code: ${code}`);
  quoteSummary.textContent = summary.join('\n');
  copyStatus.textContent = '';
  quoteDialog.showModal();
});

document.querySelector('#copy-summary').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(quoteSummary.textContent);
    copyStatus.textContent = 'Trip details copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(quoteSummary);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Trip details selected. Use your device’s Copy command.';
  }
});

validateRoute();
refreshComparison();
