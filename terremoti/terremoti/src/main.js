const datasetURL = import.meta.env.VITE_DATASET_URL;
document.getElementById('app').innerHTML += ``;
 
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

//VISUALIZZA MAGNITUDO, LUOGO, DATA/ORA
const data = await getTerremoti()
 
const terremoti = data.features.map((feature) => {
  return {
    magnitudo: feature.properties.mag,
    luogo: feature.properties.place,
    dataOra: new Date(feature.properties.time).toLocaleString("it-IT")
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