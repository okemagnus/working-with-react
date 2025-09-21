import React from "react";

function StudentGroups() {
  const students = [
    { id: 1, name: "Alice", grade: "A" },
    { id: 2, name: "Bob", grade: "B" },
    { id: 3, name: "Charlie", grade: "A" },
    { id: 4, name: "David", grade: "C" },
  ];

  const grouped = students.reduce((groups, student) => {
    if (!groups[student.grade]) groups[student.grade] = [];
    groups[student.grade].push(student);
    return groups;
  }, {});

  return (
    <div>
        <h2>Group by grade</h2>
      {Object.keys(grouped).map((grade) => (
        <div key={grade}>
          <h4>Grade {grade}</h4>
          <ul>
            {grouped[grade].map((s) => (
              <li key={s.id}>{s.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default StudentGroups;
