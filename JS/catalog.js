//----------------------------------
// Cargar catalago desde JSON
//----------------------------------
const contenedor = document.getElementById('Catalago_Grid');
const estadoCatalogo = document.getElementById('Catalago_Estado');
const filtros = [...document.querySelectorAll('.filter-btn')];
const categoriaInicial = new URLSearchParams(window.location.search).get('categoria');
let catalogoCargado = false;

function aplicarFiltro(boton) {
    filtros.forEach(filtro => {
        const activo = filtro === boton;
        filtro.classList.toggle('active', activo);
        filtro.setAttribute('aria-pressed', String(activo));
    });

    if (!catalogoCargado) return;

    const categoria = boton.dataset.categoria;
    let visibles = 0;
    for (const tarjeta of contenedor.children) {
        tarjeta.hidden = categoria !== 'all' && tarjeta.dataset.cat !== categoria;
        if (!tarjeta.hidden) visibles += 1;
    }

    estadoCatalogo.textContent = visibles ? '' : 'Por ahora no hay diseños en esta categoría.';
}

async function cargarCatalogo(){
    estadoCatalogo.textContent = 'Cargando catálogo…';

    try{
        const respuesta = await fetch('data/catalog.json');

        if(!respuesta.ok){
            throw new Error('No se pudo cargar el catalogo');
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos?.catalago)) {
            throw new Error('Formato de catálogo inválido');
        }

        const tarjetas = document.createDocumentFragment();

        //Clases CSS correspondientes a cada vista previa de invitacion
        const classPreview = {
            boda: 'Catalago_Prevista_Boda',
            xv: 'Catalago_Prevista_XV',
            cumpleaños: 'Catalago_Prevista_Cumpleaños',
            fiesta: 'Catalago_Prevista_Fiesta',
            bautizo: 'Catalago_Prevista_Bautizo',
            graduacion: 'Catalago_Prevista_Graduacion',
            corporativo: 'Catalago_Prevista_Corporativo'
        };

        //Recorrer los elementos del JSON
        datos.catalago.forEach(invitacion => {

            //Crear tarjeta para cada invitacion
            const tarjeta = document.createElement('div');
            tarjeta.className = 'Catalago_Item';
            tarjeta.dataset.cat = invitacion.categoria;

            //Vista Previa de la invitacion
            const preview = document.createElement('div');
            preview.className = classPreview[invitacion.preview] || classPreview[invitacion.categoria] || classPreview.boda;

            const vista = document.createElement('div');
            vista.className = 'Catalago_Vista';

            //Elementos decorativos de la vista previa
            const linea1 = document.createElement('div');
            linea1.className = 'Vista_Line';

            const texto1 = document.createElement('div');
            texto1.className = 'Vista_Text';
            texto1.textContent = 'Te invitamos a celebrar';

            const titulo = document.createElement('div');
            titulo.className = 'Vista_Title';
            titulo.textContent = invitacion.evento;

            const linea2 = document.createElement('div');
            linea2.className = 'Vista_Line';

            const personas = document.createElement('div');
            personas.className = 'Vista_Text';
            personas.textContent = invitacion.personas || 'Tu evento especial';

            const linea3 = document.createElement('div');
            linea3.className = 'Vista_Line';

            //Agregar elementos de la vista previa a su contenedor
            vista.append(linea1, texto1, titulo, linea2, personas, linea3);
            preview.appendChild(vista);

            //Etiqueta Popular
            if(invitacion.popular){
                const etiqueta = document.createElement('span');
                etiqueta.className = 'Tag_Popular';
                etiqueta.textContent = 'Popular';

                preview.appendChild(etiqueta);
            }

            //Etiqueta Nuevo
            if(invitacion.nuevo){
                const etiqueta = document.createElement('span');
                etiqueta.className = 'Tag_Nuevo';
                etiqueta.textContent = 'Nuevo';

                preview.appendChild(etiqueta);
            }

            //Informacion de la invitacion
            const informacion = document.createElement('div');
            informacion.className = 'Catalago_Info';

            const tipo = document.createElement('p');
            tipo.className = 'Catalago_Tipo_Evento';
            tipo.textContent = invitacion.evento;

            const nombre = document.createElement('h3');
            nombre.className = 'Catalago_Nombre';
            nombre.textContent = invitacion.nombre;

            const descripcion = document.createElement('p');
            descripcion.className = 'Catalago_Descripcion';
            descripcion.textContent = invitacion.descripcion;

            informacion.append(tipo, nombre, descripcion);

            //Construir la tarjeta completa
            tarjeta.append(preview, informacion);
            tarjetas.appendChild(tarjeta);
        });

        contenedor.replaceChildren(tarjetas);
        catalogoCargado = true;
        aplicarFiltro(filtros.find(boton => boton.classList.contains('active')));
    } catch (error) {
        console.error('Error al cargar el catálogo:', error);
        estadoCatalogo.textContent = 'No se pudo cargar el catálogo. Recarga la página para volver a intentarlo.';
    }
}

for (const boton of filtros) {
    boton.addEventListener('click', () => aplicarFiltro(boton));
}
aplicarFiltro(filtros.find(boton => boton.dataset.categoria === categoriaInicial) || filtros[0]);
cargarCatalogo();
