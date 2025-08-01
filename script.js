// --- CONFIGURACIÓN ---
// Reemplaza estos valores con los de tu canal de ThingSpeak
const channelID = "TU_CHANNEL_ID";          // El ID de tu canal (lo ves en la URL)
const readApiKey = "TU_READ_API_KEY"; // Tu clave API de LECTURA

// --- LÓGICA ---
const contadorElement = document.getElementById('contador');
const apiURL = `https://api.thingspeak.com/channels/${channelID}/fields/1/last.json?api_key=${readApiKey}`;

async function obtenerConteo() {
    try {
        console.log("Buscando nuevo conteo...");
        const response = await fetch(apiURL);
        
        if (!response.ok) {
            throw new Error(`Error de red: ${response.status}`);
        }

        const data = await response.json();
        
        // El valor del contador está en 'field1'
        const conteo = data.field1;

        // Actualizamos el número en la página
        if (conteo !== null) {
            contadorElement.textContent = conteo;
        } else {
            contadorElement.textContent = "0"; // Muestra 0 si aún no hay datos
        }

    } catch (error) {
        console.error("No se pudo obtener el dato de ThingSpeak:", error);
        contadorElement.textContent = "Error";
    }
}

// Llama a la función una vez al cargar la página
obtenerConteo();

// Y luego, sigue llamándola cada 20 segundos (20000 milisegundos)
setInterval(obtenerConteo, 20000);