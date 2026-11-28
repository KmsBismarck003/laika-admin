# Modulo Administrador - LAIKA Club (laika-admin)

Aplicacion web SPA desacoplada para la administracion central, control de accesos, aprobacion comercial, diseno grafico de recintos y monitoreo operativo de LAIKA Club.

---

## 1. Descripcion General

`laika-admin` concentra las herramientas administrativas de alto nivel de la plataforma: gestion de usuarios y auditoria de autenticacion, supervision de eventos e historial, gestion B2B y contratos de gestores, aprobacion de mercancia, campanas publicitarias, difusion por correo y notificaciones push, diseno visual de mapas de asientos con Konva, monitor de base de datos, registros del sistema, configuracion de Lucky Seat y analitica Big Data.

Toda comunicacion con el backend se canaliza mediante Pilgrim API Gateway (puerto 8000) con autenticacion JWT (`Authorization: Bearer <token>`).

---

## 2. Stack Tecnologico

Versiones exactas declaradas en `laika-admin/package.json`:

- **Framework Web**: `react` `^19.0.0`, `react-dom` `^19.0.0`
- **Empaquetador y Servidor**: `vite` `^6.0.0`, `@vitejs/plugin-react` `^4.3.4`
- **Enrutamiento**: `react-router-dom` `^7.1.0`
- **Diseno Grafico de Recintos**: `konva` `^10.5.0`, `react-konva` `^19.2.7`
- **Visualizacion Analitica**: `plotly.js` `^3.0.0`, `react-plotly.js` `^2.6.0`
- **Exportacion PDF / Captura**: `jspdf` `^2.5.2`, `html2canvas` `^1.4.1`
- **Cliente HTTP**: `axios` `^1.7.9`
- **Iconografia**: `lucide-react` `^0.460.0`
- **Selector de Contenido**: `emoji-picker-react` `^4.18.0`

---

## 3. Arquitectura, Puerto y Rutas

- **Puerto Local**: `3010` (`vite --port 3010 --host`).
- **Gateway**: `http://localhost:8000` (Pilgrim API Gateway).
- **Guardia de Acceso**: Todas las rutas administrativas estan protegidas por `AdminProtectedRoute` dentro de `AdminLayout` (`src/routes/index.jsx`).

### Mapa Real de Rutas (`src/routes/index.jsx`)

| Categoria | Rutas | Vista / Modulo |
| :--- | :--- | :--- |
| **Autenticacion** | `/login`, `/auth-sync` | `Login`, `AuthSync` |
| **Resumen** | `/admin`, `/admin/dashboard` | `Dashboard` |
| **Usuarios y Seguridad** | `/admin/users`, `/admin/auth-audit` | `Users`, `AuthAudit` |
| **Eventos y Ventas** | `/admin/events`, `/admin/history`, `/admin/b2b`, `/admin/manager-contracts`, `/admin/sales`, `/admin/merchandise` | `Events`, `EventHistory`, `B2BManager`, `ManagerContracts`, `SalesReports`, `MerchandiseApproval` |
| **Recintos y Mapas** | `/admin/venues`, `/admin/venue-map`, `/admin/venues/:venueId/rooms/:roomId/map` | `Venues`, `AdminVenueMap` |
| **Marketing y Difusion** | `/admin/ads`, `/admin/laika`, `/admin/emails`, `/admin/push-manager`, `/admin/ticker` | `Ads`, `LaikaManager`, `EmailManager`, `PushAdminPanel`, `NewsTickerAdmin` |
| **Infraestructura y Config** | `/admin/database`, `/admin/database-monitor`, `/admin/logs`, `/admin/config`, `/admin/config/lucky-seat`, `/admin/restore-audit` | `Database`, `DatabaseMonitor`, `Logs`, `Config`, `LuckySeatConfig`, `RestoreAudit` |
| **Analitica** | `/admin/big-data` | `BigDataAnalytics` |

---

## 4. Estructura del Proyecto

```text
laika-admin/
├── src/
│   ├── assets/                 # Recursos estaticos
│   ├── components/             # Componentes reutilizables y monitores (incluye Admin/DatabaseMonitor)
│   ├── config/                 # Configuracion central de cliente y entorno
│   ├── context/                # AuthProvider, ThemeProvider, NotificationProvider, SkeletonProvider
│   ├── hooks/                  # Custom hooks compartidos
│   ├── layouts/                # AdminLayout
│   ├── pages/                  # Modulos de vistas (Ads, AuthAudit, B2B, Config, Dashboard, Database, EmailManager, EventHistory, Events, LaikaManager, Login, Logs, ManagerContracts, Merch, MerchandiseApproval, NewsTicker, PushManager, RestoreAudit, SalesReports, Users, VenueMap, Venues, BigDataAnalytics.jsx, AuthSync.jsx)
│   ├── routes/
│   │   └── index.jsx           # Definicion de rutas con lazy loading
│   ├── services/               # Servicios HTTP hacia Pilgrim Gateway
│   ├── styles/                 # Hojas de estilo globales y tokens semanticos
│   ├── utils/                  # Utilidades compartidas
│   ├── App.jsx                 # Composicion de providers y enrutador
│   └── main.jsx                # Punto de entrada
├── package.json
└── vite.config.js
```

---

## 5. Instalacion y Ejecucion

### Prerrequisitos
- Node.js 18 o superior.
- Pilgrim API Gateway activo en el puerto `8000`.

### Comandos Disponibles (`package.json`)
```bash
cd laika-admin
npm install

# Servidor de desarrollo en http://localhost:3010
npm run dev
# (equivalente: npm start)

# Compilacion de produccion (salida en dist/)
npm run build

# Previsualizacion del build en el puerto 3010
npm run preview
```
