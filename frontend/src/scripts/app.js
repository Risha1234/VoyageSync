const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks?.classList.remove('open');
  });
});

const plannerInput = document.getElementById('plannerInput');
const plannerDestination = document.getElementById('plannerDestination');
const plannerDates = document.getElementById('plannerDates');
const plannerBudget = document.getElementById('plannerBudget');
const plannerTravelers = document.getElementById('plannerTravelers');
const plannerButton = document.getElementById('generatePlanner');
const plannerReset = document.getElementById('resetPlanner');
const plannerLoading = document.getElementById('plannerLoading');
const previewTitle = document.getElementById('previewTitle');
const previewSubtitle = document.getElementById('previewSubtitle');
const previewBudget = document.getElementById('previewBudget');
const previewPace = document.getElementById('previewPace');
const previewFit = document.getElementById('previewFit');
const previewStays = document.getElementById('previewStays');
const previewMoments = document.getElementById('previewMoments');
const plannerChips = document.querySelectorAll('.planner-chip');
const plannerHistoryButtons = document.querySelectorAll('.planner-history button');

const plannerPresets = {
  'Tulum, Mexico': {
    title: 'Tulum, Mexico',
    subtitle: 'Boutique stay, cenote mornings, and sunset dinners in a warm, relaxed rhythm.',
    budget: '$3,400',
    pace: 'Slow luxury',
    fit: '4.9/5',
    stays: [
      ['Casa Coral', 'Ocean-view suite • breakfast included', 'Top pick'],
      ['Aqua Hideaway', 'Private cabana • spa access', 'Relaxed']
    ],
    moments: [
      ['Sunset sail', 'Golden hour cruise with ceviche and music', 'Booked'],
      ['Cenote morning', 'Private guide and wellness breakfast', 'New']
    ]
  },
  'Kyoto, Japan': {
    title: 'Kyoto, Japan',
    subtitle: 'Temple mornings, garden evenings, and a refined ryokan stay with intimate dining.',
    budget: '$2,960',
    pace: 'Culture first',
    fit: '4.8/5',
    stays: [
      ['Sakura House', 'Garden courtyard • tea service', 'Best value'],
      ['Mizuki Ryokan', 'Private bath • kaiseki dinners', 'Signature']
    ],
    moments: [
      ['Morning temple walk', 'Private guide through hidden gardens', 'Trending'],
      ['Evening kaiseki', 'Seasonal tasting menu in a machiya', 'Reserve']
    ]
  },
  'Amalfi Coast, Italy': {
    title: 'Amalfi Coast, Italy',
    subtitle: 'Cliffside suites, boat transfers, and long lunches with sea views.',
    budget: '$4,120',
    pace: 'Romantic escape',
    fit: '5.0/5',
    stays: [
      ['Villa Margherita', 'Sea terrace • concierge service', 'Top pick'],
      ['Luna Terrace', 'Infinity pool • sunset dining', 'Luxury']
    ],
    moments: [
      ['Private boat day', 'Stops in hidden coves and cliffside cafés', 'Booked'],
      ['Lemon garden dinner', 'Five-course tasting under the stars', 'New']
    ]
  }
};

function renderPreview(destination) {
  const preset = plannerPresets[destination] || plannerPresets['Tulum, Mexico'];
  previewTitle.textContent = preset.title;
  previewSubtitle.textContent = preset.subtitle;
  previewBudget.textContent = preset.budget;
  previewPace.textContent = preset.pace;
  previewFit.textContent = preset.fit;

  previewStays.innerHTML = preset.stays
    .map(([name, detail, badge]) => `
      <div class="preview-item">
        <div>
          <strong>${name}</strong>
          <span>${detail}</span>
        </div>
        <span class="preview-badge">${badge}</span>
      </div>
    `)
    .join('');

  previewMoments.innerHTML = preset.moments
    .map(([name, detail, badge]) => `
      <div class="preview-item">
        <div>
          <strong>${name}</strong>
          <span>${detail}</span>
        </div>
        <span class="preview-badge">${badge}</span>
      </div>
    `)
    .join('');
}

function resetPlanner() {
  if (plannerInput) plannerInput.value = 'I want a warm, low-stress beach escape with boutique stays, ocean views, spa time, and sunset dinners.';
  if (plannerDestination) plannerDestination.value = 'Tulum, Mexico';
  if (plannerDates) plannerDates.value = '18 Jun – 25 Jun';
  if (plannerBudget) plannerBudget.value = '$3,200 – $4,200';
  if (plannerTravelers) plannerTravelers.value = '2 travelers';
  plannerChips.forEach((chip) => chip.classList.remove('active'));
  const defaultChip = document.querySelector('.planner-chip');
  defaultChip?.classList.add('active');
  renderPreview('Tulum, Mexico');
}

if (plannerButton) {
  plannerButton.addEventListener('click', () => {
    plannerLoading?.classList.add('show');
    plannerButton.disabled = true;
    setTimeout(() => {
      plannerLoading?.classList.remove('show');
      plannerButton.disabled = false;
      const destination = plannerDestination?.value || 'Tulum, Mexico';
      renderPreview(destination);
    }, 900);
  });
}

if (plannerReset) {
  plannerReset.addEventListener('click', resetPlanner);
}

plannerChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    plannerChips.forEach((item) => item.classList.remove('active'));
    chip.classList.add('active');
  });
});

plannerHistoryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.textContent.trim();
    const destinationMap = {
      'Amalfi Coast': 'Amalfi Coast, Italy',
      'Kyoto spring': 'Kyoto, Japan',
      'Reykjavík glow': 'Tulum, Mexico'
    };
    const destination = destinationMap[value] || 'Tulum, Mexico';
    if (plannerDestination) plannerDestination.value = destination;
    renderPreview(destination);
  });
});

resetPlanner();
