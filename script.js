alert("SCRIPT IS LOADING");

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
