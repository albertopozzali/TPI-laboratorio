import L from "leaflet";
import 'leaflet/dist/leaflet.css';
import "./style.css";

const map = L.map("map").setView([20, 0], 2);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);


const datasetURL = import.meta.env.VITE_DATASET_URL;
document.getElementById('app').innerHTML += `<ul id="lista-terremoti"></ul>`;
 
// Funzione asincrona per recuperare i dati dal dataset
async function getTerremoti() {
  try {
    const response = await fetch(datasetURL);
    if (!response.ok) {
      throw new Error("Errore HTTP: " + response.status);
    }
    const data = await response.json();
    console.log("GeoJson ricevuto: ", data)
    return data;
  } catch (error) {
    console.error("Errore nei dati: " + error.message);
    return [];
  }
}
 
// getTerremoti()

//VISUALIZZA MAGNITUDO, LUOGO, DATA/ORA, LONGITUDINE E LATITUDINE
const data = await getTerremoti()
 
const terremoti = data.features.map((feature) => {
  return {
    magnitudo: feature.properties.mag,
    luogo: feature.properties.place,
    dataOra: new Date(feature.properties.time).toLocaleString("it-IT"),
    latitudine: feature.geometry.coordinates[1],
    longitudine: feature.geometry.coordinates[0]
  }
})
console.log("Terremoti registrati: ", terremoti)

//VISUALIZZA I TERREMOTI CON MAGNITUDO MAGGIORE DI 4.5
const terremotiFiltrati = terremoti.filter((terremoto) => {
  const magnitudoMin = 4.5;
  return terremoto.magnitudo > magnitudoMin;
});
console.table(terremotiFiltrati)

//DEI GRANDI TERREMOTI (TERREMOTI FILTRATI), TROVIAMO LA MEDIA CON IL METODO REDUCE 
function calcolaMediaGrandiTerremoti(terremotiFiltrati) {
  const totaleMag = terremotiFiltrati.reduce((totale, terremoto) => {
    return totale + terremoto.magnitudo;
  }, 0);
  const mediaTerremoti = totaleMag/terremotiFiltrati.length;
  return mediaTerremoti;
}

console.log("La media dei grandi terremoti è: ", calcolaMediaGrandiTerremoti(terremotiFiltrati));

const listaTerremoti = document.getElementById("lista-terremoti");

terremotiFiltrati.forEach((terremoto) => {
  const li = document.createElement("li");
  li.textContent = `${terremoto.luogo}, ${terremoto.magnitudo}, ${terremoto.latitudine}, ${terremoto.longitudine}`;
  listaTerremoti.appendChild(li);
});

terremotiFiltrati.forEach((terremoto) => {
  L.marker([terremoto.latitudine, terremoto.longitudine])
    .addTo(map)
    .bindPopup(`Magnitudo: ${terremoto.magnitudo}<br>Luogo: ${terremoto.luogo}<br>Data e ora: ${terremoto.dataOra}`);
});