const searchInput = document.getElementById('searchInput');
const apkList = document.getElementById('apkList');
const emptyMessage = document.getElementById('emptyMessage');

let allApks = [];

const TAG_COLORS = {
  'MOD':     '#ff4d3d',
  'PREMIUM': '#4d7cff',
  'FREE':    '#3ecf8e',
  'BETA':    '#a855f7'
};

// rotasi per kartu — dipilih dari id, supaya konsisten
const ROTATIONS = [-1.6, 1.2, -0.8, 1.5, -1.2, 0.8, -1.8, 1.0];

// fetch data sekali
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    allApks = data;
    renderApks(allApks);
  })
  .catch(err => {
    console.error('Gagal memuat data:', err);
    apkList.innerHTML = '<p style="grid-column:1/-1;color:#f55;">Gagal memuat data.json</p>';
  });

function renderApks(apks) {
  if (apks.length === 0) {
    apkList.innerHTML = '';
    emptyMessage.style.display = 'block';
    return;
  }

  emptyMessage.style.display = 'none';

  apkList.innerHTML = apks.map(apk => {
    const rot = ROTATIONS[(apk.id - 1) % ROTATIONS.length];
    const hasTape = apk.id % 3 === 1;
    const tagColor = apk.tag ? (TAG_COLORS[apk.tag.toUpperCase()] || TAG_COLORS.MOD) : null;
    const tagHTML = apk.tag
      ? `<span class="sticker" style="background:${tagColor}">${apk.tag}</span>`
      : '';

    return `
      <div class="apk-card" style="--rot:${rot}deg;" data-tape="${hasTape}">
        ${tagHTML}
        <img src="${apk.iconUrl}" alt="${apk.name}" loading="lazy">
        <div class="info">
          <h3>${apk.name}</h3>
          <a href="${apk.downloadUrl}" class="download-btn" target="_blank" rel="noopener noreferrer">
            ↓ download
          </a>
        </div>
      </div>
    `;
  }).join('');
}

searchInput.addEventListener('input', (e) => {
  const keyword = e.target.value.toLowerCase().trim();
  const filtered = allApks.filter(apk =>
    apk.name.toLowerCase().includes(keyword)
  );
  renderApks(filtered);
});
