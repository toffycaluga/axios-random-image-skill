# Axios Random Image

Proyecto desarrollado como parte del curso MERN de Skillnest para practicar el consumo de APIs en React utilizando Axios.

La aplicación muestra una imagen aleatoria obtenida desde una API externa. Al presionar el botón, se realiza una nueva solicitud HTTP y la imagen se actualiza dinámicamente.

## Objetivos de la actividad

- Realizar solicitudes HTTP utilizando Axios.
- Consumir información desde una API externa.
- Utilizar componentes funcionales en React.
- Administrar el estado con `useState`.
- Ejecutar una solicitud inicial con `useEffect`.
- Manejar eventos mediante el botón.
- Mostrar estados de carga y mensajes de error.
- Separar la lógica de consumo de la API de los componentes visuales.

## Funcionalidades

- Carga automática de una imagen al abrir la aplicación.
- Botón para obtener una nueva imagen aleatoria.
- Indicador de carga mientras se realiza la solicitud.
- Botón deshabilitado durante la carga.
- Mensaje de error si la solicitud falla.
- Visualización del autor de la fotografía.
- Diseño adaptable a diferentes tamaños de pantalla.

## Tecnologías utilizadas

- React
- JavaScript
- Vite
- Axios
- CSS
- Lorem Picsum API

## Componentes principales

### `App`

Administra el estado general de la aplicación, realiza la carga inicial y controla los estados de imagen, carga y error.

### `RandomImageCard`

Se encarga de mostrar la imagen obtenida desde la API y la información de su autor.

### `FetchImageButton`

Muestra el botón que permite solicitar una nueva imagen y refleja el estado de carga.

## Aprendizajes aplicados

En este proyecto se reforzó el uso de solicitudes asíncronas con `async/await`, el manejo de respuestas y errores mediante `try`, `catch` y `finally`, y la actualización dinámica de la interfaz utilizando el estado de React.

También se aplicó una separación de responsabilidades, dejando el consumo de la API dentro de un servicio independiente y la presentación de la interfaz dentro de componentes reutilizables.

⌨️ con ❤️ por [Abraham Lillo](https://github.com/toffycaluga)