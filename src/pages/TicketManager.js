import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TicketManager() {
  const navigate = useNavigate();

  const [tickets, setTickets] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "open",
  });
  const [editingIndex, setEditingIndex] = useState(null);

  // Protect this route
  useEffect(() => {
    const session = localStorage.getItem("ticketapp_session");
    if (!session) navigate("/login");

    const savedTickets = JSON.parse(localStorage.getItem("tickets")) || [];
    setTickets(savedTickets);
  }, [navigate]);

  // Save tickets to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  // Handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Create or Update Ticket
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Title is required!");
      return;
    }

    if (editingIndex !== null) {
      const updated = [...tickets];
      updated[editingIndex] = formData;
      setTickets(updated);
      setEditingIndex(null);
    } else {
      setTickets([...tickets, formData]);
    }

    setFormData({ title: "", description: "", status: "open" });
  };

  // Edit
  const handleEdit = (index) => {
    setFormData(tickets[index]);
    setEditingIndex(index);
  };

  // Delete
  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      setTickets(tickets.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="ticket-page">
      <header className="ticket-header">
        <h2>🎟️ Ticket Management</h2>
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>
      </header>

      {/* Form Section */}
      <form className="ticket-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Ticket title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Ticket description"
          value={formData.description}
          onChange={handleChange}
        ></textarea>

        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>

        <button type="submit">
          {editingIndex !== null ? "Update Ticket" : "Create Ticket"}
        </button>
      </form>

      {/* Ticket List */}
      <div className="ticket-list">
        {tickets.length === 0 ? (
          <p className="empty">No tickets yet.</p>
        ) : (
          tickets.map((ticket, index) => (
            <div key={index} className={`ticket-card ${ticket.status}`}>
              <h3>{ticket.title}</h3>
              <p>{ticket.description || "No description"}</p>
              <span className={`status-tag ${ticket.status}`}>
                {ticket.status.replace("_", " ")}
              </span>

              <div className="ticket-actions">
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TicketManager;
