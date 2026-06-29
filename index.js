const express = require('express');
const app = express();

app.use(express.json());

// ------------------------------------------------------------
// Datos en memoria (sin base de datos)
// ------------------------------------------------------------
let usuarios = [
  { id: 1, usuario: 'admin',    password: 'admin123',  rol: 'administrador' },
  { id: 2, usuario: 'jperez',   password: 'pass456',   rol: 'editor'        },
  { id: 3, usuario: 'mgarcia',  password: 'qwerty789', rol: 'lector'        },
];

let siguienteId = 4;

// ------------------------------------------------------------
// GET /usuarios  ->  devuelve todos los usuarios
// ------------------------------------------------------------
app.get('/usuarios', (req, res) => {
  res.json(usuarios);
});

// ------------------------------------------------------------
// GET /usuarios/:id  ->  devuelve un usuario por id
// ------------------------------------------------------------
app.get('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const usuario = usuarios.find(u => u.id === id);

  if (!usuario) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  res.json(usuario);
});

// ------------------------------------------------------------
// POST /usuarios  ->  crea un nuevo usuario
// ------------------------------------------------------------
app.post('/usuarios', (req, res) => {
  const { usuario, password, rol } = req.body;

  if (!usuario || !password || !rol) {
    return res.status(400).json({ mensaje: 'Faltan campos: usuario, password, rol' });
  }

  const nuevo = { id: siguienteId++, usuario, password, rol };
  usuarios.push(nuevo);

  res.status(201).json(nuevo);
});

// ------------------------------------------------------------
// PUT /usuarios/:id  ->  actualiza un usuario existente
// ------------------------------------------------------------
app.put('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const indice = usuarios.findIndex(u => u.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  const { usuario, password, rol } = req.body;

  if (usuario)  usuarios[indice].usuario  = usuario;
  if (password) usuarios[indice].password = password;
  if (rol)      usuarios[indice].rol      = rol;

  res.json(usuarios[indice]);
});

// ------------------------------------------------------------
// DELETE /usuarios/:id  ->  elimina un usuario
// ------------------------------------------------------------
app.delete('/usuarios/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const indice = usuarios.findIndex(u => u.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensaje: 'Usuario no encontrado' });
  }

  const eliminado = usuarios.splice(indice, 1)[0];
  res.json({ mensaje: 'Usuario eliminado', usuario: eliminado });
});

// ------------------------------------------------------------
// Arranque del servidor
// ------------------------------------------------------------
const PUERTO = process.env.PORT || 3000;
app.listen(PUERTO, '0.0.0.0', () => {
  console.log(`Servidor corriendo en http://0.0.0.0:${PUERTO}`);
});
