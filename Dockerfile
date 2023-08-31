# Selecciona una imagen base con Node.js
FROM node:18.16.0-alpine3.18

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia el archivo 'package.json' y 'package-lock.json' (si está disponible)
COPY package*.json ./

# Instala las dependencias del proyecto
RUN npm install

# Copia el resto de los archivos del proyecto
COPY . .

# Compila el código TypeScript a JavaScript
RUN npm run build

# Comando para ejecutar la aplicación
CMD [ "node", "dist/app.js" ]  # Asume que tu punto de entrada está en 'dist/index.js' después de compilar