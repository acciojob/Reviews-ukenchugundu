import React from "react";
import "../styles/App.css";
import Review from "./Review";

const App = () => {
  return (
    <main>
      <section className="container">
        <div className="title">
          <h1 id="review-heading">Our Reviews</h1>
          <div className="underline" aria-hidden="true" />
        </div>
        <Review />
      </section>
    </main>
  );
};

export default App;
