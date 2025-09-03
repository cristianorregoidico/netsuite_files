import axios from 'axios';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import xml2js from 'xml2js';

/**
 * Descarga un archivo de NetSuite File Cabinet usando SOAP API,
 * decodifica su contenido base64 y lo guarda en la carpeta 'downloads'.
 * 
 * @param {number|string} fileInternalId - El internalId del archivo en NetSuite.
 */
export const downloadFilesNetsuit =  async(fileInternalId)=>{
  try {
      // URL del endpoint SOAP de NetSuite
      const url = 'https://3682444-sb1.suitetalk.api.netsuite.com/services/NetSuitePort_2023_2'

      // Credenciales y claves para autenticación OAuth
      const consumerKey =``
      const consumerSecret =``
      const tokenId =``
      const tokenSecret =``
      const account = ""; 
      const timestamp = Math.floor(new Date().getTime() / 1000).toString()
      const nonce = crypto.randomBytes(5).toString('hex');

      // Construcción de la firma para autenticación
      const baseString = `${account}&${consumerKey}&${tokenId}&${nonce}&${timestamp}`
      const key = `${consumerSecret}&${tokenSecret}`
      const sha256 = crypto.createHash('sha256').update(key).digest();
      const hmac = crypto.createHmac('sha256', sha256).update(baseString).digest();
      const signature = hmac.toString('base64');
      
      // Payload SOAP para solicitar el archivo
      const payload = `
    <soapenv:Envelope 
        xmlns:xsd='http://www.w3.org/2001/XMLSchema'
        xmlns:xsi='http://www.w3.org/2001/XMLSchema-instance'
        xmlns:soapenv='http://schemas.xmlsoap.org/soap/envelope/'
        xmlns:platformCore='urn:core_2023_2.platform.webservices.netsuite.com'
        xmlns:platformMsgs='urn:messages_2023_2.platform.webservices.netsuite.com'>
    
        <soapenv:Header>
            <tokenPassport>
                <account>${account}</account>
                <consumerKey>${consumerKey}</consumerKey>
                <token>${tokenId}</token>
                <nonce>${nonce}</nonce>
                <timestamp>${timestamp}</timestamp>
                <signature algorithm="HMAC-SHA256">${signature}</signature>
            </tokenPassport>
        </soapenv:Header>

        <soapenv:Body>
            <get xsi:type='platformMsgs:GetRequest'>
                <baseRef xsi:type='platformCore:RecordRef' internalId='${fileInternalId}' type='file'/>
            </get>
        </soapenv:Body>
    </soapenv:Envelope>
`;

        // Encabezados para la petición SOAP
        const headers = {
            'SOAPaction': 'get',
            'Content-Type': 'text/xml'
        };

        // Realiza la petición al endpoint de NetSuite
        const response = await axios.post(url, payload, { headers });
        const xmlResponse = response.data
        const parser = new xml2js.Parser();

        // Parsear el XML y extraer el nombre y contenido del archivo
        await parser.parseString(xmlResponse, async (err, result) => {
          if (err) {
            console.error("Error al parsear el XML:", err);
          } else {
            // Extraer el nombre del archivo desde el XML
            const fileName = result['soapenv:Envelope']['soapenv:Body'][0]['getResponse'][0]['platformMsgs:readResponse'][0]['platformMsgs:record'][0]['docFileCab:name'][0];
            console.log('Nombre del archivo:', fileName);

            // Extraer el contenido del archivo (base64)
            const fileContentBase64 = result['soapenv:Envelope']['soapenv:Body'][0]['getResponse'][0]['platformMsgs:readResponse'][0]['platformMsgs:record'][0]['docFileCab:content'][0];

            // Asegura que la carpeta 'downloads' exista
            const downloadsDir = path.resolve(process.cwd(), 'downloads');
            if (!fs.existsSync(downloadsDir)) {
              fs.mkdirSync(downloadsDir, { recursive: true });
            }

            // Construye la ruta completa y guarda el archivo decodificado
            const filePath = path.join(downloadsDir, fileName);
            fs.writeFileSync(filePath, Buffer.from(fileContentBase64, 'base64'));
            console.log(`Archivo guardado en: ${filePath}`);
          }
        });
      
    } catch (error) {  
      console.error("Error en downloadFilesNetsuit: ", error);
      // Aquí podrías manejar archivos no migrados si lo necesitas
      throw error;
    }
}

// Ejemplo de uso: descarga el archivo
await downloadFilesNetsuit(40231618)