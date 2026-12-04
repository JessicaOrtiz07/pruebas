/* INELEC · Scripts de la página */
(function () {
  // Menú móvil: abre y cierra la navegación
  var menu = document.querySelector('.menu');
  var nav = document.querySelector('.nav');
  if (menu && nav) {
    menu.addEventListener('click', function () {
      var abierto = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
    });
  }
})();

/* Formulario de contacto: abre el correo del usuario con los datos capturados
   (el sitio es estático y no tiene servidor que procese el envío). */
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = form.querySelector('.form-msg');
    var nombre = form.nombre.value.trim(), correo = form.correo.value.trim(), mensaje = form.mensaje.value.trim();
    if (!nombre || !correo || !mensaje) { msg.textContent = 'Completa nombre, correo electrónico y mensaje.'; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(correo)) { msg.textContent = 'Revisa el correo electrónico.'; return; }
    var body = 'Nombre: ' + nombre + '\nCorreo: ' + correo + '\n\n' + mensaje;
    window.location.href = 'mailto:ventas@inelecsoluciones.com.mx?subject=' +
      encodeURIComponent('Solicitud de información - ' + nombre) + '&body=' + encodeURIComponent(body);
    msg.textContent = 'Abriendo tu aplicación de correo…';
  });
})();
