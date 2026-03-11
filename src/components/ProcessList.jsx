import { useEffect, useState } from "react";
import { getProcesses, deleteProcess } from "../services/processService";

function ProcessList({ refresh }) {

  const [processes, setProcesses] = useState([]);

  const loadProcesses = async () => {
    const response = await getProcesses();
    setProcesses(response.data);
  };

  useEffect(() => {
    loadProcesses();
  }, [refresh]);

  const handleDelete = async (id) => {
    await deleteProcess(id);
    loadProcesses();
  };

  return (
    <div>

      <h2>Process List</h2>

      {processes.map((p) => (
        <div key={p.id}>

          <span>{p.name}</span>
          <span> - {p.priority}</span>

          <button onClick={() => handleDelete(p.id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default ProcessList;