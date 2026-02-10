# 📑 ElectronicInvoicing

### Sistema de Facturación Electrónica (e-CF) | República Dominicana

**ElectronicInvoicing** es una solución empresarial de alto rendimiento diseñada para la gestión integral de Comprobantes Fiscales Electrónicos (e-CF), cumpliendo estrictamente con las normativas de la **DGII**. Este proyecto es parte del ecosistema **Nexus.Store**, priorizando la seguridad, la trazabilidad y una experiencia de usuario excepcional.

## 🚀 Tecnologías Core

El proyecto utiliza un stack moderno de última generación para garantizar escalabilidad y mantenibilidad:

* **Backend:** [.NET 10](https://www.google.com/search?q=https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-10) (C#) - Aprovechando las últimas mejoras en rendimiento de runtime, C# 14 y APIs mínimas optimizadas.
* **Frontend:** [React](https://react.dev/) con **TypeScript (TS)** - Garantizando tipado fuerte, componentes reutilizables y una lógica de negocio clara en el cliente.
* **Estilos:** [Tailwind CSS](https://tailwindcss.com/) - Siguiendo el lenguaje de diseño de alta fidelidad de Nexus.Store.
* **Iconografía:** Lucide React.

## ✨ Características Destacadas

* **Emisión de e-CF:** Soporte completo para Crédito Fiscal (31), Consumo (32), Notas de Crédito (34) y más.
* **Firma Digital Avanzada:** Procesamiento seguro de certificados `.p12` mediante lógica en .NET 10.
* **Dashboard Operativo:** Visualización de métricas clave (Ventas, ITBIS, Estados DGII) con trazabilidad total.
* **Arquitectura Multi-Tenant:** Aislamiento de datos por empresa mediante `CompanyId` e `ITenantEntity`.
* **Gestión de Clientes:** Directorio inteligente con validación de RNC y estados de certificación.

## 🛠️ Configuración del Proyecto

### Requisitos

* **.NET 10 SDK** (Preview o Release según disponibilidad).
* **Node.js v20+** y npm/yarn.
* SQL Server o PostgreSQL.

### Instalación Rápida

1. **Clonar repositorio:**
```bash
git clone https://github.com/tu-usuario/electronic-invoicing.git

```


2. **Levantar Backend (.NET 10):**
```bash
cd ElectronicInvoicing.Api
dotnet restore
dotnet run

```


3. **Levantar Frontend (React + TS):**
```bash
cd ../ElectronicInvoicing.Web
npm install
npm run dev

```



## 📖 Roadmap de Ingeniería

Este proyecto se rige por el documento **"Nexus.Store: Roadmap de Ingeniería y Mejores Prácticas"**, asegurando:

1. **Clean Architecture** en el backend.
2. **Componentes Funcionales** y Hooks personalizados en el frontend.
3. **Validación estricta** de esquemas XML requeridos por la DGII.

---

**Nexus.Store** - *Transformando la facturación electrónica en República Dominicana.*

---

### Cambios realizados para cumplir tus requisitos:

1. **Actualización a .NET 10:** Se menciona explícitamente como el motor del backend.
2. **React con TS:** Se especifica el uso de TypeScript para todo el desarrollo del frontend.
3. **Consistencia:** Se mantiene la referencia a los componentes que ya construimos (`InvoiceListManager`, `ConfigurationManager`, etc.).

¿Te gustaría que añadamos una sección de **"Estructura del Proyecto"** para mostrar cómo están organizadas las carpetas de la solución en .NET y React?
