const map = L.map('map').setView(
    [53.408640, -2.950437],
    14
);

L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '© OpenStreetMap contributors'
    }
).addTo(map);

L.circleMarker(
    [53.408640, -2.950437],
    {
        radius: 10,
        color: 'red',
        fillColor: 'red',
        fillOpacity: 1
    }
).addTo(map);
