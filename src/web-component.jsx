import ReactDOM from "react-dom/client";
import EmiCalculator from "./components/EmiCalculator";
import styles from "./components/EmiCalculator.css?inline";

class EmiCalculatorElement extends HTMLElement {
  static get observedAttributes() {
    return ["currency", "locale", "default-amount", "default-rate", "default-tenure"];
  }

  connectedCallback() {
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
    }
    if (!this._root) {
      this._root = ReactDOM.createRoot(this.shadowRoot);
    }
    this.render();
  }

  attributeChangedCallback() {
    if (this._root) this.render();
  }

  disconnectedCallback() {
    if (this._root) {
      this._root.unmount();
      this._root = null;
    }
  }

  render() {
    this._root.render(
      <>
        <style>{styles}</style>
        <EmiCalculator
          currency={this.getAttribute("currency") || "INR"}
          locale={this.getAttribute("locale") || "en-IN"}
          defaultAmount={this.getAttribute("default-amount") || ""}
          defaultRate={this.getAttribute("default-rate") || ""}
          defaultTenure={this.getAttribute("default-tenure") || ""}
        />
      </>
    );
  }
}

if (!customElements.get("emi-calculator")) {
  customElements.define("emi-calculator", EmiCalculatorElement);
}
