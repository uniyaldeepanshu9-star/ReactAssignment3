import { useState } from "react";

function StudentRow({ index, student, onUpdateScore }) {
  const [inputScore, setInputScore] = useState(student.score);
  const isPassing = student.score >= 40;

  const handleUpdate = () => {
    if (inputScore === "" || isNaN(inputScore)) return;
    const clamped = Math.min(100, Math.max(0, Number(inputScore)));
    onUpdateScore(student.id, clamped);
    setInputScore(clamped);
  };

  return (
    <tr className="student-row">
      <td className="cell-index">{index}</td>
      <td className="cell-name">{student.name}</td>
      <td className="cell-score">{student.score}</td>
      <td className="cell-status">
        <span className={`badge ${isPassing ? "badge-pass" : "badge-fail"}`}>
          {isPassing ? "✅ Pass" : "❌ Fail"}
        </span>
      </td>
      <td className="cell-update">
        <div className="update-group">
          <input
            type="number"
            min="0"
            max="100"
            value={inputScore}
            onChange={(e) => setInputScore(e.target.value)}
            className="score-input"
          />
          <button className="btn btn-update" onClick={handleUpdate}>
            Update
          </button>
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;