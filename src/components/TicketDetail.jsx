import {
  statusLabels,
  categoryLabels,
  priorityLabels,
} from "../constants/ticketLabels";

function TicketDetail({ selectedTicket, closeTicketDetails }) {
  return (
    <div className="ticket-detail">
      <h2>Detalle de incidencia</h2>

      <p>ID: {selectedTicket.id}</p>
      <p>Asunto: {selectedTicket.title}</p>
      <p>Descripción: {selectedTicket.description}</p>
      <p>
        Categoría:{" "}
        {categoryLabels[selectedTicket.category] || selectedTicket.category}
      </p>
      <p>
        Prioridad:{" "}
        {priorityLabels[selectedTicket.priority] || selectedTicket.priority}
      </p>
      <p>
        Estado: {statusLabels[selectedTicket.status] || selectedTicket.status}
      </p>
      <p>Fecha: {selectedTicket.createdAt}</p>
      <p>Asignado a: {selectedTicket.assignedTo}</p>

      <button type="button" onClick={closeTicketDetails}>
        Cerrar detalle
      </button>
    </div>
  );
}

export default TicketDetail;
