import { useState } from "react";
import { createProcess } from "../services/processService";

function ProcessForm({ refresh }) {

  const [name, setName] = useState("");
  const [priority, setPriority] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const process = {
      id: Date.now(),
      name,
      priority
    };

    await createProcess(process);

    setName("");
    setPriority("");

    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Create Process</h3>

      <input
        type="text"
        placeholder="Process Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      />

      <button type="submit">Create</button>
    </form>
  );
}

export default ProcessForm;