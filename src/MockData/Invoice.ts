export const invoicesMock = [
  {
    id: "e1b2c3d4-5678-4a3b-9c1d-ef0123456789",
    ecf: "E310000000155",
    indicatorId: 31, // Factura de Crédito Fiscal Electrónica
    issuedAt: "2026-02-10T08:00:00Z",
    expirationDate: "2026-12-31T23:59:59Z",
    issuerRnc: "101051566",
    issuerCompanyName: "Geo Heinsen, S.A.S",
    customerRnc: "131092831",
    customerName: "Nexus Store Corp",
    totalAmount: 11800.0,
    taxableAmount: 10000.0,
    taxAmount: 1800.0,
    discountAmount: 0.0,
    exemptAmount: 0.0,
    status: 3, // Supongamos que 3 = Validated/Aceptada
    dgiiTrackId: "DGII-TX-992831",
    securityCode: "A1B2C3",
    dgiiResponseCode: "00",
    qrContent: "https://dgii.gov.do/verify?ecf=E310000000155...",
    companyId: "1", // Relación con tu Company mock
  },
  {
    id: "a5f6g7h8-1234-4b5c-8d9e-f0123456789a",
    ecf: "E320000000012",
    indicatorId: 32, // Factura de Consumo Electrónica
    issuedAt: "2026-02-09T14:45:00Z",
    expirationDate: null,
    issuerRnc: "101051566",
    issuerCompanyName: "Geo Heinsen, S.A.S",
    customerRnc: "00100000000",
    customerName: "Consumidor Final",
    totalAmount: 550.0,
    taxableAmount: 0.0,
    taxAmount: 0.0,
    discountAmount: 0.0,
    exemptAmount: 550.0,
    status: 1, // Supongamos que 1 = Draft
    dgiiTrackId: null,
    securityCode: null,
    companyId: "1",
  },
  {
    id: "b2c3d4e5-9012-4e5f-af6g-7h8i9j0k1l2m",
    ecf: "E310000000156",
    indicatorId: 31,
    issuedAt: "2026-02-08T10:30:00Z",
    expirationDate: "2026-12-31T23:59:59Z",
    issuerRnc: "101051566",
    issuerCompanyName: "Geo Heinsen, S.A.S",
    customerRnc: "102938475",
    customerName: "Inversiones Tech",
    totalAmount: 23600.0,
    taxableAmount: 20000.0,
    taxAmount: 3600.0,
    status: 4, // Supongamos que 4 = Rejected/Rechazada
    rejectionReason: "RNC del receptor no se encuentra activo",
    dgiiResponseCode: "02",
    companyId: "1",
  },
  {
    id: "c3d4e5f6-7890-4b5c-8d9e-f0123456789b",
    ecf: "E320000000842",
    indicatorId: 32, // Factura de Consumo Electrónica
    issuedAt: "2026-02-10T09:15:00Z",
    expirationDate: null,
    issuerRnc: "101051566",
    issuerCompanyName: "Geo Heinsen, S.A.S",
    customerRnc: null, // Consumidor final a veces no tiene RNC
    customerName: "Ana Martínez",
    totalAmount: 4500.0,
    taxableAmount: 3813.56,
    taxAmount: 686.44, // ITBIS (18%)
    discountAmount: 0.0,
    exemptAmount: 0.0,
    status: 3, // Validated
    dgiiTrackId: "DGII-TX-100293",
    securityCode: "X9Z2W1",
    dgiiResponseCode: "00",
    companyId: "1",
  },
  {
    id: "d4e5f6g7-8901-4c6d-9e0f-a1b2c3d4e5f6",
    ecf: "E340000000025",
    indicatorId: 34, // Nota de Crédito Electrónica (Devolución)
    issuedAt: "2026-02-10T11:40:00Z",
    expirationDate: "2026-12-31T23:59:59Z",
    issuerRnc: "101051566",
    issuerCompanyName: "Geo Heinsen, S.A.S",
    customerRnc: "101847562",
    customerName: "Distribuidora del Caribe",
    totalAmount: 1500.0, // En el front lo manejamos como crédito
    taxableAmount: 1271.19,
    taxAmount: 228.81,
    discountAmount: 0.0,
    exemptAmount: 0.0,
    status: 2, // Enviado (Esperando validación)
    dgiiTrackId: "DGII-TX-100305",
    securityCode: "M4N5B6",
    companyId: "1",
  },
];
