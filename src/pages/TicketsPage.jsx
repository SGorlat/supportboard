import mockTickets from "../data/mockTickets";
import TicketList from "../components/TicketList";
import "../style/TicketsPage.css";
import { useState } from "react";
import { categoryLabels } from "../constants/ticketLabels";
import TicketForm from "../components/TicketForm";
import TicketFilters from "../components/TicketFilters";
import TicketDetail from "../components/TicketDetail";

function TicketsPage() {
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [tickets, setTickets] = useState(mockTickets);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "other",
    priority: "medium",
    status: "open",
    assignedTo: "",
  });
  const [errors, setErrors] = useState({});
  const [ticketEdited, setTicketEdited] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const updateSearch = (e) => {
    setSearch(e.target.value.toLowerCase());
  };

  const filteredTickets = tickets.filter((ticket) => {
    const categoryLabel = categoryLabels[ticket.category] || ticket.category;

    const matchesSearch =
      ticket.title.toLowerCase().includes(search) ||
      ticket.description.toLowerCase().includes(search) ||
      ticket.category.toLowerCase().includes(search) ||
      categoryLabel.toLowerCase().includes(search);

    const matchesPriority =
      priorityFilter === "all" || ticket.priority === priorityFilter;

    const matchesStatus =
      statusFilter === "all" || ticket.status === statusFilter;

    return matchesSearch && matchesPriority && matchesStatus;
  });

  const priorityUpdate = (e) => {
    setPriorityFilter(e.target.value);
  };

  const statusUpdate = (e) => {
    setStatusFilter(e.target.value);
  };

  // Va recogiendo el valor de cada input que se toca, lo recoge mediante el name para saber cual es y el valor apra conocer que introduce o que valor toma ese input, asi cogeremos el valor y name de forma dinamica y se actualizará segun el que toque
  const handleChange = (e) => {
    const { name, value } = e.target; // saca del input "objetivo" (Target),destructuring, el name y el value -> valido const name = e.target.name y const value = e.target.value
    setFormData({
      ...formData, // mantiene lo anterior y añade los valores nuevos donde corresponda
      [name]: value,
    });

    // Si existe error en el campo cuando esta rellenandolo por estar vacio quita el error
    if (errors[name]) {
      const updatedErrors = { ...errors };
      delete updatedErrors[name];
      setErrors(updatedErrors);
    }
  };

  const sendForm = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (formData.title.trim() === "") {
      newErrors.title = "El titulo es obligatorio";
    }

    if (formData.description.trim() === "") {
      newErrors.description = "La descripción es obligatoria";
    }

    if (formData.assignedTo.trim() === "") {
      newErrors.assignedTo = "Es necesario asignar a una persona";
    }

    // si se añade algun error al estado errors, detenmos ejecucion
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (ticketEdited !== null) {
      const updatedTickets = tickets.map((ticket) => {
        if (ticket.id === ticketEdited) {
          return {
            ...ticket,
            title: formData.title,
            description: formData.description,
            category: formData.category,
            priority: formData.priority,
            status: formData.status,
            assignedTo: formData.assignedTo,
          };
        }
        return ticket;
      });
      setTickets(updatedTickets);
      setSelectedTicket(null);
      resetForm();
      return;
    }
    setErrors({});

    const nextId =
      tickets.length > 0
        ? Math.max(...tickets.map((ticket) => ticket.id)) + 1
        : 1;

    const newTicket = {
      id: nextId,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      priority: formData.priority,
      status: formData.status,
      createdAt: new Date().toISOString().slice(0, 10), // creo fecha -> convierto a string ISO -> corto los 10 primeros caracteres
      assignedTo: formData.assignedTo,
    };
    setTickets([...tickets, newTicket]);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "other",
      priority: "medium",
      status: "open",
      assignedTo: "",
    });
    setErrors({});
    setTicketEdited(null);
  };

  const deleteTicket = (id) => {
    if (!window.confirm("¿Estas seguro que deseas eliminar este ticket?")) {
      return;
    }

    const newList = tickets.filter((ticket) => ticket.id !== id);
    setTickets(newList);
    if (selectedTicket?.id === id) {
      setSelectedTicket(null);
    }
  };

  const startEdit = (ticket) => {
    setTicketEdited(ticket.id);
    setFormData({
      title: ticket.title,
      description: ticket.description,
      category: ticket.category,
      priority: ticket.priority,
      status: ticket.status,
      assignedTo: ticket.assignedTo,
    });
    setErrors({});
  };

  const showDetailsTicket = (ticket) => {
    setSelectedTicket(ticket);
  };

  const closeTicketDetails = () => {
    setSelectedTicket(null);
  };

  return (
    <div className="tickets-page">
      <h1>Listado de incidencias</h1>

      <TicketFilters
        search={search}
        updateSearch={updateSearch}
        priorityFilter={priorityFilter}
        priorityUpdate={priorityUpdate}
        statusFilter={statusFilter}
        statusUpdate={statusUpdate}
      />

      <TicketForm
        formData={formData}
        sendForm={sendForm}
        handleChange={handleChange}
        errors={errors}
        ticketEdited={ticketEdited}
        resetForm={resetForm}
      />
      {selectedTicket && (
        <TicketDetail
          selectedTicket={selectedTicket}
          closeTicketDetails={closeTicketDetails}
        />
      )}
      <TicketList
        tickets={filteredTickets}
        deleteTicket={deleteTicket}
        startEdit={startEdit}
        showDetailsTicket={showDetailsTicket}
      />
    </div>
  );
}

export default TicketsPage;
