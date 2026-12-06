const services = [

{
name:"Granby Family Hub",
category:"Family Hub",
postcode:"L8",
area:"Toxteth",
lat:53.394604,
lng:-2.956506
},

{
name:"Kensington Family Hub",
category:"Family Hub",
postcode:"L7",
area:"Kensington",
lat:53.408640,
lng:-2.950437
},

{
name:"Belle Vale Family Hub",
category:"Family Hub",
postcode:"L25",
area:"Belle Vale",
lat:53.390560,
lng:-2.861142
},

{
name:"Fazakerley Family Hub",
category:"Family Hub",
postcode:"L9",
area:"Fazakerley",
lat:53.469048,
lng:-2.939841
}

];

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

const serviceList =
document.getElementById('serviceList');

services.forEach(service => {

L.marker([
service.lat,
service.lng
])
.addTo(map)
.bindPopup(
`<strong>${service.name}</strong><br>${service.area}`
);

});

function renderServices(){

serviceList.innerHTML="";

services.forEach(service=>{

const card =
document.createElement('div');

card.className='card';

card.innerHTML=`
<h3>${service.name}</h3>
<div class="tag">${service.category}</div>
<p>${service.area}</p>
<p>${service.postcode}</p>
`;

serviceList.appendChild(card);

});

}

renderServices();
