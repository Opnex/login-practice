import React, { useState, useEffect } from "react";
import API from "../api";
import "./Auth.css";

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", description: "" });
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  // Fetch all expenses on load
  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await API.get("/expenses");
      setExpenses(res.data);
    } catch (err) {
      setMessage("❌ Failed to load expenses.");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editing) {
        // Update existing expense
        await API.put(`/expenses/${editing.id}`, form);
        setMessage("✅ Expense updated!");
      } else {
        // Add new expense
        await API.post("/expenses", form);
        setMessage("✅ Expense added!");
      }
      setForm({ title: "", amount: "", description: "" });
      setEditing(null);
      fetchExpenses();
    } catch (err) {
      setMessage("❌ Error saving expense.");
    }
  };

  const handleEdit = (expense) => {
    setForm({
      title: expense.title,
      amount: expense.amount,
      description: expense.description,
    });
    setEditing(expense);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    try {
      await API.delete(`/expenses/${id}`);
      setMessage("🗑️ Expense deleted!");
      fetchExpenses();
    } catch {
      setMessage("❌ Error deleting expense.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card" style={{ maxWidth: "600px", width: "100%" }}>
        <h2>💰 Expense Tracker</h2>

        {/* Add/Edit Form */}
        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Expense Title"
            value={form.title}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            required
          />
          <textarea
            name="description"
            placeholder="Description (optional)"
            value={form.description}
            onChange={handleChange}
            rows="2"
          ></textarea>
          <button type="submit">
            {editing ? "Update Expense" : "Add Expense"}
          </button>
        </form>

        <p className="message">{message}</p>

        {/* Expense List */}
        <div style={{ marginTop: "2rem" }}>
          {expenses.length === 0 ? (
            <p>No expenses yet. Add one above.</p>
          ) : (
            expenses.map((exp) => (
              <div
                key={exp.id}
                style={{
                  background: "#f8f8ff",
                  borderRadius: "8px",
                  padding: "1rem",
                  marginBottom: "1rem",
                  textAlign: "left",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
                }}
              >
                <h3 style={{ margin: "0 0 0.3rem", color: "#333" }}>
                  {exp.title} - ₦{exp.amount}
                </h3>
                <p style={{ margin: "0.3rem 0", color: "#555" }}>
                  {exp.description || "No description"}
                </p>
                <div style={{ marginTop: "0.5rem" }}>
                  <button
                    onClick={() => handleEdit(exp)}
                    style={{
                      marginRight: "10px",
                      background: "#6c63ff",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(exp.id)}
                    style={{
                      background: "#e63946",
                      color: "white",
                      border: "none",
                      borderRadius: "5px",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Expenses;
