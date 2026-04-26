const mockTickets = [
  {
    id: 1,
    title: "Error al iniciar sesión",
    description:
      "El usuario introduce sus credenciales correctamente, pero la aplicación devuelve error 500 y no permite acceder.",
    category: "Login",
    priority: "high",
    status: "open",
    createdAt: "2026-04-26",
    assignedTo: "Ana",
  },
  {
    id: 2,
    title: "Botón de pago no responde",
    description:
      "Al pulsar el botón de pagar en la pantalla de checkout no ocurre ninguna acción visible para el usuario.",
    category: "Pagos",
    priority: "urgent",
    status: "in_progress",
    createdAt: "2026-04-25",
    assignedTo: "Carlos",
  },
  {
    id: 3,
    title: "La tabla de usuarios se descuadra en móvil",
    description:
      "En pantallas pequeñas, varias columnas de la tabla se salen del contenedor y dificultan la lectura de los datos.",
    category: "Frontend",
    priority: "medium",
    status: "open",
    createdAt: "2026-04-24",
    assignedTo: "Lucía",
  },
  {
    id: 4,
    title: "Los cambios del perfil no se guardan",
    description:
      "El usuario edita sus datos personales, pulsa guardar, pero al recargar la página los cambios no aparecen.",
    category: "Backend",
    priority: "high",
    status: "resolved",
    createdAt: "2026-04-23",
    assignedTo: "Miguel",
  },
  {
    id: 5,
    title: "Consulta lenta en el listado de pedidos",
    description:
      "El listado de pedidos tarda demasiado en cargar cuando existen muchos registros en la base de datos.",
    category: "Base de datos",
    priority: "medium",
    status: "closed",
    createdAt: "2026-04-22",
    assignedTo: "Elena",
  },
];

export default mockTickets;
