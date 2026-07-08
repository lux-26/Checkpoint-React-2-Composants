import React from "react";
import { Container, Button } from "react-bootstrap";
// import products from "../product";

const HeaderHeroSection = () => {
  return (
    <>
      <header className="bg-light py-5 mb-5 border-bottom">
        <Container className="text-center">
          <h1 className="display-4 fw-bold text-dark">Bienvenue sur Ma Boutique en ligne</h1>
          <p className="lead text-muted">
            Une mise en page moderne construite rapidement avec des composants prêts à l'emploi.
          </p>
          <Button variant="primary" size="lg">
            En savoir plus
          </Button>
        </Container>
      </header>
    </>
  );
};

export default HeaderHeroSection;
