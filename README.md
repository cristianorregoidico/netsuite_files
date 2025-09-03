# Descargador de Archivos del File Cabinet de NetSuite

Este script descarga un archivo del File Cabinet de NetSuite usando la API SOAP, decodifica su contenido en base64 y lo guarda en la carpeta `downloads`.

## Características
- Autenticación con NetSuite usando OAuth 1.0.
- Envía una solicitud SOAP para obtener un archivo por su `internalId`.
- Decodifica el contenido del archivo desde base64 y lo guarda localmente.

## Requisitos previos
- Node.js (recomendado v18 o superior)
- Acceso a tu cuenta de NetSuite y credenciales API válidas

## Instalación

1. Clona este repositorio o copia los archivos del script a tu directorio de proyecto.
2. Instala las dependencias necesarias:

```bash
pnpm install
```

Si usas npm:
```bash
npm install
```

## Dependencias
- axios
- xml2js

Estas están listadas en `package.json` y se instalarán con el comando anterior.

## Uso

1. Edita las credenciales en `file_cabinet/download.js` si es necesario (consumerKey, consumerSecret, tokenId, tokenSecret, account).
2. Ejecuta el script con Node.js:

```bash
node file_cabinet/download.js
```

El script descargará el archivo con el `internalId` especificado (por defecto: 40231618) y lo guardará en la carpeta `downloads`.

## Personalización
- Para descargar un archivo diferente, cambia el argumento en la última línea de `download.js`:
  ```js
  await downloadFilesNetsuit(TU_FILE_INTERNAL_ID)
  ```

## Notas
- Asegúrate de que tu cuenta de NetSuite y credenciales tengan los permisos necesarios.
- El script creará la carpeta `downloads` si no existe.

## Licencia
MIT
