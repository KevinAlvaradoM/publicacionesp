// Manejar selección de imagen y extracción de metadatos
const imageInput = document.getElementById('image-input');
let allTags = {};

imageInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        EXIF.getData(file, function() {
            allTags = EXIF.getAllTags(this);
            
            // Inputs específicos
            document.getElementById('date-input').value = allTags.DateTimeOriginal || 'No disponible';
            document.getElementById('device-make').value = allTags.Make || 'No disponible';
            document.getElementById('device-model').value = allTags.Model || 'No disponible';
            document.getElementById('gps-lat').value = allTags.GPSLatitude ? allTags.GPSLatitude.join(', ') : 'No disponible';
            document.getElementById('gps-lon').value = allTags.GPSLongitude ? allTags.GPSLongitude.join(', ') : 'No disponible';
            document.getElementById('x-resolution').value = allTags.XResolution || 'No disponible';
            document.getElementById('y-resolution').value = allTags.YResolution || 'No disponible';
            document.getElementById('exposure-time').value = allTags.ExposureTime || 'No disponible';
            document.getElementById('f-number').value = allTags.FNumber || 'No disponible';
            document.getElementById('iso').value = allTags.ISOSpeedRatings || 'No disponible';
            document.getElementById('flash').value = allTags.Flash || 'No disponible';
            document.getElementById('orientation').value = allTags.Orientation || 'No disponible';
            document.getElementById('software').value = allTags.Software || 'No disponible';
            document.getElementById('file-size').value = file.size ? `${(file.size / 1024).toFixed(2)} KB` : 'No disponible';
            document.getElementById('white-balance').value = allTags.WhiteBalance || 'No disponible';
            document.getElementById('exposure-program').value = allTags.ExposureProgram || 'No disponible';
            document.getElementById('lens-model').value = allTags.LensModel || allTags.LensInfo || 'No disponible';
            
            // Generar inputs dinámicos para otros metadatos
            const dynamicContainer = document.getElementById('dynamic-metadata');
            dynamicContainer.innerHTML = '';
            Object.entries(allTags).forEach(([key, value]) => {
                if ([
                    'DateTimeOriginal', 'Make', 'Model', 'GPSLatitude', 'GPSLongitude',
                    'XResolution', 'YResolution', 'ExposureTime', 'FNumber', 'ISOSpeedRatings',
                    'Flash', 'Orientation', 'Software', 'WhiteBalance', 'ExposureProgram',
                    'LensModel', 'LensInfo'
                ].includes(key)) return;
                const div = document.createElement('div');
                div.className = 'mb-3';
                div.innerHTML = `
                    <label for="${key}-input" class="form-label">${key}:</label>
                    <input type="text" class="form-control" id="${key}-input" value="${JSON.stringify(value)}" readonly>
                `;
                dynamicContainer.appendChild(div);
            });
        });
    }
});

// Generar estructura al presionar botón
const generateBtn = document.getElementById('generate-btn');
generateBtn.addEventListener('click', () => {
    const outputDiv = document.getElementById('output');
    let outputText = '📷 **Información de la Imagen** 📷\n\n';
    
    // Procesar hashtags
    let hashtagsValue = document.getElementById('hashtags').value.trim();
    if (hashtagsValue) {
        hashtagsValue = hashtagsValue.split(/\s+/).map(word => word ? `#${word}` : '').join(' ');
    }
    
    // Construir texto formateado
    outputText += `📅 Fecha y Hora: ${document.getElementById('date-input').value}\n`;
    outputText += `📱 Marca del Dispositivo: ${document.getElementById('device-make').value}\n`;
    outputText += `📱 Modelo del Dispositivo: ${document.getElementById('device-model').value}\n`;
    outputText += `🌍 Latitud GPS: ${document.getElementById('gps-lat').value}\n`;
    outputText += `🌍 Longitud GPS: ${document.getElementById('gps-lon').value}\n`;
    outputText += `📏 Resolución X: ${document.getElementById('x-resolution').value}\n`;
    outputText += `📏 Resolución Y: ${document.getElementById('y-resolution').value}\n`;
    outputText += `⏱️ Tiempo de Exposición: ${document.getElementById('exposure-time').value}\n`;
    outputText += `🔅 Apertura (F-Number): ${document.getElementById('f-number').value}\n`;
    outputText += `📸 ISO: ${document.getElementById('iso').value}\n`;
    outputText += `⚡️ Flash: ${document.getElementById('flash').value}\n`;
    outputText += `↔️ Orientación: ${document.getElementById('orientation').value}\n`;
    outputText += `💻 Software: ${document.getElementById('software').value}\n`;
    outputText += `📁 Tamaño de Archivo: ${document.getElementById('file-size').value}\n`;
    outputText += `🌈 Balance de Blancos: ${document.getElementById('white-balance').value}\n`;
    outputText += `🎞️ Modo de Captura: ${document.getElementById('exposure-program').value}\n`;
    outputText += `🔍 Lente: ${document.getElementById('lens-model').value}\n`;
    
    // Otros metadatos
    Object.entries(allTags).forEach(([key, value]) => {
        if ([
            'DateTimeOriginal', 'Make', 'Model', 'GPSLatitude', 'GPSLongitude',
            'XResolution', 'YResolution', 'ExposureTime', 'FNumber', 'ISOSpeedRatings',
            'Flash', 'Orientation', 'Software', 'WhiteBalance', 'ExposureProgram',
            'LensModel', 'LensInfo'
        ].includes(key)) return;
        outputText += `🔎 ${key}: ${JSON.stringify(value)}\n`;
    });
    
    outputText += `\n✨ **Campos Personalizados** ✨\n`;
    outputText += `✏️ Campo Personalizado 1: ${document.getElementById('custom-field1').value || 'No ingresado'}\n`;
    outputText += `✏️ Campo Personalizado 2: ${document.getElementById('custom-field2').value || 'No ingresado'}\n`;
    outputText += `🏷️ Hashtags: ${hashtagsValue || 'No ingresado'}\n`;
    
    outputDiv.textContent = outputText;
});