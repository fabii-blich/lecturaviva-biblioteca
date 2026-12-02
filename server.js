const express = require("express");
const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "database.json");

app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname, "public")));

// Conexión a Neon PostgreSQL (usa DATABASE_URL en Render)
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false }
    })
  : null;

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

function readLocalDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultDB, null, 2), "utf8");
    return JSON.parse(JSON.stringify(defaultDB));
  }
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  } catch {
    return JSON.parse(JSON.stringify(defaultDB));
  }
}

function writeLocalDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
}

// ================= HELPERS PARA JERARQUÍAS RELACIONALES EN NEON =================

const MESES_ES = [
  "", "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
];

function formatDateISO(val) {
  if (!val) return "2026-12-01";
  if (val instanceof Date) return val.toISOString().split("T")[0];
  return String(val).split("T")[0];
}

async function getOrCreateDiaId(client, fechaStr) {
  const clean = formatDateISO(fechaStr);
  const parts = clean.split("-");
  const anioNum = parseInt(parts[0], 10) || 2026;
  const mesNum = parseInt(parts[1], 10) || 12;
  const diaNum = parseInt(parts[2], 10) || 1;
  const nombreMes = MESES_ES[mesNum] || "Diciembre";

  let rAnio = await client.query("SELECT id_anio FROM ANIO WHERE anio = $1", [anioNum]);
  let idAnio = rAnio.rows[0]?.id_anio;
  if (!idAnio) {
    rAnio = await client.query("INSERT INTO ANIO (anio) VALUES ($1) RETURNING id_anio", [anioNum]);
    idAnio = rAnio.rows[0].id_anio;
  }

  let rMes = await client.query(
    "SELECT id_mes FROM MES WHERE numero_mes = $1 AND id_anio = $2",
    [mesNum, idAnio]
  );
  let idMes = rMes.rows[0]?.id_mes;
  if (!idMes) {
    rMes = await client.query(
      "INSERT INTO MES (numero_mes, nombre_mes, id_anio) VALUES ($1, $2, $3) RETURNING id_mes",
      [mesNum, nombreMes, idAnio]
    );
    idMes = rMes.rows[0].id_mes;
  }

  let rDia = await client.query(
    "SELECT id_dia FROM DIA WHERE numero_dia = $1 AND id_mes = $2",
    [diaNum, idMes]
  );
  let idDia = rDia.rows[0]?.id_dia;
  if (!idDia) {
    rDia = await client.query(
      "INSERT INTO DIA (numero_dia, id_mes) VALUES ($1, $2) RETURNING id_dia",
      [diaNum, idMes]
    );
    idDia = rDia.rows[0].id_dia;
  }
  return idDia;
}

async function getOrCreateDistritoId(client, depName, provName, distName) {
  const dep = (depName || "Lima").trim();
  const prov = (provName || "Lima Metropolitana").trim();
  const dist = (distName || "Miraflores").trim();

  let rDep = await client.query("SELECT id_departamento FROM DEPARTAMENTO WHERE nombre = $1", [dep]);
  let idDep = rDep.rows[0]?.id_departamento;
  if (!idDep) {
    rDep = await client.query("INSERT INTO DEPARTAMENTO (nombre) VALUES ($1) RETURNING id_departamento", [dep]);
    idDep = rDep.rows[0].id_departamento;
  }

  let rProv = await client.query(
    "SELECT id_provincia FROM PROVINCIA WHERE nombre = $1 AND id_departamento = $2",
    [prov, idDep]
  );
  let idProv = rProv.rows[0]?.id_provincia;
  if (!idProv) {
    rProv = await client.query(
      "INSERT INTO PROVINCIA (nombre, id_departamento) VALUES ($1, $2) RETURNING id_provincia",
      [prov, idDep]
    );
    idProv = rProv.rows[0].id_provincia;
  }

  let rDist = await client.query(
    "SELECT id_distrito FROM DISTRITO WHERE nombre = $1 AND id_provincia = $2",
    [dist, idProv]
  );
  let idDist = rDist.rows[0]?.id_distrito;
  if (!idDist) {
    rDist = await client.query(
      "INSERT INTO DISTRITO (nombre, id_provincia) VALUES ($1, $2) RETURNING id_distrito",
      [dist, idProv]
    );
    idDist = rDist.rows[0].id_distrito;
  }
  return idDist;
}

async function getOrCreateCatalogId(client, table, idCol, nameVal, fallback) {
  const clean = (nameVal || fallback).trim();
  let res = await client.query(`SELECT ${idCol} AS id FROM ${table} WHERE nombre = $1`, [clean]);
  if (res.rows[0]?.id) return res.rows[0].id;
  res = await client.query(`INSERT INTO ${table} (nombre) VALUES ($1) RETURNING ${idCol} AS id`, [clean]);
  return res.rows[0].id;
}

// ================= LEER DESDE NEON HACIA EL FORMATO DE LA APP =================

async function readFromNeon() {
  const client = await pool.connect();
  try {
    const clientesRes = await client.query(`
      SELECT c.id_cliente, c.codigo_cliente, c.nombres, c.apellidos, c.dni,
             c.telefono, c.correo, c.direccion, c.password,
             d.nombre AS distrito, p.nombre AS provincia, dep.nombre AS departamento
      FROM CLIENTE c
      JOIN DISTRITO d ON c.id_distrito = d.id_distrito
      JOIN PROVINCIA p ON d.id_provincia = p.id_provincia
      JOIN DEPARTAMENTO dep ON p.id_departamento = dep.id_departamento
      ORDER BY c.id_cliente ASC
    `);

    const empleadosRes = await client.query(`
      SELECT id_empleado, codigo_admin, usuario, nombres, apellidos,
             dni, telefono, correo, direccion, password
      FROM EMPLEADO
      ORDER BY id_empleado ASC
    `);

    const librosRes = await client.query(`
      SELECT l.id_libro, l.cod_libro, l.nombre, l.autor, l.tema,
             l.fecha_produccion, l.stock_disponible, l.estado,
             g.nombre AS genero, e.nombre AS editorial
      FROM LIBRO l
      JOIN GENERO g ON l.id_genero = g.id_genero
      JOIN EDITORIAL e ON l.id_editorial = e.id_editorial
      ORDER BY l.id_libro ASC
    `);

    const reservasRes = await client.query(`
      SELECT r.id_reserva, r.codigo_reserva, r.sede_recojo, r.estado,
             r.id_cliente, r.id_libro,
             MAKE_DATE(a.anio, m.numero_mes, d.numero_dia) AS fecha_reserva
      FROM RESERVA r
      JOIN DIA d ON r.id_dia = d.id_dia
      JOIN MES m ON d.id_mes = m.id_mes
      JOIN ANIO a ON m.id_anio = a.id_anio
      ORDER BY r.id_reserva ASC
    `);

    const prestamosRes = await client.query(`
      SELECT p.id_prestamo, p.estado_texto, p.id_cliente, p.id_administrador, p.id_libro,
             MAKE_DATE(a.anio, m.numero_mes, d.numero_dia) AS fecha_prestamo
      FROM PRESTAMO_LIBRO p
      JOIN DIA d ON p.id_dia = d.id_dia
      JOIN MES m ON d.id_mes = m.id_mes
      JOIN ANIO a ON m.id_anio = a.id_anio
      ORDER BY p.id_prestamo ASC
    `);

    const renovacionesRes = await client.query(`
      SELECT rn.id_renovacion, rn.id_prestamo,
             MAKE_DATE(a1.anio, m1.numero_mes, d1.numero_dia) AS fecha_solicitud,
             MAKE_DATE(a2.anio, m2.numero_mes, d2.numero_dia) AS nueva_fecha_devolucion
      FROM RENOVACION rn
      JOIN DIA d1 ON rn.id_dia_solicitud = d1.id_dia
      JOIN MES m1 ON d1.id_mes = m1.id_mes
      JOIN ANIO a1 ON m1.id_anio = a1.id_anio
      JOIN DIA d2 ON rn.id_dia_nueva_devolucion = d2.id_dia
      JOIN MES m2 ON d2.id_mes = m2.id_mes
      JOIN ANIO a2 ON m2.id_anio = a2.id_anio
      ORDER BY rn.id_renovacion ASC
    `);

    const sancionesRes = await client.query(`
      SELECT s.id_sancion, s.monto_multa, s.estado, s.id_prestamo,
             MAKE_DATE(a.anio, m.numero_mes, d.numero_dia) AS fecha_sancion
      FROM SANCION s
      JOIN DIA d ON s.id_dia = d.id_dia
      JOIN MES m ON d.id_mes = m.id_mes
      JOIN ANIO a ON m.id_anio = a.id_anio
      ORDER BY s.id_sancion ASC
    `);

    const localFallback = readLocalDB();
    const localBooksByCode = new Map(
      (localFallback.libros || []).map((b) => [b.cod_libro, b])
    );

    const mergedLibros = librosRes.rows.map((l) => {
      const saved = localBooksByCode.get(l.cod_libro) || {};
      return {
        ...saved,
        ...l,
        fecha_produccion: formatDateISO(l.fecha_produccion)
      };
    });

   return {
      clientes: clientesRes.rows,
      empleados: empleadosRes.rows,
      libros: mergedLibros.length >= 200 ? mergedLibros : (localFallback.libros || []),
      reservas: reservasRes.rows.map((r) => {
        const estRes = r.estado || "Pendiente";
        const fechaIso = formatDateISO(r.fecha_reserva);
        return {
          ...r,
          id_reserva: Number(r.id_reserva),
          id_cliente: Number(r.id_cliente),
          id_libro: Number(r.id_libro),
          estado: estRes,
          estado_reserva: {
            texto: estRes,
            clase: estRes === "Aprobada" ? "badge-green" : "badge-orange"
          },
          fecha_reserva: fechaIso,
          fecha_descompuesta: {
            texto: fechaIso
          }
        };
      }),
      prestamos: prestamosRes.rows.map((p) => {
        const base = formatDateISO(p.fecha_prestamo);
        const dt = new Date(base + "T12:00:00Z");
        dt.setUTCDate(dt.getUTCDate() + 7);
        const textoEstado = p.estado_texto || p.estado || "Vigente";
        const badgeObj = {
          texto: textoEstado,
          clase: textoEstado === "Devuelto" ? "badge-green" : "badge-orange"
        };
        return {
          ...p,
          id_prestamo: Number(p.id_prestamo),
          id_cliente: Number(p.id_cliente),
          id_administrador: Number(p.id_administrador || 1),
          id_libro: Number(p.id_libro),
          estado: textoEstado,
          estado_texto: textoEstado,
          estado_libro: badgeObj,
          estado_prestamo: badgeObj,
          fecha_prestamo: base,
          fecha_devolucion_esperada: dt.toISOString().split("T")[0]
        };
      }),
      renovaciones: renovacionesRes.rows.map((rn) => ({
        ...rn,
        id_renovacion: Number(rn.id_renovacion),
        id_prestamo: Number(rn.id_prestamo),
        fecha_solicitud: formatDateISO(rn.fecha_solicitud),
        nueva_fecha_devolucion: formatDateISO(rn.nueva_fecha_devolucion)
      })),
      sanciones: sancionesRes.rows.map((s) => {
        const estSan = s.estado || "Activa";
        const badgeSan = {
          texto: estSan,
          clase: estSan === "Pagada" || estSan === "Resuelta" ? "badge-green" : "badge-red"
        };
        return {
          ...s,
          id_sancion: Number(s.id_sancion),
          id_prestamo: Number(s.id_prestamo),
          monto_multa: Number(s.monto_multa || 0),
          estado: estSan,
          estado_sancion: badgeSan,
          estado_libro: badgeSan,
          fecha_sancion: formatDateISO(s.fecha_sancion)
        };
      })
    };
  } finally {
    client.release();
  }
}

// ================= SINCRONIZAR DESDE LA APP HACIA LAS TABLAS DE NEON =================

async function syncToNeon(data) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const clientIdMap = new Map();
    const empIdMap = new Map();
    const bookIdMap = new Map();
    const loanIdMap = new Map();

    // 1. CLIENTES
    for (const c of data.clientes || []) {
      const idDistrito = await getOrCreateDistritoId(client, c.departamento, c.provincia, c.distrito);
      const cod = c.codigo_cliente || `CLI-${String(c.id_cliente || Date.now()).slice(-4)}`;
      const res = await client.query(
        `INSERT INTO CLIENTE (codigo_cliente, nombres, apellidos, dni, telefono, correo, direccion, password, id_distrito)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (dni) DO UPDATE SET
           nombres = EXCLUDED.nombres,
           apellidos = EXCLUDED.apellidos,
           telefono = EXCLUDED.telefono,
           correo = EXCLUDED.correo,
           direccion = EXCLUDED.direccion,
           password = EXCLUDED.password,
           id_distrito = EXCLUDED.id_distrito
         RETURNING id_cliente`,
        [
          cod,
          c.nombres || "Cliente",
          c.apellidos || "LecturaViva",
          String(c.dni || "00000000").slice(0, 8),
          String(c.telefono || "999000111"),
          c.correo || `${cod.toLowerCase()}@correo.com`,
          c.direccion || "Lima",
          c.password || "123456",
          idDistrito
        ]
      );
      clientIdMap.set(Number(c.id_cliente), res.rows[0].id_cliente);
    }

    // 2. EMPLEADOS
    for (const e of data.empleados || []) {
      const cod = e.codigo_admin || `ADM-${String(e.id_empleado || 1).padStart(3, "0")}`;
      const res = await client.query(
        `INSERT INTO EMPLEADO (codigo_admin, usuario, nombres, apellidos, dni, telefono, correo, direccion, password)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (usuario) DO UPDATE SET
           nombres = EXCLUDED.nombres,
           apellidos = EXCLUDED.apellidos,
           telefono = EXCLUDED.telefono,
           correo = EXCLUDED.correo,
           direccion = EXCLUDED.direccion
         RETURNING id_empleado`,
        [
          cod,
          e.usuario || "admin_biblio",
          e.nombres || "Admin",
          e.apellidos || "Sistema",
          String(e.dni || "41258963").slice(0, 8),
          String(e.telefono || "999888777"),
          e.correo || "admin@lecturaviva.pe",
          e.direccion || "Lima",
          e.password || "admin123"
        ]
      );
      empIdMap.set(Number(e.id_empleado), res.rows[0].id_empleado);
    }

    // 3. LIBROS (mapea por id_libro Y por cod_libro)
const bookCodeMap = new Map();
for (const l of data.libros || []) {
  const idGenero = await getOrCreateCatalogId(client, "GENERO", "id_genero", l.genero, "Literatura");
  const idEditorial = await getOrCreateCatalogId(client, "EDITORIAL", "id_editorial", l.editorial, "Planeta");
  const cod = l.cod_libro || l.codigo || `LIB-${String(l.id_libro || Date.now()).padStart(4, "0")}`;
  const rawTitle = (l.nombre || l.titulo || l.title || "").trim();
      const tituloReal = rawTitle && rawTitle !== "Sin título" ? rawTitle : null;
      const rawAutor = (l.autor || l.author || "").trim();
      const autorReal = rawAutor && rawAutor !== "Autor Desconocido" ? rawAutor : null;
  const temaReal = l.tema || l.sinopsis || l.descripcion || "Literatura general";
  const estadoVal = ["Disponible", "Reservado", "Prestado"].includes(l.estado)
    ? l.estado
    : (Number(l.stock_disponible ?? l.stock ?? 1) > 0 ? "Disponible" : "Prestado");

  const res = await client.query(
    `INSERT INTO LIBRO (cod_libro, nombre, autor, tema, fecha_produccion, stock_disponible, estado, id_genero, id_editorial)
     VALUES ($1::text, COALESCE($2::text, 'Libro ' || $1::text), COALESCE($3::text, 'Autor Registrado'), $4, $5, $6, $7, $8, $9)
     ON CONFLICT (cod_libro) DO UPDATE SET
       nombre = COALESCE($2, LIBRO.nombre),
       autor = COALESCE($3, LIBRO.autor),
       tema = COALESCE($4, LIBRO.tema),
       stock_disponible = EXCLUDED.stock_disponible,
       estado = EXCLUDED.estado,
       id_genero = EXCLUDED.id_genero,
       id_editorial = EXCLUDED.id_editorial
     RETURNING id_libro`,
    [
      cod,
      tituloReal,
      autorReal,
      temaReal,
      formatDateISO(l.fecha_produccion || l.anio),
      Number(l.stock_disponible ?? l.stock ?? 1),
      estadoVal,
      idGenero,
      idEditorial
    ]
  );
  bookIdMap.set(Number(l.id_libro), res.rows[0].id_libro);
  bookCodeMap.set(cod, res.rows[0].id_libro);
}
    // Helper para resolver IDs reales en Neon aunque el frontend mande otro formato
    const resolveClienteId = async (rawId) => {
      if (clientIdMap.has(Number(rawId))) return clientIdMap.get(Number(rawId));
      const check = await client.query("SELECT id_cliente FROM CLIENTE WHERE id_cliente = $1", [Number(rawId) || 0]);
      if (check.rows[0]) return check.rows[0].id_cliente;
      const first = await client.query("SELECT id_cliente FROM CLIENTE ORDER BY id_cliente ASC LIMIT 1");
      return first.rows[0]?.id_cliente || 1;
    };

    const resolveLibroId = async (rawId) => {
      if (bookIdMap.has(Number(rawId))) return bookIdMap.get(Number(rawId));
      const check = await client.query("SELECT id_libro FROM LIBRO WHERE id_libro = $1", [Number(rawId) || 0]);
      if (check.rows[0]) return check.rows[0].id_libro;
      const first = await client.query("SELECT id_libro FROM LIBRO ORDER BY id_libro ASC LIMIT 1");
      return first.rows[0]?.id_libro || 1;
    };

    // 4. RESERVAS
    for (const r of data.reservas || []) {
      const dbClienteId = await resolveClienteId(r.id_cliente);
      const dbLibroId = await resolveLibroId(r.id_libro);
      const idDia = await getOrCreateDiaId(client, r.fecha_reserva);
      const cod = r.codigo_reserva || `RES-${String(r.id_reserva || Date.now()).slice(-4)}`;
      const estadoVal = ["Pendiente", "Aprobada", "Rechazada", "Completada"].includes(r.estado)
        ? r.estado
        : "Pendiente";

      await client.query(
        `INSERT INTO RESERVA (codigo_reserva, sede_recojo, estado, id_cliente, id_libro, id_dia)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (codigo_reserva) DO UPDATE SET
           sede_recojo = EXCLUDED.sede_recojo,
           estado = EXCLUDED.estado,
           id_cliente = EXCLUDED.id_cliente,
           id_libro = EXCLUDED.id_libro,
           id_dia = EXCLUDED.id_dia`,
        [cod, r.sede_recojo || "Sede Miraflores", estadoVal, dbClienteId, dbLibroId, idDia]
      );
    }

    // 5. PRÉSTAMOS, RENOVACIONES Y SANCIONES
    if (Array.isArray(data.prestamos)) {
      await client.query("TRUNCATE TABLE SANCION, RENOVACION, PRESTAMO_LIBRO RESTART IDENTITY CASCADE");

      for (const p of data.prestamos) {
        const dbClienteId = await resolveClienteId(p.id_cliente);
        const dbAdminId = empIdMap.get(Number(p.id_administrador)) || 1;
        const dbLibroId = await resolveLibroId(p.id_libro);
        const idDia = await getOrCreateDiaId(client, p.fecha_prestamo);
        const estadoVal = ["Vigente", "Renovado", "Devuelto", "Vencido con Sanción"].includes(p.estado_texto)
          ? p.estado_texto
          : "Vigente";

        const res = await client.query(
          `INSERT INTO PRESTAMO_LIBRO (estado_texto, id_cliente, id_administrador, id_libro, id_dia)
           VALUES ($1, $2, $3, $4, $5)
           RETURNING id_prestamo`,
          [estadoVal, dbClienteId, dbAdminId, dbLibroId, idDia]
        );
        loanIdMap.set(Number(p.id_prestamo), res.rows[0].id_prestamo);
      }

      for (const rn of data.renovaciones || []) {
        const dbPrestamoId = loanIdMap.get(Number(rn.id_prestamo));
        if (!dbPrestamoId) continue;
        const idDiaSol = await getOrCreateDiaId(client, rn.fecha_solicitud);
        const idDiaDev = await getOrCreateDiaId(client, rn.nueva_fecha_devolucion);

        await client.query(
          `INSERT INTO RENOVACION (id_prestamo, id_dia_solicitud, id_dia_nueva_devolucion)
           VALUES ($1, $2, $3)`,
          [dbPrestamoId, idDiaSol, idDiaDev]
        );
      }

      for (const s of data.sanciones || []) {
        const dbPrestamoId = loanIdMap.get(Number(s.id_prestamo));
        if (!dbPrestamoId) continue;
        const idDia = await getOrCreateDiaId(client, s.fecha_sancion);
        const estadoVal = ["Activa", "Pagada"].includes(s.estado) ? s.estado : "Activa";

        await client.query(
          `INSERT INTO SANCION (monto_multa, estado, id_prestamo, id_dia)
           VALUES ($1, $2, $3, $4)`,
          [Number(s.monto_multa || 15), estadoVal, dbPrestamoId, idDia]
        );
      }
    }
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
// ================= RUTAS API DE LA BASE DE DATOS =================

app.get("/api/db", async (req, res) => {
  try {
    if (pool) {
      const neonData = await readFromNeon();
      return res.json(neonData);
    }
    res.json(readLocalDB());
  } catch (err) {
    console.error("Error leyendo Neon, usando respaldo local:", err.message);
    res.json(readLocalDB());
  }
});
app.get("/api/restaurar-libros", async (req, res) => {
  try {
    const fs = require("fs");
    const path = require("path");
    const raw = JSON.parse(fs.readFileSync(path.join(__dirname, "database.json"), "utf8"));
    let actualizados = 0;

    for (const l of raw.libros || []) {
      const cod = l.cod_libro || l.codigo || `LIB-${String(l.id_libro).padStart(4, "0")}`;
      const titulo = l.nombre || l.titulo || l.title;
      const autor = l.autor || l.author;
      const tema = l.tema || l.sinopsis || l.descripcion;

      if (titulo && titulo !== "Sin título") {
        await pool.query(
          `UPDATE LIBRO
           SET nombre = $1,
               autor = COALESCE($2, autor),
               tema = COALESCE($3, tema)
           WHERE cod_libro = $4`,
          [titulo, autor, tema, cod]
        );
        actualizados++;
      }
    }

    res.json({ ok: true, mensaje: `Se actualizaron ${actualizados} libros reales en Neon.` });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});
app.post("/api/db", async (req, res) => {
  const newData = req.body;
  if (!newData || typeof newData !== "object") {
    return res.status(400).json({ error: "Datos inválidos" });
  }

  writeLocalDB(newData);

  if (pool) {
    try {
      await syncToNeon(newData);
      return res.json({ ok: true, message: "Sincronizado con Neon PostgreSQL" });
    } catch (err) {
      console.error("Error sincronizando con Neon:", err.message);
      return res.status(500).json({ error: "Error en Neon: " + err.message });
    }
  }

  res.json({ ok: true, message: "Base de datos guardada en local" });
});

app.post("/api/db/reset", (req, res) => {
  writeLocalDB(defaultDB);
  res.json({ ok: true, db: defaultDB });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(
    `✅ Servidor LecturaViva activo en http://localhost:${PORT} | Neon PostgreSQL: ${
      pool ? "CONECTADO" : "MODO LOCAL"
    }`
  );
});