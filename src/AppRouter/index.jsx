import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TaskList from "../page/taskList";
import NewTask from "../page/NewTask";
import EditTask from "../page/EditTask";

function AppRouter() {
  return (
    <Router basename="/f8-zoom-day40">
      <Routes>
        <Route path="/" element={<TaskList />} />
        <Route path="/new-task" element={<NewTask />} />
        <Route path="/:id/edit" element={<EditTask />} />
      </Routes>
    </Router>
  );
}

export default AppRouter;
