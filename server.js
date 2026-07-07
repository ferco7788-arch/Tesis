const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // Sirve los archivos estáticos (HTML, CSS, JS)

// Ruta al archivo datos.json
const datosPath = path.join(__dirname, 'recursos', 'datos', 'datos.json');

// ==========================================
// ENDPOINT: Obtener todos los formularios
// ==========================================
app.get('/api/formularios', (req, res) => {
    try {
        // Lee el archivo datos.json
        const datos = fs.readFileSync(datosPath, 'utf8');
        const formularios = JSON.parse(datos);
        res.json(formularios);
    } catch (error) {
        console.error('Error al leer formularios:', error);
        res.status(500).json({ error: 'Error al leer los formularios' });
    }
});

// ==========================================
// ENDPOINT: Agregar un nuevo formulario
// ==========================================
app.post('/api/formularios', (req, res) => {
    try {
        // Lee los formularios existentes
        const datos = fs.readFileSync(datosPath, 'utf8');
        let formularios = JSON.parse(datos);
        
        // Agrega el nuevo formulario
        const nuevoFormulario = req.body;
        formularios.push(nuevoFormulario);
        
        // Guarda en el archivo
        fs.writeFileSync(datosPath, JSON.stringify(formularios, null, 2));
        
        res.json({ mensaje: 'Formulario guardado correctamente', formulario: nuevoFormulario });
    } catch (error) {
        console.error('Error al guardar formulario:', error);
        res.status(500).json({ error: 'Error al guardar el formulario' });
    }
});

// ==========================================
// ENDPOINT: Eliminar un formulario
// ==========================================
app.delete('/api/formularios/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        
        // Lee los formularios existentes
        const datos = fs.readFileSync(datosPath, 'utf8');
        let formularios = JSON.parse(datos);
        
        // Filtra para eliminar el formulario con el ID especificado
        formularios = formularios.filter(form => form.id !== id);
        
        // Guarda en el archivo
        fs.writeFileSync(datosPath, JSON.stringify(formularios, null, 2));
        
        res.json({ mensaje: 'Formulario eliminado correctamente' });
    } catch (error) {
        console.error('Error al eliminar formulario:', error);
        res.status(500).json({ error: 'Error al eliminar el formulario' });
    }
});

// ==========================================
// ENDPOINT: Limpiar todos los formularios
// ==========================================
app.delete('/api/formularios', (req, res) => {
    try {
        // Escribe un array vacío en el archivo
        fs.writeFileSync(datosPath, '[]');
        
        res.json({ mensaje: 'Todos los formularios han sido eliminados' });
    } catch (error) {
        console.error('Error al limpiar formularios:', error);
        res.status(500).json({ error: 'Error al limpiar los formularios' });
    }
});

// ==========================================
// INICIAR SERVIDOR
// ==========================================
app.listen(PORT, '0.0.0.0', () => {
    console.log('=================================');
    console.log('Servidor ITSI corriendo en:');
    console.log(`Puerto: ${PORT}`);
    console.log('=================================');
    console.log('Endpoints disponibles:');
    console.log(`GET    /api/formularios - Obtener todos los formularios`);
    console.log(`POST   /api/formularios - Agregar nuevo formulario`);
    console.log(`DELETE /api/formularios/:id - Eliminar formulario`);
    console.log(`DELETE /api/formularios - Limpiar todos los formularios`);
    console.log('=================================');
});
