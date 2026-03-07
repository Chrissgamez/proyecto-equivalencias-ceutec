const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Configurar el motor de plantillas (COMPONENTES)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 2. Middlewares (Capa de seguridad y datos)
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Servir archivos estáticos (JS front-end, CSS, Imágenes)
app.use(express.static(path.join(__dirname, 'public')));

// 4. RUTA PRINCIPAL: Carga el componente de Login
app.get('/', (req, res) => {
    res.render('login'); // Esto busca automáticamente views/login.ejs
});

app.get('/dashboard', (req, res) => {
    res.render('dashboard'); // Esto buscará views/dashboard.ejs
});

// 5. Encender el servidor
app.listen(PORT, () => {
    console.log('-------------------------------------------');
    console.log(`SERVIDOR CORRIENDO EN: http://localhost:${PORT}`);
    console.log('-------------------------------------------');
});