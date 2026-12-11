// Animar únicamente cuando el navegador puede observar la visibilidad.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.remove('animacion-pendiente');
        observer.unobserve(target);
      }
    });
  });

  document.querySelectorAll('.fade-in').forEach(element => {
    element.classList.add('animacion-pendiente');
    observer.observe(element);
  });
}

const formulario = document.querySelector('#Cotizacion');
const contactoWhatsApp = document.querySelector('#Contacto_WhatsApp');

if (formulario && contactoWhatsApp) {
  const parametros = new URLSearchParams(window.location.search);
  if (parametros.get('evento') === 'boda') {
    formulario.elements.namedItem('evento').value = 'Boda';
  }

  formulario.querySelector('button[type=submit]').disabled = false;
  formulario.addEventListener('submit', event => {
    event.preventDefault();

    const campos = new FormData(formulario);
    const nombre = campos.get('nombre').trim() || 'Sin nombre';
    const telefono = campos.get('telefono').trim() || 'No indicado';
    const tipo = campos.get('evento') || 'No seleccionado';
    const fecha = campos.get('fecha') || 'No indicada';
    const presupuesto = campos.get('presupuesto') || 'No indicado';
    const mensaje = campos.get('mensaje').trim() || 'Sin mensaje';

    const destino = new URL(contactoWhatsApp.href);
    destino.searchParams.set('text', [
      '¡Hola! Solicito una cotización.',
      '',
      `Nombre: ${nombre}`,
      `Teléfono: ${telefono}`,
      `Evento: ${tipo}`,
      `Fecha: ${fecha}`,
      `Presupuesto: ${presupuesto}`,
      `Detalles: ${mensaje}`
    ].join('\n'));

    window.open(destino.href, '_blank', 'noopener,noreferrer');
  });
}
