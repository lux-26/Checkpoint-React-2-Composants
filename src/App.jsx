import React from "react";
import { Card, Container, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

// Importation de la liste pour connaître le nombre de produits
import products from "./product";

// Importation des 4 composants
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";
import BarreDeNavigation from "./components/BarreDeNavigation";
import HeaderHeroSection from "./components/HeaderHerosection";

// Variable pour le prénom (Laissez vide "" ou mettez votre prénom)
const firstName = "Abdoulaye";
const profileImage =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60";

function App() {
  return (
    <>
      <BarreDeNavigation />
      <HeaderHeroSection />

      <Container
        className="py-5"
        style={{
          backgroundColor: "#f8f9fa",
          minHeight: "100vh",
          fontFamily: "Poppins, sans-serif",
        }}
      >
        <h1 className="text-center mb-5" style={{ fontWeight: "700", color: "#2c3e50" }}>
          Notre Catalogue de Produits
        </h1>

        {/* Grille de cartes React-Bootstrap */}
        <Row className="justify-content-center g-4">
          {products.map((product, index) => (
            <Col key={product.id} xs={12} sm={6} md={4}>
              <Card
                className="h-100 shadow border-0"
                style={{ borderRadius: "12px", overflow: "hidden", transition: "transform 0.2s" }}
              >
                {/* Utilisation du composant Image avec l'index correspondant */}
                <Image index={index} />

                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fw-bold" style={{ color: "#34495e" }}>
                    {/* Utilisation du composant Name */}
                    <Name index={index} />
                  </Card.Title>

                  <Card.Text className="text-muted flex-grow-1" style={{ fontSize: "0.9rem" }}>
                    {/* Utilisation du composant Description */}
                    <Description index={index} />
                  </Card.Text>

                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span
                      className="badge bg-primary fs-6 px-3 py-2"
                      style={{ borderRadius: "30px" }}
                    >
                      {/* Utilisation du composant Price */}
                      <Price index={index} />
                    </span>
                    <button
                      className="btn btn-outline-dark btn-sm fw-semibold"
                      style={{ borderRadius: "20px" }}
                    >
                      Acheter
                    </button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Zone message personnalisé en dessous des cartes */}
        <div
          className="text-center mt-5 p-4 bg-white rounded-4 shadow-sm mx-auto"
          style={{ maxWidth: "400px" }}
        >
          <h3 className="fw-bold text-dark">
            {firstName ? `Bonjour, ${firstName} !` : "Bonjour, là !"}
          </h3>

          {/* Affichage conditionnel de l'image de profil si le prénom existe */}
          {firstName && (
            <div className="mt-3">
              <img
                src={profileImage}
                alt="Profil"
                className="rounded-circle border border-3 border-primary shadow-sm"
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
            </div>
          )}
        </div>
      </Container>
    </>
  );
}

export default App;
