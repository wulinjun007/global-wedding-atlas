const map = L.map('map', { zoomControl: false }).setView([20, 0], 2);
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  attribution: '&copy; OpenStreetMap &copy; CARTO',
  maxZoom: 18
}).addTo(map);
L.control.zoom({ position: 'bottomleft' }).addTo(map);

const markers = [];
weddings.forEach(w => {
  const marker = L.circleMarker([w.lat, w.lng], {
    radius: 8,
    fillColor: '#0071e3',
    color: '#fff',
    weight: 2,
    opacity: 1,
    fillOpacity: 0.9
  }).addTo(map);
  marker.on('click', () => showPanel(w));
  markers.push(marker);
});

function showPanel(w) {
  const content = document.getElementById('content');
  content.innerHTML = `
    <img class="card-img" src="${w.image}" alt="${w.name}" onerror="this.src='https://via.placeholder.com/800x450/f5f5f7/86868b?text=Wedding+Image'">
    <h2>${w.name}</h2>
    <div class="meta">${w.region}</div>
    <div class="customs">${w.customs}</div>
    <div class="links">
      ${w.sources.map(s => `<a href="${s}" target="_blank">来源</a>`).join('')}
    </div>
    <a class="video-link" href="${w.video}" target="_blank">观看相关视频</a>
  `;
  document.getElementById('panel').classList.remove('hidden');
}
document.getElementById('close').addEventListener('click', () => {
  document.getElementById('panel').classList.add('hidden');
});
// Fit bounds roughly
map.fitBounds(markers.map(m => m.getLatLng()));
