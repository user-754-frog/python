const searchInput = document.getElementById('searchInput');
const apkList = document.getElementById('apkList');
const emptyMessage = document.getElementById('emptyMessage');

let allApks = [];

// Ambil data dari data.json
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    allApks = data;
    renderApks(allApks);
  })
  .catch(err => {
    console.error('Gagal memuat data APK:', err);
    apkList.innerHTML = '<p style="color:#f55;">Gagal memuat data. Pastikan file data.json ada.</p>';
  });

// Render kartu APK ke halaman
function renderApks(apks) {
  if (apks.length === 0) {
    apkList.innerHTML = '';
    emptyMessage.style.display = 'block';
    return;
  }

  emptyMessage.style.display = 'none';
  apkList.innerHTML = apks.map(apk => `
    <div class="apk-card">
      <img src="${apk.iconUrl}" alt="Icon ${apk.name}" loading="lazy">
      <div class="info">
        <h3>${apk.name}</h3>
        <a href="${apk.downloadUrl}" class="download-btn" target="_blank" rel="noopener noreferrer">
          ⬇ Download
        </a>
      </div>
    </div>
  `).join('');
}

// Event listener untuk search real-time
searchInput.addEventListener('input', (e) => {
  const keyword = e.target.value.toLowerCase().trim();
  
  const filtered = allApks.filter(apk =>
    apk.name.toLowerCase().includes(keyword)
  );
  
  renderApks(filtered);
});
