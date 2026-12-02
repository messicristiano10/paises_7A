# CRUD de países — Paises_7A

Aplicación web en Node.js con tres capas:

- **Presentación:** Express, rutas, vistas EJS y estilos.
- **Negocio:** validación y reglas de los casos de uso.
- **Acceso a Datos:** consultas MySQL parametrizadas mediante `mysql2`.

## Requisitos

- Windows 10/11.
- Node.js 18 o superior y npm.
- MySQL Server iniciado en el puerto `3306`.

## 1. Crear la base de datos

Abre PowerShell en la carpeta del proyecto y ejecuta el script con el cliente de MySQL:

```cmd
cmd.exe /c "mysql -u root -p < database\crear_base.sql"
```

Cuando MySQL tenga contraseña, ingrésala en el indicador. Si la cuenta `root` no tiene contraseña, presiona Enter. El script crea la base `Paises_7A` y la tabla `paises` si no existen.

También puedes abrir `database\crear_base.sql` desde MySQL Workbench y ejecutar su contenido.

## 2. Configurar y ejecutar en Windows

Desde PowerShell, en la carpeta del proyecto:

```powershell
Copy-Item .env.example .env
notepad .env
npm.cmd install
npm.cmd start
```

En `.env`, configura `DB_PASSWORD` si tu usuario MySQL tiene contraseña. Si usas otro host, usuario, puerto o nombre de base, actualiza `DB_HOST`, `DB_USER`, `DB_PORT` o `DB_NAME`. No compartas ni subas el archivo `.env`.

Abre [http://localhost:3000](http://localhost:3000). Para detener el servidor, usa `Ctrl+C`.

## Estructura

```text
paises_7A/
├── database/
│   └── crear_base.sql
├── src/
│   ├── acceso-datos/
│   │   ├── conexion.js
│   │   └── paisRepositorio.js
│   ├── negocio/
│   │   └── paisServicio.js
│   └── presentacion/
│       ├── public/css/estilos.css
│       ├── rutas/paises.js
│       ├── vistas/
│       │   ├── error.ejs
│       │   └── paises/
│       │       ├── formulario.ejs
│       │       └── index.ejs
│       └── server.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Operaciones disponibles

- **Leer:** `GET /paises`
- **Crear:** formulario `GET /paises/nuevo`, envío `POST /paises`
- **Actualizar:** formulario `GET /paises/:id/editar`, envío `POST /paises/:id`
- **Eliminar:** envío `POST /paises/:id/eliminar`

La tabla se define con `pais_id` autoincremental y `pais_descripcion` de hasta 255 caracteres. Si ya existe una tabla con columnas incompatibles, ajusta el script o la tabla para que coincidan.
