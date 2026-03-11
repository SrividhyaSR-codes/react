import { useState } from "react";
import ProcessForm from "./components/ProcessForm";
import ProcessList from "./components/ProcessList";

function App() {

  const [refresh, setRefresh] = useState(false);

  const refreshList = () => {
    setRefresh(!refresh);
  };

  return (
    <div>

      <h1>Process Management System</h1>

      <ProcessForm refresh={refreshList} />

      <ProcessList refresh={refresh} />

    </div>
  );
}

export default App;