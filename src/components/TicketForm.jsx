function TicketForm({
  formData,
  sendForm,
  handleChange,
  errors,
  ticketEdited,
  resetForm,
}) {
  return (
    <div className="ticket-form">
      <form onSubmit={sendForm}>
        <label htmlFor="title">Titulo: </label>
        <input
          type="text"
          name="title"
          id="title"
          onChange={handleChange}
          value={formData.title}
        />
        {errors.title && <p className="form-error">{errors.title}</p>}
        {/* Si errors.title tiene valor -> pintalo, sino nada*/}
        <label htmlFor="description">Descripción: </label>
        <input
          type="text"
          name="description"
          id="description"
          onChange={handleChange}
          value={formData.description}
        />
        {errors.description && (
          <p className="form-error">{errors.description}</p>
        )}
        <label htmlFor="category">Categoría: </label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="login">Login</option>
          <option value="payments">Pagos</option>
          <option value="frontend">Frontend</option>
          <option value="backend">Backend</option>
          <option value="database">Base de datos</option>
          <option value="other">Otro</option>
        </select>
        <label htmlFor="priority">Prioridad: </label>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
          <option value="urgent">Urgente</option>
        </select>
        <label htmlFor="status">Estado: </label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="open">Abierto</option>
          <option value="in_progress">En progreso</option>
          <option value="resolved">Resuelto</option>
          <option value="closed">Cerrado</option>
        </select>
        <label htmlFor="assignedTo">Asignado a:</label>
        <input
          type="text"
          name="assignedTo"
          id="assignedTo"
          onChange={handleChange}
          value={formData.assignedTo}
        />
        {errors.assignedTo && <p className="form-error">{errors.assignedTo}</p>}
        <div className="ticket-form__actions">
          <button type="submit">
            {ticketEdited !== null ? "Guardar cambios" : "Crear ticket"}
          </button>
          <button type="button" onClick={resetForm}>
            Limpiar
          </button>
        </div>
      </form>
    </div>
  );
}

export default TicketForm;
