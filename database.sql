-- ============================================================================
-- BASE DE DATOS COMPLETA: LECTURAVIVA (MODELO RELACIONAL NORMALIZADO)
-- Compatible con PostgreSQL (pgAdmin 4)
-- ============================================================================

DROP TABLE IF EXISTS SANCION CASCADE;
DROP TABLE IF EXISTS RENOVACION CASCADE;
DROP TABLE IF EXISTS PRESTAMO_LIBRO CASCADE;
DROP TABLE IF EXISTS RESERVA CASCADE;
DROP TABLE IF EXISTS LIBRO CASCADE;
DROP TABLE IF EXISTS EDITORIAL CASCADE;
DROP TABLE IF EXISTS GENERO CASCADE;
DROP TABLE IF EXISTS EMPLEADO CASCADE;
DROP TABLE IF EXISTS CLIENTE CASCADE;
DROP TABLE IF EXISTS DISTRITO CASCADE;
DROP TABLE IF EXISTS PROVINCIA CASCADE;
DROP TABLE IF EXISTS DEPARTAMENTO CASCADE;
DROP TABLE IF EXISTS DIA CASCADE;
DROP TABLE IF EXISTS MES CASCADE;
DROP TABLE IF EXISTS ANIO CASCADE;

-- ============================================================================
-- 1. JERARQUÍA DE FECHAS (ANIO -> MES -> DIA)
-- ============================================================================
CREATE TABLE ANIO (
    id_anio SERIAL PRIMARY KEY,
    anio INT NOT NULL UNIQUE
);

CREATE TABLE MES (
    id_mes SERIAL PRIMARY KEY,
    numero_mes INT NOT NULL,
    nombre_mes VARCHAR(30) NOT NULL,
    id_anio INT NOT NULL REFERENCES ANIO(id_anio)
);

CREATE TABLE DIA (
    id_dia SERIAL PRIMARY KEY,
    numero_dia INT NOT NULL,
    id_mes INT NOT NULL REFERENCES MES(id_mes)
);

-- ============================================================================
-- 2. JERARQUÍA DE UBICACIÓN GEOGRÁFICA (DEPARTAMENTO -> PROVINCIA -> DISTRITO)
-- ============================================================================
CREATE TABLE DEPARTAMENTO (
    id_departamento SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE PROVINCIA (
    id_provincia SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    id_departamento INT NOT NULL REFERENCES DEPARTAMENTO(id_departamento)
);

CREATE TABLE DISTRITO (
    id_distrito SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    id_provincia INT NOT NULL REFERENCES PROVINCIA(id_provincia)
);

-- ============================================================================
-- 3. ACTORES DEL SISTEMA (CLIENTE Y EMPLEADO / ADMINISTRADOR)
-- ============================================================================
CREATE TABLE CLIENTE (
    id_cliente SERIAL PRIMARY KEY,
    codigo_cliente VARCHAR(20) UNIQUE NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    dni VARCHAR(8) UNIQUE NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    correo VARCHAR(120) UNIQUE NOT NULL,
    direccion VARCHAR(200) NOT NULL,
    password VARCHAR(100) NOT NULL,
    id_distrito INT NOT NULL REFERENCES DISTRITO(id_distrito)
);

CREATE TABLE EMPLEADO (
    id_empleado SERIAL PRIMARY KEY,
    codigo_admin VARCHAR(20) UNIQUE NOT NULL,
    usuario VARCHAR(60) UNIQUE NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    dni VARCHAR(8) UNIQUE NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    correo VARCHAR(120) UNIQUE NOT NULL,
    direccion VARCHAR(200) NOT NULL,
    password VARCHAR(100) NOT NULL
);

-- ============================================================================
-- 4. CATÁLOGO BIBLIOGRÁFICO (GENERO, EDITORIAL Y LIBRO)
-- ============================================================================
CREATE TABLE GENERO (
    id_genero SERIAL PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL UNIQUE
);

CREATE TABLE EDITORIAL (
    id_editorial SERIAL PRIMARY KEY,
    nombre VARCHAR(120) NOT NULL UNIQUE
);

CREATE TABLE LIBRO (
    id_libro SERIAL PRIMARY KEY,
    cod_libro VARCHAR(20) UNIQUE NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    autor VARCHAR(150) NOT NULL,
    tema VARCHAR(180) NOT NULL,
    fecha_produccion DATE NOT NULL,
    stock_disponible INT NOT NULL DEFAULT 1,
    estado VARCHAR(30) NOT NULL DEFAULT 'Disponible'
        CHECK (estado IN ('Disponible', 'Reservado', 'Prestado')),
    id_genero INT NOT NULL REFERENCES GENERO(id_genero),
    id_editorial INT NOT NULL REFERENCES EDITORIAL(id_editorial)
);

-- ============================================================================
-- 5. PROCESOS DE BIBLIOTECA (RESERVA, PRESTAMO_LIBRO, RENOVACION Y SANCION)
-- ============================================================================
CREATE TABLE RESERVA (
    id_reserva SERIAL PRIMARY KEY,
    codigo_reserva VARCHAR(25) UNIQUE NOT NULL,
    sede_recojo VARCHAR(150) NOT NULL,
    estado VARCHAR(30) NOT NULL DEFAULT 'Pendiente'
        CHECK (estado IN ('Pendiente', 'Aprobada', 'Rechazada', 'Completada')),
    id_cliente INT NOT NULL REFERENCES CLIENTE(id_cliente),
    id_libro INT NOT NULL REFERENCES LIBRO(id_libro),
    id_dia INT NOT NULL REFERENCES DIA(id_dia)
);

CREATE TABLE PRESTAMO_LIBRO (
    id_prestamo SERIAL PRIMARY KEY,
    estado_texto VARCHAR(30) NOT NULL DEFAULT 'Vigente'
        CHECK (estado_texto IN ('Vigente', 'Renovado', 'Devuelto', 'Vencido con Sanción')),
    id_cliente INT NOT NULL REFERENCES CLIENTE(id_cliente),
    id_administrador INT NOT NULL REFERENCES EMPLEADO(id_empleado),
    id_libro INT NOT NULL REFERENCES LIBRO(id_libro),
    id_dia INT NOT NULL REFERENCES DIA(id_dia)
);

CREATE TABLE RENOVACION (
    id_renovacion SERIAL PRIMARY KEY,
    id_prestamo INT NOT NULL REFERENCES PRESTAMO_LIBRO(id_prestamo),
    id_dia_solicitud INT NOT NULL REFERENCES DIA(id_dia),
    id_dia_nueva_devolucion INT NOT NULL REFERENCES DIA(id_dia)
);

CREATE TABLE SANCION (
    id_sancion SERIAL PRIMARY KEY,
    monto_multa NUMERIC(8,2) NOT NULL,
    estado VARCHAR(20) NOT NULL DEFAULT 'Activa'
        CHECK (estado IN ('Activa', 'Pagada')),
    id_prestamo INT NOT NULL REFERENCES PRESTAMO_LIBRO(id_prestamo),
    id_dia INT NOT NULL REFERENCES DIA(id_dia)
);

-- ============================================================================
-- INSERCIÓN DE DATOS INICIALES (SEED COMPLETO)
-- ============================================================================

-- Fechas (Año 2026 -> Diciembre -> Días)
INSERT INTO ANIO (anio) VALUES (2026);
INSERT INTO MES (numero_mes, nombre_mes, id_anio) VALUES (12, 'Diciembre', 1);
INSERT INTO DIA (numero_dia, id_mes) VALUES (1, 1), (8, 1), (15, 1);

-- Ubicación
INSERT INTO DEPARTAMENTO (nombre) VALUES ('Lima'), ('Arequipa'), ('Cusco'), ('La Libertad');
INSERT INTO PROVINCIA (nombre, id_departamento) VALUES ('Lima Metropolitana', 1), ('Callao', 1), ('Arequipa', 2), ('Cusco', 3);
INSERT INTO DISTRITO (nombre, id_provincia) VALUES ('Cercado de Lima', 1), ('Miraflores', 1), ('San Isidro', 1), ('Santiago de Surco', 1), ('San Borja', 1);

-- Géneros y Editoriales
INSERT INTO GENERO (nombre) VALUES ('Cuento'), ('Acción'), ('Novela'), ('Terror'), ('Fantasía'), ('Romance'), ('Ciencia'), ('Literatura');
INSERT INTO EDITORIAL (nombre) VALUES ('Penguin Clásicos'), ('Alfaguara'), ('Editorial Sudamericana'), ('Seix Barral'), ('Planeta'), ('Minotauro'), ('Debolsillo'), ('Cátedra');

-- Cliente y Empleado (Administrador)
INSERT INTO CLIENTE (codigo_cliente, nombres, apellidos, dni, telefono, correo, direccion, password, id_distrito)
VALUES ('CLI-0001', 'Sofía Elena', 'Paredes Quispe', '74829104', '987654321', 'sofia@correo.com', 'Av. Larco 450, Dpto 302', '123456', 2);

INSERT INTO EMPLEADO (codigo_admin, usuario, nombres, apellidos, dni, telefono, correo, direccion, password)
VALUES ('ADM-001', 'admin_biblio', 'Carlos Alberto', 'Mendoza Ruiz', '41258963', '999888777', 'admin@lecturaviva.pe', 'Av. Abancay 450, Lima', 'admin123');

-- Libros iniciales
INSERT INTO LIBRO (cod_libro, nombre, autor, tema, fecha_produccion, stock_disponible, estado, id_genero, id_editorial) VALUES
('LIB-0001', 'El Principito', 'Antoine de Saint-Exupéry', 'Amistad, infancia y sentido de la vida', '1943-04-06', 5, 'Disponible', 1, 1),
('LIB-0002', 'Cien Años de Soledad', 'Gabriel García Márquez', 'Realismo mágico y familia Buendía', '1967-05-30', 4, 'Disponible', 3, 3),
('LIB-0003', 'El Hobbit', 'J.R.R. Tolkien', 'Aventura épica en la Tierra Media', '1937-09-21', 6, 'Disponible', 5, 6),
('LIB-0004', 'El Resplandor', 'Stephen King', 'Aislamiento y fenómenos paranormales', '1977-01-28', 3, 'Disponible', 4, 7),
('LIB-0005', 'Los Juegos del Hambre', 'Suzanne Collins', 'Supervivencia y rebelión distópica', '2008-09-14', 5, 'Disponible', 2, 5);

-- Ejemplo de flujo transaccional completo (Reserva -> Préstamo -> Renovación -> Sanción)
INSERT INTO RESERVA (codigo_reserva, sede_recojo, estado, id_cliente, id_libro, id_dia)
VALUES ('RES-0001', 'Sede Miraflores — Av. José Larco 450', 'Aprobada', 1, 1, 1);

INSERT INTO PRESTAMO_LIBRO (estado_texto, id_cliente, id_administrador, id_libro, id_dia)
VALUES ('Vigente', 1, 1, 1, 1);

INSERT INTO RENOVACION (id_prestamo, id_dia_solicitud, id_dia_nueva_devolucion)
VALUES (1, 2, 3);

INSERT INTO SANCION (monto_multa, estado, id_prestamo, id_dia)
VALUES (15.00, 'Pagada', 1, 3);