# SISTutorias Backend API

## Descripción
Backend para el proyecto de SISTutorías, desarrollado con NodeJS y Express, se utiliza una base de datos PostgreSQL alojada en un contenedor en la nube, la documentación de la API se encuentra en la ruta `/api-docs`

## Tecnologías
- Typescript
- NodeJS
- Express
- PostgreSQL
- Sequelize
- JWT

## Requerimientos
- NodeJS 18.16.0
- VSCode (opcional)
- .env (archivo de configuración) 
  - El archivo .env debe contener las variables de entorno necesarias para la ejecución del proyecto, puedes encontrar un ejemplo en el archivo .env.example

## Instalación
1. Clonar el repositorio
2. Instalar las dependencias con `npm install`
3. La base de datos se encuentra en un contenedor en la nube para el desarrollo, por lo que no es necesario instalarla localmente

***Las credenciales de la base de datos se encuentran dentro de la carpeta `config/config.json`, pueden utilizar cualquier cliente de PostgreSQL para conectarse a la base de datos**
<br>

***Los scripts de la base de datos se encuentran en la carpeta `database`, asegurense de actualizarlos para que coincidan con la base de datos que se encuentra en la nube**

## Ejecución
1. Ejecutar el comando `npm run dev` para iniciar el servidor en modo desarrollo
2. El servidor se ejecutará en el puerto 3001, puedes cambiarlo en el archivo .env si lo deseas
3. Para acceder a la documentación de la API, ingresa a la ruta `/api-docs`