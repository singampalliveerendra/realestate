import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/projects")
      .then(response => {
        setProjects(response.data);
      })
      .catch(error => {
        console.error("Error fetching projects:", error);
      });
  }, []);

  const handleProjectClick = (project) => {
    setSelectedProject(project);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Real Estate Projects</h1>

      {!selectedProject ? (
        projects.map(project => (
          <div
            key={project.id}
            onClick={() => handleProjectClick(project)}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
              cursor: "pointer"
            }}
          >
            <h2>{project.name}</h2>
            <p>{project.location}</p>
            <p>{project.description}</p>
          </div>
        ))
      ) : (
        <div>
          <button onClick={() => setSelectedProject(null)}>Back</button>
          <h2>{selectedProject.name} - Plots</h2>

          {selectedProject.plots.length === 0 ? (
            <p>No plots available.</p>
          ) : (
            selectedProject.plots.map(plot => (
              <div
                key={plot.id}
                style={{
                  border: "1px solid gray",
                  margin: "10px",
                  padding: "10px"
                }}
              >
                <h3>Plot {plot.plot_number}</h3>
                <p>Size: {plot.size}</p>
                <p>Price: {plot.price}</p>
                <p>Status: {plot.status}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;
