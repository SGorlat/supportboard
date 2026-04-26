import "../style/TicketList.css";
import TicketCard from "./TicketCard";

function TicketList({ tickets }) {
  console.log(tickets);
  return (
    <div className="ticket-list">
      {tickets.length === 0 ? (
        <p className="empty-state">No hay incidencias</p>
      ) : (
        tickets.map((ticket) => <TicketCard key={ticket.id} ticket={ticket} />)
      )}
    </div>
  );
}

export default TicketList;
