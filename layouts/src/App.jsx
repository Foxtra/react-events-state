import { Component } from "react";
import IconSwitch from "./components/IconSwitch";
import CardsView from "./components/CardsView";
import ListView from "./components/ListView";
import products from "./data/products";

class Store extends Component {
  constructor(props) {
    super(props);
    this.state = {
      view: "view_module",
    };
  }

  handleSwitch = () => {
    this.setState((prevState) => ({
      view: prevState.view === "view_module" ? "view_list" : "view_module",
    }));
  };

  render() {
    const { view } = this.state;
    const icon = view === "view_module" ? "view_list" : "view_module";

    return (
      <main className="store">
        <IconSwitch icon={icon} onSwitch={this.handleSwitch} />
        {view === "view_module" ? (
          <CardsView cards={products} />
        ) : (
          <ListView items={products} />
        )}
      </main>
    );
  }
}

export default Store;
