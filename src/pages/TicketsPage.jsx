import mockTickets from "../data/mockTickets";
import TicketList from "../components/TicketList";
import "../pages/TicketsPage";

function TicketsPage() {
  return (
    <div className="tickets-page">
      <h1>Listado de incidencias</h1>
      <TicketList tickets={mockTickets} />
    </div>
  );
}

export default TicketsPage;
