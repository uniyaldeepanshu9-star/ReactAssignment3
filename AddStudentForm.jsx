import { useState } from "react";

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Student name is required.");
      return;
    }
    if (score === "" || isNaN(score) || score < 0 || score > 100) {
      setError("Please enter a valid score between 0 and 100.");
      return;
    }

    onAddStudent(name.trim(), score);
    setName("");
    setScore("");
  };

  return (
    <section className="form-section">
      <h2 className="section-title">Add New Student</h2>
      <div className="form-card">
        <div className="form-group">
          <label htmlFor="studentName">Student Name</label>
          <input
            id="studentName"
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="studentScore">Score (0–100)</label>
          <input
            id="studentScore"
            type="number"
            placeholder="Enter score"
            min="0"
            max="100"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            className="form-input"
          />
        </div>
        {error && <p className="form-error">{error}</p>}
        <button className="btn btn-add" onClick={handleSubmit}>
          + Add Student
        </button>
      </div>
    </section>
  );
}

export default AddStudentForm;