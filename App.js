import React from "react";
import { Card } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

function App() {
  const firstName = "Jules"; // mets "" si tu veux tester sans prénom

  return (
    <div className="container my-5">
      <Card style={{ width: "22rem" }} className="shadow-lg rounded">
        <Card.Body>
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="text-center mt-4">
        {firstName ? (
          <>
            <h2>Bonjour {firstName} !</h2>
            <img
              src="https://via.placeholder.com/150.png?text=Bienvenue"
              alt="Bienvenue"
              className="mt-3 rounded-circle"
            />
          </>
        ) : (
          <h2>Bonjour !</h2>
        )}
      </div>
    </div>
  );
}

export default App;


