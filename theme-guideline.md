# Portafolio UI/UX: tokens de diseño

## Tipografía
- Fuente: Poppins (Google Fonts), pesos 300, 400, 500, 600, 700
- Import: https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap
- Escala: display 64/1.05 (600), h1 48/1.1 (600), h2 32/1.2 (600), h3 24/1.3 (500), body 16/1.6 (400), small 14/1.5 (400), caption 12/1.4 (500, letter-spacing .04em)
- Clases Tailwind de la escala: `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-body`, `text-small`, `text-caption`.

### Fuente display
- Anton (Google Fonts, `next/font/google`, peso único 400), en mayúsculas.
- Solo para el titular del hero (nombre y cargo) y los títulos de sección (h2). Nunca para párrafos, botones, navegación ni texto pequeño.
- Se aplica con la clase `heading-display`. Como Anton tiene un solo peso, junto a `text-h1`/`text-h2` hay que añadir `font-normal` para que el navegador no sintetice negrita.

## Temas
- Claro: tonos tierra (crema, arena, terracota, olivo, ocre)
- Oscuro: tonos verdes (bosque profundo, musgo, menta, lima)
- Cambiar de tema con el atributo [data-theme="dark"] en <html>, respetando prefers-color-scheme por defecto

## Variables CSS

:root {
  --font-sans: "Poppins", system-ui, sans-serif;

  /* Fondos */
  --surface:         #F6F1E9; /* crema, fondo de página */
  --surface-raised:  #EDE3D4; /* arena, tarjetas */
  --surface-sunken:  #E3D5C0; /* chips, código, hover */

  /* Bordes */
  --line:            #D4C2A6; /* divisores decorativos */
  --line-strong:     #9A8266; /* bordes de inputs y controles */

  /* Texto */
  --ink:             #2B1E16; /* espresso, texto principal */
  --ink-soft:        #5E4A3B; /* texto secundario */
  --ink-muted:       #7A6352; /* metadatos, solo sobre --surface */

  /* Marca */
  --primary:         #A64B2A; /* terracota: CTA, links */
  --primary-hover:   #8A3B1F;
  --primary-soft:    #F7E7DA; /* fondo de badges/tags */
  --on-primary:      #FFF8F0; /* texto sobre --primary */
  --secondary:       #5F6B3F; /* olivo */
  --accent:          #7E5F27; /* ocre */

  /* Estados */
  --success:         #4A6B3A;
  --warning:         #8A5A12;
  --error:           #A8322D;

  --focus-ring: 0 0 0 2px var(--surface), 0 0 0 4px var(--primary);
}

[data-theme="dark"] {
  --surface:         #0E1712; /* verde bosque profundo */
  --surface-raised:  #15221A;
  --surface-sunken:  #1C2E24;

  --line:            #2B4235;
  --line-strong:     #53735F;

  --ink:             #E4EEE6;
  --ink-soft:        #A8BDAE;
  --ink-muted:       #7F9887;

  --primary:         #5ECF94; /* menta */
  --primary-hover:   #86E0B0;
  --primary-soft:    #183A29;
  --on-primary:      #0B1A12;
  --secondary:       #47A074; /* musgo */
  --accent:          #C5E07A; /* lima */

  --success:         #7BD389;
  --warning:         #E6C15A;
  --error:           #F08A7E;
}

## Reglas de uso
- --primary se usa una sola vez por vista para la acción principal (por ejemplo "Ver proyectos" o "Contactar").
- El texto sobre --primary siempre va en --on-primary, nunca en blanco fijo.
- --ink-muted solo va sobre --surface. Sobre tarjetas usa --ink-soft.
- --line es decorativo. Los bordes de inputs y botones secundarios van con --line-strong.
- --accent es para detalles (subrayados, íconos, números destacados), no para bloques de texto largos.
- Transición de tema: background-color y color en 200ms ease.
- Radios: 6px (inputs), 12px (tarjetas), 999px (tags). Espaciado en múltiplos de 8px.

## Patrones (app/globals.css)
Combinaciones de tokens listas para usar. Las utilidades de Tailwind escritas al lado ganan (por ejemplo `btn btn-secondary h-10 px-4`).

| Clase | Qué hace | Uso |
| --- | --- | --- |
| `btn` | Base de botón: 48px de alto, radio de 6px, texto de 14px en 600 | Siempre junto a una variante |
| `btn-primary` | Fondo `--primary`, texto `--on-primary`, hover `--primary-hover` | Una sola vez por vista |
| `btn-secondary` | Borde `--line-strong`, texto `--ink`, hover `--surface-sunken` | El resto de las acciones |
| `card` | Fondo `--surface-raised`, borde `--line`, radio de 12px | Tarjetas. Dentro, el texto secundario va en `--ink-soft` |
| `tag` | Fondo `--primary-soft`, radio de 999px, caption | Tecnologías y etiquetas |
| `neon` | Borde y brillo a partir de `--neon` (por defecto `--primary`). Más intenso en oscuro y al hacer hover o tener foco | Cards de habilidades |
| `reveal` | Aparece con fade y desplazamiento al entrar en pantalla, una sola vez. Solo se oculta si hay JS; con reduced motion o al imprimir se ve sin animación | Hijos de `<RevealList>` |
| `grain` | Textura de ruido tipo papel (`::before`), con opacidad `--grain-opacity` | Fondos de sección (crea su propio contexto de apilamiento) |
| `heading-display` | Anton, mayúsculas, peso 400 | Ver "Fuente display" |

### Colores neón de las cards de habilidades
Un color distinto por card, en este orden (claro / oscuro):

1. `--skill-1`: terracota / menta (`#A64B2A` / `#5ECF94`)
2. `--skill-2`: petróleo / lavanda (`#1F7378` / `#B79CF5`)
3. `--skill-3`: mostaza / lima (`#A87608` / `#D3E56A`)
4. `--skill-4`: ciruela / ámbar (`#6F3F7D` / `#F2AC4E`)
5. `--skill-5`: olivo / cielo (`#5F6B2F` / `#5FB9EE`)
6. `--skill-6`: azul / coral (`#36609A` / `#F4806F`)
7. `--skill-7`: frambuesa / rosa (`#B83A63` / `#F08FC8`)

Solo se usan en los bordes y el brillo, no en texto.

Para otro elemento: `className="card neon"` con `style={{ "--neon": "var(--secondary)" }}`.

### Clases de color de Tailwind
Cada token tiene su clase: `bg-surface`, `bg-surface-raised`, `bg-surface-sunken`, `border-line`, `border-line-strong`, `text-ink`, `text-ink-soft`, `text-ink-muted`, `bg-primary`, `hover:bg-primary-hover`, `bg-primary-soft`, `text-on-primary`, `text-secondary`, `text-accent`, `text-success`, `text-warning` y `text-error`. La opacidad también funciona (`bg-surface/75`).
