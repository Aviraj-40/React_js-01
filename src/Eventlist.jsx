import React, { useState } from "react";

const EventList = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    dateTime: "",
    location: "",
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.dateTime) return;

    const newEvent = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      dateTime: form.dateTime,
      location: form.location,
    };

    setEvents((prev) => [...prev, newEvent]);
    setForm({ title: "", description: "", dateTime: "", location: "" });
  };


  const filteredEvents = events
    .filter(
      (event) =>
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.description.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime));

  return (
    <div className="container">
      <h2 className="title">🗓️ Event Listing</h2>

      {}
      <input
        type="text"
        className="search"
        placeholder="Search by title or description..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {}
      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          name="title"
          placeholder="Event Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        ></textarea>
        <input
          type="datetime-local"
          name="dateTime"
          value={form.dateTime}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
        />
        <button type="submit" className="btn">Add Event</button>
      </form>

      {}
      {filteredEvents.length === 0 ? (
        <p className="no-events">No events found.</p>
      ) : (
        <table className="event-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Date & Time</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {filteredEvents.map((event) => (
              <tr key={event.id}>
                <td>{event.title}</td>
                <td>{event.description}</td>
                <td>{new Date(event.dateTime).toLocaleString()}</td>
                <td>{event.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {}
      <style>{`
        .container {
          max-width: 800px;
          margin: 40px auto;
          padding: 25px;
          background: #f9fafc;
          border-radius: 15px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .title {
          text-align: center;
          color: #333;
          margin-bottom: 20px;
        }

        .search {
          width: 100%;
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 8px;
          margin-bottom: 20px;
          font-size: 15px;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 25px;
        }

        .form input,
        .form textarea {
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 15px;
        }

        .form textarea {
          resize: vertical;
          min-height: 60px;
        }

        .btn {
          background-color: #007bff;
          color: white;
          border: none;
          padding: 12px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 16px;
          transition: 0.3s;
        }

        .btn:hover {
          background-color: #0056b3;
        }

        .event-table {
          width: 100%;
          border-collapse: collapse;
        }

        .event-table th {
          background-color: #007bff;
          color: white;
          padding: 10px;
          text-align: left;
        }

        .event-table td {
          padding: 10px;
          border-bottom: 1px solid #ddd;
        }

        .event-table tr:hover {
          background-color: #f1f1f1;
        }

        .no-events {
          text-align: center;
          color: gray;
          font-style: italic;
        }
      `}</style>
    </div>
  );
};

export default EventList;
