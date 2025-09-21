// import React from "react";

function MessageList() {
  const messages = [];

  return (
    <div>
      <h2>Conditional rendering</h2>
      {messages.length === 0 ? (
        <p>No new messages</p>
      ) : (
        <ul>
          {messages.map((msg, index) => (
            <li key={index}>{msg}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MessageList;
