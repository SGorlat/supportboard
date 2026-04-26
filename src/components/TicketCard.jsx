import "../style/TicketCard.css";

function TicketCard({ ticket }) {
  return (
    <div className="ticket-card">
      <h2 className="ticket-card__title">Asunto: {ticket.title}</h2>
      <p className="ticket-card__id">Incidencia número {ticket.id}</p>
      <p className="ticket-card__description">
        Descripción: {ticket.description}
      </p>
      <p className="ticket-card__category">Categoria: {ticket.category}</p>
      <p className="ticket-card__priority">
        Prioridad:{" "}
        <span
          className={`ticket-card__priority-badge ticket-card__priority-badge--${ticket.priority}`}
        >
          {ticket.priority}
        </span>
      </p>
      <p className="ticket-card__status">
        Estado:{" "}
        <span
          className={`ticket-card__status-badge ticket-card__status-badge--${ticket.status}`}
        >
          {ticket.status}
        </span>
      </p>
      <p className="ticket-card__date">Fecha: {ticket.createdAt}</p>
      <p className="ticket-card__assigned-to">
        Asignado a: {ticket.assignedTo}
      </p>
    </div>
  );
}

export default TicketCard;
