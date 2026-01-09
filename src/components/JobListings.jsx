import { JobCard } from "./JobCard.jsx";
import Spinner from "./Spinner.jsx";

export function JobListings({ jobs }) {
  return (
    <>
      {jobs.length === 0 && <Spinner />}
      <div className="jobs-listings">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </>
  );
}
