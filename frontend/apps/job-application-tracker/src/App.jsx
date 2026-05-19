import { useJobs } from "./app/core/hooks/useJobs";
import { MainLayout } from "./app/core/layouts/MainLayout";
import { JobForm, JobList } from "./app/modules/jobs";
import "./App.css";

function App() {
  const { jobs, loading, error, addJob, removeJob, updateJobStatus } =
    useJobs();

  return (
    <MainLayout>
      {error && <div className="error-message">{error}</div>}
      <JobForm onSubmit={addJob} />
      <JobList
        jobs={jobs}
        loading={loading}
        onStatusChange={updateJobStatus}
        onDelete={removeJob}
      />
    </MainLayout>
  );
}

export default App;
