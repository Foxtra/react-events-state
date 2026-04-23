import { Component } from "react";
import Toolbar from "./components/Toolbar";
import ProjectList from "./components/ProjectList";
import projects from "./data/projects";

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selected: "All",
    };
  }

  handleSelectFilter = (filter) => {
    this.setState({ selected: filter });
  };

  render() {
    const { selected } = this.state;
    const filters = ["All", ...new Set(projects.map((project) => project.category))];
    const filteredProjects =
      selected === "All"
        ? projects
        : projects.filter((project) => project.category === selected);

    return (
      <main className="portfolio">
        <Toolbar
          filters={filters}
          selected={selected}
          onSelectFilter={this.handleSelectFilter}
        />
        <ProjectList projects={filteredProjects} />
      </main>
    );
  }
}

export default Portfolio;
