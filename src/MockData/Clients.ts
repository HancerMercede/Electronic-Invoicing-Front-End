export const clients = [
  {
    id: "1",
    name: "Geo Heinsen, S.A.S",
    rnc: "101051566",
    email: "operaciones@geoheinsen.do",
    phoneNumber: "809-555-1234",
    isElectronicIssuer: true,
    isActive: true, // Activo
    hasCertificate: true,
  },
  {
    id: "2",
    name: "Nexus Store Corp",
    rnc: "131092831",
    email: "admin@nexus.store",
    phoneNumber: "809-588-4321",
    isElectronicIssuer: true,
    isActive: true,
    hasCertificate: false, // Esto lo marcará como "Pendiente"
  },
  {
    id: "3",
    name: "Inversiones Tech",
    rnc: "102938475",
    email: "it@tech.com.do",
    phoneNumber: "829-333-9988",
    isElectronicIssuer: false,
    isActive: false, // Inactivo
    hasCertificate: false,
  },
  {
    id: "4",
    name: "Distribuidora del Caribe",
    rnc: "101847562",
    email: "logistica@caribe.do",
    phoneNumber: "809-222-3344",
    isElectronicIssuer: true,
    isActive: true,
    hasCertificate: false, // Pendiente
  },
];
