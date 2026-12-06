const map = L.map('map').setView(
[53.4084,-2.9916],
12
);

L.tileLayer(
'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
{
attribution:'© OpenStreetMap contributors'
}
).addTo(map);

L.marker(
[53.408640,-2.950437]
)
.addTo(map)
.bindPopup(
'Kensington Family Hub'
);
