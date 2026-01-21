function cambiarSeccion(apartado) {
    const contenedor = document.getElementById('contenido-principal');
    
    // Efecto de desvanecimiento
    contenedor.style.opacity = 0;

    setTimeout(() => {
        if (apartado === 'historia') {
            contenedor.innerHTML = `
                <div class="card" style="border-top-color: #fb8c00;">
                    <h2 style="color: #fb8c00;">📜 Historia de Morelos</h2>
                    <p>Su nombre prehispánico era <strong>Chisda</strong> ("Cerro de la Luz"). En 1874 se erigió como municipio en honor a José María Morelos y Pavón.</p>
                    <p>Es un lugar con fuerte herencia Otomí, donde la arquitectura colonial de su parroquia destaca en el centro del municipio.</p>
                    <img src="Morelos.jpg" alt="Historia" class="img-fluid">
                    <button class="btn-volver" onclick="location.reload()">← Volver al Menú</button>
                </div>
            `;
        } 
        else if (apartado === 'clima') {
            contenedor.innerHTML = `
                <div class="card" style="border-top-color: #0288d1;">
                    <h2 style="color: #0288d1;">☁️ Clima y Entorno</h2>
                    <p>Disfruta de un clima <strong>Templado Subhúmedo</strong>. Sus bosques de pino y encino ofrecen aire puro y paisajes verdes casi todo el año.</p>
                    <p>La temperatura media ronda los 15°C, siendo un lugar fresco e ideal para la agricultura.</p>
                    <img src="clima.jpg" alt="Clima" class="img-fluid">
                    <button class="btn-volver" onclick="location.reload()">← Volver al Menú</button>
                </div>
            `;
        }
        else if (apartado === 'pueblos') {
            contenedor.innerHTML = `
                <div class="card" style="border-top-color: #7b1fa2;">
                    <h2 style="color: #7b1fa2;">🏘️ Pueblos del Municipio</h2>
                    
                    <div class="pueblo-item">
                        <h3>San Marcos Tlazalpan</h3>
                        <p><strong>Característica:</strong> Cuna de la lengua Otomí. Sus bordados y tradiciones religiosas son únicos en la región.</p>
                        <img src="sanmarcos.jpg" class="img-fluid">
                    </div>

                    <div class="pueblo-item">
                        <h3>San Lorenzo Malacota</h3>
                        <p><strong>Característica:</strong> Zona famosa a nivel nacional por su tradición de ser la "cuna de los camoteros"</p>
                        <img src="sanlorenzo.jpg" class="img-fluid">
                    </div>

                    <div class="pueblo-item">
                        <h3>San Sebastián Buenos Aires</h3>
                        <p><strong>Característica:</strong> Zona agrícola por excelencia, famosa por sus campos de maíz y tranquilidad rural.</p>
                        <img src="sansebas.jpg" class="img-fluid">
                    </div>

                    <button class="btn-volver" onclick="location.reload()">← Volver al Menú</button>
                </div>
            `;
        }
        contenedor.style.opacity = 1;
    }, 300);
}


