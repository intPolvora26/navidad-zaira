# Una Navidad contigo

Regalo navideño para Zaira, con Next.js. Incluye carta, seis regalos interactivos, abrazo virtual, estrella del deseo y un marco reservado para una fotografía. No hay botones de subida ni almacenamiento externo.

## 1. Desarrollo local
Requiere Node.js 22 o superior:

```bash
npm ci
```

Copia `.env.example` a `.env.local` y define ACCESS_CODE (mínimo 12 caracteres).
```bash
npm run dev
```
Abre http://localhost:3000 y escribe el código de acceso.

## 2. GitHub
Crea un repositorio privado vacío, por ejemplo `navidad-zaira`. Desde la carpeta de package.json:
```bash
git init
git add .
git commit -m "Regalo navideño para Zaira"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/navidad-zaira.git
git push -u origin main
```
No agregues .env.local.

## 3. Vercel
Importa el repositorio desde https://vercel.com/new, selecciona Next.js y define ACCESS_CODE en Environment Variables. Despliega. Comparte la URL y el código con Zaira.

## 4. Agregar la fotografía manualmente
1. Guarda tu fotografía como JPEG (recomendado: 1800 px máximo y menos de 2 MB).
2. Ponla dentro del proyecto en `recuerdos/nuestra-foto.jpg` (no dentro de public).
3. Ejecuta:
```bash
git add recuerdos/nuestra-foto.jpg
git commit -m "Agregar nuestro recuerdo de Navidad"
git push
```
Vercel vuelve a desplegar el sitio si el despliegue automático por Git está habilitado. El marco sustituye automáticamente el espacio reservado por su foto. No hay permisos de carga ni edición desde la página.

## Privacidad
El acceso normal a la página y la foto requiere un código. La foto se lee del lado del servidor y no está dentro de public. Conserva el repositorio privado, ya que la fotografía queda en el historial de Git. Las palabras del frontend pueden inspeccionarse en los archivos JavaScript compilados. La cookie de sesión dura 30 días; cambiar ACCESS_CODE invalida las sesiones anteriores.
