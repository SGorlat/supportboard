function TicketFilters({
  search,
  updateSearch,
  priorityFilter,
  priorityUpdate,
  statusFilter,
  statusUpdate,
}) {
  return (
    <div className="ticket-filters">
      <input
        type="text"
        placeholder="Buscar incidencias..."
        value={search}
        onChange={updateSearch}
      />
      <select name="priority" value={priorityFilter} onChange={priorityUpdate}>
        <option value="all">Todas las prioridades</option>
        <option value="low">Baja</option>
        <option value="medium">Media</option>
        <option value="high">Alta</option>
        <option value="urgent">Urgente</option>
      </select>
      <select name="status" value={statusFilter} onChange={statusUpdate}>
        <option value="all">Todos los estados</option>
        <option value="open">Abierto</option>
        <option value="in_progress">En progreso</option>
        <option value="resolved">Resuelto</option>
        <option value="closed">Cerrado</option>
      </select>
    </div>
  );
}

export default TicketFilters;
