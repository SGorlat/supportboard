import "../style/TicketCard.css";
import {
  categoryLabels,
  priorityLabels,
  statusLabels,
} from "../constants/ticketLabels";

function TicketCard({ ticket, deleteTicket, startEdit, showDetailsTicket }) {
  return (
    <div className="ticket-card">
      <h2 className="ticket-card__title">Asunto: {ticket.title}</h2>
      <p className="ticket-card__id">Incidencia número {ticket.id}</p>
      <p className="ticket-card__description">
        Descripción: {ticket.description}
      </p>
      <p className="ticket-card__category">
        Categoria: {categoryLabels[ticket.category] || ticket.category}
      </p>
      <p className="ticket-card__priority">
        Prioridad:{" "}
        <span
          className={`ticket-card__priority-badge ticket-card__priority-badge--${ticket.priority}`}
        >
          {priorityLabels[ticket.priority]}
        </span>
      </p>
      <p className="ticket-card__status">
        Estado:{" "}
        <span
          className={`ticket-card__status-badge ticket-card__status-badge--${ticket.status}`}
        >
          {statusLabels[ticket.status]}
        </span>
      </p>
      <p className="ticket-card__date">Fecha: {ticket.createdAt}</p>
      <p className="ticket-card__assigned-to">
        Asignado a: {ticket.assignedTo}
      </p>
      <div className="ticket-card__actions">
        <button onClick={() => deleteTicket(ticket.id)}>Eliminar Ticket</button>
        <button onClick={() => startEdit(ticket)}>Editar Ticket</button>
        <button onClick={() => showDetailsTicket(ticket)}>Detalles</button>
      </div>
    </div>
  );
}

export default TicketCard;
