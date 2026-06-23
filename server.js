const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Conexión NoSQL en la Nube
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("🏎️  [NEO-DRIVE API] Conexión establecida con MongoDB Atlas"))
  .catch(err => console.error("❌ Error Crítico NoSQL:", err));

// Esquema de Datos optimizado según las especificaciones multimedia de la práctica
const AutoSchema = new mongoose.Schema({
  marca: { type: String, required: true },
  modelo: { type: String, required: true },
  anio: { type: Number, required: true },
  precio: { type: Number, required: true },
  tipo: { type: String, required: true }, // Deportivo, SUV, Hiperauto, Eléctrico
  imagen: { type: String, default: "" },  // URL Multimedia Optimizada
  descripcion: { type: String, required: true }
});

const Auto = mongoose.model('Auto', AutoSchema);

// === RUTAS DEL SISTEMA (CRUD MULTIMEDIA COMPLETO) ===

// 1. READ (GET) - Obtener catálogo
app.get('/autos', async (req, res) => {
  try {
    const autos = await Auto.find();
    res.json(autos);
  } catch (err) {
    res.status(500).json({ error: "Fallo al leer la base de datos." });
  }
});

// 2. CREATE (POST) - Insertar auto
app.post('/autos', async (req, res) => {
  try {
    const nuevoAuto = new Auto(req.body);
    await nuevoAuto.save();
    res.status(201).json({ mensaje: "Auto agregado con éxito", nuevoAuto });
  } catch (err) {
    res.status(400).json({ error: "Error en la estructura de los datos." });
  }
});

// 3. UPDATE (PUT) - Modificar auto por ID
app.put('/autos/:id', async (req, res) => {
  try {
    const actualizado = await Auto.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ mensaje: "Registro de auto actualizado", actualizado });
  } catch (err) {
    res.status(400).json({ error: "No se pudo actualizar el registro." });
  }
});

// 4. DELETE (DELETE) - Eliminar auto por ID
app.delete('/autos/:id', async (req, res) => {
  try {
    await Auto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Auto eliminado del sistema correctamente." });
  } catch (err) {
    res.status(500).json({ error: "No se pudo remover el registro." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor Hyper-Sport activo en puerto ${PORT}`));