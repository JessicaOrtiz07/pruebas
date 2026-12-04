# INELEC · Sitio web

Sitio estático en HTML, CSS y JavaScript, sin compilación. Funciona en GitHub Pages tal cual y se puede llevar a WordPress.

## Estructura

```
inelec/
├── index.html               Inicio
├── quienes.html             Quiénes somos
├── calidad.html             Calidad y continuidad de la energía
├── climatizacion.html       Climatización
├── seguridad.html           Seguridad
├── telecomunicaciones.html  Telecomunicaciones
├── servicios.html           Servicios técnicos
├── descontaminacion.html    Descontaminación a cámara plena y plenum
└── assets/
    ├── css/styles.css       Todos los estilos (incluye la animación de las tarjetas)
    ├── js/main.js           Menú móvil y formulario de contacto
    └── images/
        ├── logo/            logo-inelec.png
        ├── backgrounds/     equipo-inelec.jpg (banner principal)
        ├── servicios/       Fotos de cada área de servicio
        └── iconos/          Íconos naranjas de cada área
```

## Animación de las tarjetas (Infraestructura y servicios)

Al pasar el mouse (o navegar con el teclado) sobre una tarjeta:
la tarjeta se eleva, la foto hace zoom y se tiñe de naranja, la línea naranja inclinada se engrosa,
aparece la etiqueta "Ver más", el ícono rebota, el título cambia a naranja y la flecha se rellena.
Es **solo CSS** (bloque "Animación de las tarjetas de soluciones" en `styles.css`), así que funciona
igual dentro de WordPress. Se desactiva si el usuario tiene activada la reducción de movimiento.

## Cómo pasarlo a WordPress / Elementor

1. **Imágenes:** sube `assets/images/` a *Medios* (o por FTP a `wp-content/uploads/inelec/`, respetando las carpetas).
2. **CSS:** copia `assets/css/styles.css` en *Apariencia → Personalizar → CSS adicional* (o en un plugin como WPCode).
   Cambia las rutas `../images/...` del CSS por la URL donde quedaron las imágenes,
   por ejemplo `/wp-content/uploads/inelec/backgrounds/equipo-inelec.jpg`.
3. **Tipografía:** la sección "Más de 20 años" usa Montserrat. Agrega en el `<head>` (WPCode → Header):
   `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&display=swap">`
   o actívala en Elementor → Fuentes.
4. **Contenido:** en Elementor usa un widget *HTML* por sección y pega el bloque `<section>…</section>` correspondiente
   de `index.html`. Reemplaza `assets/images/...` por la URL de cada imagen en Medios.
5. **JavaScript:** pega `assets/js/main.js` en WPCode (Footer) dentro de `<script>…</script>`.
   Si el tema ya tiene su propio menú, solo necesitas la parte del formulario.
6. **Formulario:** en el sitio estático abre el correo del visitante dirigido a ventas@inelecsoluciones.com.mx.
   En WordPress puedes sustituirlo por un formulario de Contact Form 7, WPForms o Elementor Pro
   y copiarle las clases `ct-form` para conservar el diseño.

## Pendientes

- Enlaces de Facebook y LinkedIn: hoy abren una búsqueda de "INELEC Soluciones". Sustituye las URL en
  `index.html` y en las demás páginas (sección "Síguenos en nuestras redes") por la dirección real de cada perfil.
- Las fotos de UNAM, Rolex y SFP se cargan desde inelecsoluciones.com.mx.
