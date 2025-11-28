// Inisialisasi peta & posisi awal Bandung
const map = L.map('map').setView([-6.914744, 107.609810], 13);

// Tile layer OSM
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
}).addTo(map);


// ===============================
// 1. AMBIL MARKER DARI DATABASE
// ===============================
fetch("backend/get_markers.php")
  .then(res => res.json())
  .then(data => {
      data.forEach(m => {
          L.marker([m.lat, m.lng])
            .addTo(map)
            .bindPopup(`
                <b>${m.name}</b><br>
                ${m.description}<br><br>
                <button onclick="deleteMarker(${m.id})">Hapus Marker</button>
            `);
      });
  });


// ===============================
// 2. TAMBAH MARKER KE DATABASE
// ===============================
map.on("click", function(e) {
    let name = prompt("Nama lokasi:");
    if (!name) return;

    let desc = prompt("Deskripsi:");
    if (!desc) return;

    fetch("backend/add_marker.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        body: `name=${name}&description=${desc}&lat=${e.latlng.lat}&lng=${e.latlng.lng}`
    })
    .then(res => res.text())
    .then(result => {
        if (result === "success") {
            alert("Marker berhasil ditambahkan!");
            location.reload();
        }
    });
});


// ===============================
// 3. HAPUS MARKER DARI DATABASE
// ===============================
function deleteMarker(id) {
    fetch("backend/delete_marker.php", {
        method: "POST",
        headers: { 
            "Content-Type": "application/x-www-form-urlencoded" 
        },
        body: `id=${id}`
    })
    .then(res => res.text())
    .then(result => {
        if (result === "deleted") {
            alert("Marker dihapus!");
            location.reload();
        }
    });
}
