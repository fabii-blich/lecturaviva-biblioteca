const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "database.json");

app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname, "public")));

// Datos iniciales por defecto si aún no existe database.json
const defaultDB = {
  clientes: [
    {
      id_cliente: 1,
      codigo_cliente: "CLI-0001",
      nombres: "Sofía Elena",
      apellidos: "Paredes Quispe",
      dni: "74829104",
      telefono: "987654321",
      correo: "sofia@correo.com",
      departamento: "Lima",
      provincia: "Lima Metropolitana",
      distrito: "Miraflores",
      direccion: "Av. Larco 450, Dpto 302",
      password: "123456"
    }
  ],
  empleados: [
    {
      id_empleado: 1,
      codigo_admin: "ADM-001",
      usuario: "admin_biblio",
      nombres: "Carlos Alberto",
      apellidos: "Mendoza Ruiz",
      dni: "41258963",
      telefono: "999888777",
      correo: "admin@lecturaviva.pe",
      direccion: "Av. Abancay 450, Lima",
      password: "admin123"
    }
  ],
  libros: [],
  reservas: [],
  prestamos: [],
  renovaciones: [],
  sanciones: []
};

function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultDB, null, 2), "utf8");
    return JSON.parse(JSON.stringify(defaultDB));
  }
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch (err) {
    return JSON.parse(JSON.stringify(defaultDB));
  }
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
}

// ================= RUTAS API DE LA BASE DE DATOS EN NODE =================

// Obtener toda la base de datos (Clientes, Empleados, Libros, Reservas, Préstamos, Renovaciones, Sanciones)
app.get("/api/db", (req, res) => {
  res.json(readDB());
});

// Guardar/sincronizar toda la base de datos desde la app
app.post("/api/db", (req, res) => {
  const newData = req.body;
  if (!newData || typeof newData !== "object") {
    return res.status(400).json({ error: "Datos inválidos" });
  }
  writeDB(newData);
  res.json({ ok: true, message: "Base de datos guardada en Node.js" });
});

// Reiniciar base de datos a valores iniciales (útil para demostraciones)
app.post("/api/db/reset", (req, res) => {
  writeDB(defaultDB);
  res.json({ ok: true, db: defaultDB });
});

// Cualquier otra ruta devuelve el frontend
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`✅ Servidor y Base de Datos LecturaViva activos en http://localhost:${PORT}`);
});