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
},

{
name:"SENDIASS",
category:"SEND",
postcode:"CITYWIDE",
area:"Liverpool"
},

{
name:"ADDvanced Solutions",
category:"Neurodiversity",
postcode:"CITYWIDE",
area:"Liverpool"
},

{
name:"SENISS",
category:"SEND",
postcode:"CITYWIDE",
area:"Liverpool"
},

{
name:"LivPAC",
category:"Parent Carer Forum",
postcode:"CITYWIDE",
area:"Liverpool"
},

{
name:"Asylum Link Merseyside",
category:"Refugee Support",
postcode:"L7",
area:"Liverpool"
},

{
name:"Whitechapel Centre Resettlement Service",
category:"Housing Support",
postcode:"L3",
area:"Liverpool"
}

];

const map = L.map("map").setView(
[53.4084,-2.9916],
12
);

L.tileLayer(
"https://tile.openstreetmap.org/{z}/{x}/{y}.png",
{
attribution:"© OpenStreetMap contributors"
}
).addTo(map);

services.forEach(service => {

if(service.lat && service.lng){

L.marker([
service.lat,
service.lng
])
.addTo(map)
.bindPopup(service.name);

}

});

const list =
document.getElementById(
"serviceList"
);

const count =
document.getElementById(
"count"
);

function renderServices(){

const search =
document.getElementById(
"searchBox"
).value.toLowerCase();

const postcode =
document.getElementById(
"postcodeFilter"
).value;

list.innerHTML = "";

let total = 0;

services.forEach(service => {

const searchMatch =

service.name
.toLowerCase()
.includes(search)

||

service.category
.toLowerCase()
.includes(search)

||

service.area
.toLowerCase()
.includes(search);

const postcodeMatch =

postcode === ""

||

service.postcode === postcode

||

service.postcode ===
"CITYWIDE";

if(searchMatch &&
postcodeMatch){

total++;

const card =
document.createElement("div");

card.className = "card";

card.innerHTML = `

<h3>${service.name}</h3>

<div class="tag">
${service.category}
</div>

<p>${service.area}</p>

<p>${service.postcode}</p>

`;

list.appendChild(card);

}

});

count.innerHTML =
`<strong>${total}</strong> services found`;

}

document
.getElementById(
"searchBox"
)
.addEventListener(
"input",
renderServices
);

document
.getElementById(
"postcodeFilter"
)
.addEventListener(
"change",
renderServices
);

renderServices();
