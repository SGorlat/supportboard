import "../style/TicketList.css";
import TicketCard from "./TicketCard";

function TicketList({ tickets, deleteTicket, startEdit, showDetailsTicket }) {
  return (
    <div className="ticket-list">
      {tickets.length === 0 ? (
        <p className="empty-state">No hay incidencias</p>
      ) : (
        tickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            deleteTicket={deleteTicket}
            startEdit={startEdit}
            showDetailsTicket={showDetailsTicket}
          />
        ))
      )}
    </div>
  );
}

export default TicketList;
