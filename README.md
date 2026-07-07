# Proyecto ITSI - Bachillerato Técnico Vocacional

Página web para el Bachillerato Técnico Vocacional en Infraestructura Tecnológica y Servicios Informáticos (ITSI) con sistema de formularios y backend para persistencia de datos en **Replit**.

## 🌐 Hosting en Replit

Este proyecto está configurado para funcionar en **Replit**, lo que permite:
- ✅ Acceso desde cualquier dispositivo con internet
- ✅ Múltiples usuarios pueden llenar formularios simultáneamente
- ✅ Los datos se guardan en tiempo real
- ✅ Hosting gratuito
- ✅ Sin necesidad de configurar servidores locales

## 📋 Cómo Subir a Replit

### Paso 1: Crear cuenta en Replit
1. Ve a [replit.com](https://replit.com)
2. Crea una cuenta gratuita
3. Haz clic en "Create Repl"

### Paso 2: Crear un nuevo Repl
1. Selecciona "Node.js" como template
2. Dale un nombre (ej: "itsi-proyecto")
3. Haz clic en "Create Repl"

### Paso 3: Subir los archivos
1. En el panel izquierdo, verás la estructura de archivos
2. Sube todos los archivos de tu proyecto:
   - `index.html`
   - `formularios.html`
   - `server.js`
   - `package.json`
   - `.replit`
   - `recursos/datos/datos.json`
   - `recursos/imagen1.jpeg`
   - `recursos/imagen2.jpeg`
   - `recursos/imagen3.jpeg`

**Para subir archivos:**
- Arrastra los archivos desde tu computadora al panel de Replit
- O haz clic en "Upload File" en el panel izquierdo

### Paso 4: Instalar dependencias
1. En la terminal de Replit (panel inferior), ejecuta:
```bash
npm install
```

### Paso 5: Iniciar el servidor
1. Haz clic en el botón verde "Run" en la parte superior
2. El servidor se iniciará automáticamente
3. Verás la URL de tu proyecto (ej: `https://itsi-proyecto.tu-usuario.replit.co`)

### Paso 6: Compartir el proyecto
1. Haz clic en "Share" en la esquina superior derecha
2. Copia la URL del proyecto
3. Compártela con cualquier persona para que pueda acceder

## 🔐 Credenciales de Acceso

Para acceder a la sección de formularios:
- **Usuario:** `Admin`
- **Contraseña:** `DocentesItsi`

## 📁 Estructura del Proyecto

```
proyecto Itsi/
├── index.html              # Página principal con formulario
├── formularios.html        # Página para ver formularios recibidos
├── server.js               # Servidor backend con Node.js
├── package.json            # Configuración de dependencias
├── .replit                 # Configuración de Replit
├── README.md               # Este archivo
└── recursos/
    ├── datos/
    │   └── datos.json      # Archivo donde se guardan los formularios
    ├── imagen1.jpeg
    ├── imagen2.jpeg
    └── imagen3.jpeg
```

## 🌐 Endpoints de la API

El servidor backend proporciona los siguientes endpoints:

### Obtener todos los formularios
```http
GET /api/formularios
```

### Agregar un nuevo formulario
```http
POST /api/formularios
Content-Type: application/json

{
  "id": 1234567890,
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "telefono": "1234567890",
  "fecha": "2024-01-01",
  "mensaje": "Mensaje opcional",
  "fechaRegistro": "01/01/2024, 12:00:00"
}
```

### Eliminar un formulario específico
```http
DELETE /api/formularios/:id
```

### Eliminar todos los formularios
```http
DELETE /api/formularios
```

## 📝 Uso de la Aplicación

### 1. Acceder a la página principal
Abre la URL de tu Replit (ej: `https://itsi-proyecto.tu-usuario.replit.co/index.html`)

### 2. Llenar el formulario
- Completa el formulario de solicitud de cita
- Los datos se guardarán automáticamente en `recursos/datos/datos.json`
- Cualquier persona con la URL puede llenar formularios

### 3. Ver los formularios recibidos
- Haz clic en "Formularios" en el navbar
- Ingresa las credenciales de acceso
- Verás la tabla con todos los formularios recibidos en tiempo real

### 4. Gestionar formularios
- Puedes eliminar formularios individuales
- Puedes limpiar todos los formularios
- Los cambios se reflejan inmediatamente para todos los usuarios

## 🎨 Paleta de Colores

Los colores utilizados corresponden al logo ITSI:
- **Azul oscuro:** `#1a237e`
- **Azul claro:** `#0d47a1`
- **Amarillo:** `#FFD700`
- **Plateado:** `#C0C0C0`
- **Rojo:** `#DC143C`
- **Blanco:** `#FFFFFF`

## 🔧 Solución de Problemas

### El servidor no inicia en Replit
- Asegúrate de haber ejecutado `npm install`
- Verifica que `package.json` y `server.js` estén subidos
- Revisa la consola de Replit para errores

### Error al guardar formularios
- Asegúrate de que el servidor esté corriendo (botón "Run")
- Verifica que `recursos/datos/datos.json` exista
- Revisa la consola del navegador para errores

### No se pueden ver los formularios
- Verifica que el servidor esté corriendo
- Asegúrate de haber iniciado sesión con las credenciales correctas
- Recarga la página

### Los datos no se guardan entre sesiones
- En Replit, los datos se guardan en el almacenamiento del Repl
- Si el Repl se reinicia, los datos pueden perderse (limitación del plan gratuito)
- Para persistencia permanente, considera usar una base de datos real

## ⚠️ Limitaciones del Plan Gratuito de Replit

- **Almacenamiento:** Los archivos pueden perderse si el Repl está inactivo por mucho tiempo
- **Sleep Mode:** El servidor se "duerme" después de un período de inactividad (aprox. 15 minutos)
- **Tiempo de inicio:** Puede tomar unos segundos despertar el servidor
- **Concurrentes:** Límite en el número de usuarios simultáneos

**Para producción**, considera:
- Plan de pago de Replit
- Otras plataformas como Render, Railway, o Vercel con backend separado

## 📱 Acceso Múltiple

Con Replit, **múltiples dispositivos pueden acceder simultáneamente**:
- Comparte la URL del proyecto
- Cualquier persona puede llenar formularios
- Los datos se actualizan en tiempo real
- No hay límite de dispositivos (dentro de los límites del plan gratuito)

## 👨‍🎓 Para Estudiantes

Este proyecto está diseñado para ser sencillo y entendible:
- Código comentado y segmentado
- Usa Bootstrap 5 para el diseño
- Backend simple con Node.js y Express
- Ideal para proyectos escolares de bachillerato
- Hosting gratuito en Replit

## 🚀 Ventajas de Usar Replit

- **Sin configuración:** No necesitas instalar nada en tu computadora
- **Acceso desde cualquier lugar:** Solo necesitas un navegador
- **Colaboración:** Múltiples personas pueden trabajar en el proyecto
- **Gratis:** El plan gratuito es suficiente para proyectos escolares
- **IDE integrado:** Puedes editar el código directamente en el navegador

## 📞 Contacto

- **Institución:** C.E. INSA
- **Programa:** Bachillerato Técnico Vocacional en Infraestructura Tecnológica y Servicios Informáticos (ITSI)

---

© 2024 ITSI - Todos los derechos reservados
