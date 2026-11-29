# Palabras Encadenadas

Juego web desarrollado en **React** como Trabajo Final Integrador (TFI) de la materia **Construcción de Interfaces de Usuario** (2°C 2026 - UNQ).

El objetivo es formar la cadena más larga posible de palabras válidas en español antes de que se agote el tiempo de cada turno.

## Reglas del juego

- **Inicio:** La primera palabra puede ser cualquier palabra válida en el diccionario español.
- **Encadenamiento:** A partir de la segunda palabra, cada ingreso debe comenzar con la última letra de la palabra anterior (ignorando tildes al comparar).
- **Sin repeticiones:** No se permite utilizar una palabra que ya haya sido ingresada en la misma partida.
- **Puntaje:** Cada letra de una palabra válida suma **1 punto**.
- **Temporizador:** Cada turno dura **15 segundos**. El reloj comienza al ingresar la primera palabra válida y se reinicia a 15 segundos con cada acierto. Si llega a 0, la partida finaliza.
- **Validación:** Las palabras se verifican contra la API provista por la cátedra (`https://word-api-hmlg.vercel.app`). Las palabras inválidas no suman puntos ni reinician el contador.

## Funcionalidades incluidas

- Tablero interactivo con fichas dinámicas por letra.
- Validación local instantánea (encadenamiento y duplicados) combinada con validación remota por API.
- Notificaciones claras ante palabras inexistentes, repetidas o mal encadenadas.
- Posibilidad de jugar múltiples partidas consecutivas.
- **Ranking Top 10 local:** Persistencia en `localStorage` con registro de nombre del jugador, puntaje, cantidad de palabras y fecha, junto con detección del jugador activo durante la sesión.
- Diseño *responsive* adaptado a escritorio y dispositivos móviles.

## Tecnologías utilizadas

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [Axios](https://axios-http.com/)
- [React Toastify](https://fkhadra.github.io/react-toastify/)

## Requisitos previos

- [Node.js](https://nodejs.org/) (versión 18 o superior) y `npm`.

## Descarga e instalación

1. Cloná el repositorio en tu computadora:

   ```bash
   git clone [https://github.com/](https://github.com/)<chemebulo>/unq-ui-benjamin-maldonado-trabajo-final.git
   ```

2. Ingresá a la carpeta del proyecto:

   ```bash
   cd unq-ui-benjamin-maldonado-trabajo-final
   ```

3. Instalá las dependencias:

   ```bash
   npm install
   ```

## Ejecución local

1. Iniciá el servidor de desarrollo:

   ```bash
   npm run dev
   ```

2. Abrí en tu navegador la URL local que muestra la terminal (por defecto `http://localhost:5173`).

## Estructura del proyecto

```text
src/
├── components/   # Componentes reutilizables de interfaz y tablero.
├── hooks/        # Custom hook con la lógica de partida y temporizador.
├── pages/        # Vistas principales (Juego y Top 10)
├── services/     # Cliente HTTP con Axios para validar palabras.
└── utils/        # Reglas de normalización/encadenamiento y almacenamiento local.
```