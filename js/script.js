// Función para convertir fecha de año:mes:día a día/mes/año
function formatDate(dateString) {
    if (!dateString) return 'No disponible';
    const [year, month, dayTime] = dateString.split(':');
    const [day] = dayTime.split(' ');
    return `${day}/${month}/${year}`;
}

// Manejar selección de imagen y extracción de metadatos
const imageInput = document.getElementById('image-input');
imageInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        EXIF.getData(file, function() {
            const allTags = EXIF.getAllTags(this);
            
            // Inputs específicos
            document.getElementById('date-input').value = formatDate(allTags.DateTimeOriginal);
            document.getElementById('device-make').value = allTags.Make || 'No disponible';
            document.getElementById('device-model').value = allTags.Model || 'No disponible';
            document.getElementById('lens-model').value = allTags.LensModel || allTags.LensInfo || 'No disponible';
            document.getElementById('f-number').value = allTags.FNumber || 'No disponible';
            document.getElementById('exposure-time').value = allTags.ExposureTime || 'No disponible';
            document.getElementById('iso').value = allTags.ISOSpeedRatings || 'No disponible';
            // Nota: Software no se asigna automáticamente al <select>, se elige manualmente
        });
    }
});

// Generar estructura al presionar botón
const generateBtn = document.getElementById('generate-btn');
generateBtn.addEventListener('click', () => {
    const outputDiv = document.getElementById('output');
    let outputText = '';
    
    // Procesar what3words
    let what3wordsValue = document.getElementById('what3words').value.trim();
    if (what3wordsValue) {
        what3wordsValue = `https://what3words.com/${what3wordsValue}`;
    } else {
        what3wordsValue = 'No ingresado';
    }
    
    // Procesar hashtags
    let hashtagsValue = document.getElementById('hashtags').value.trim();
    if (hashtagsValue) {
        hashtagsValue = hashtagsValue.split(/\s+/).map(word => word ? `#${word}` : '').join(' ');
    } else {
        hashtagsValue = 'No ingresado';
    }
    
    // Construir texto formateado
    outputText += `Título de la obra: ${document.getElementById('title').value || 'No ingresado'}\n\n`;
    outputText += `Inspiración/Historia: ${document.getElementById('inspiration').value || 'No ingresado'}\n\n`;
    outputText += `Tomado desde: ${what3wordsValue}\n\n`;
    outputText += `Fecha y hora: ${document.getElementById('date-input').value || 'No ingresado'}\n\n`;
    outputText += `Mi página web:\n    🌐 https://rebrand.ly/KevinAlvaradoMPE\n\n`;
    outputText += `Otras redes sociales:\n`;
    outputText += `    Facebook: https://www.facebook.com/KevinAlvaradoMPE\n`;
    outputText += `    Telegram: https://t.me/kevinalvaradompe\n`;
    outputText += `    Instagram: https://www.instagram.com/KevinAlvaradoMPE\n`;
    outputText += `    TikTok: https://www.tiktok.com/@kevinalvaradompe\n\n`;
    outputText += `Detalles técnicos:\n`;
    outputText += `    Cámara: ${document.getElementById('device-model').value}\n`;
    outputText += `    Marca: ${document.getElementById('device-make').value}\n`;
    outputText += `    Lente: ${document.getElementById('lens-model').value}\n`;
    outputText += `    Configuración: Apertura (f/${document.getElementById('f-number').value}), Velocidad de obturación (${document.getElementById('exposure-time').value}), ISO (${document.getElementById('iso').value})\n`;
    outputText += `    Edición: ${document.getElementById('software').value}\n\n`;
    outputText += `Créditos:\n`;
    outputText += `    Modelo: ${document.getElementById('model').value || 'No ingresado'}\n`;
    outputText += `    Locación: ${document.getElementById('location').value || 'No ingresado'}\n\n`;
    outputText += `Derechos de autor:\n© ${document.getElementById('copyright').value || 'No ingresado'} ${new Date().getFullYear()}\n\n`;
    outputText += `Hashtags: ${hashtagsValue}\n`;
    
    outputDiv.textContent = outputText;
});