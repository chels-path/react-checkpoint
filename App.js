// App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Header, Card, Button, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <React.Fragment>
      <div className="App">
        {/* Barre de navigation */}
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand href="#home">
              <img
                alt=""
                src="https://react-bootstrap.github.io/logo.svg"
                width="30"
                height="30"
                className="d-inline-block align-top"
              />{' '}
              Mon Application React
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Accueil</Nav.Link>
                <Nav.Link href="#features">Fonctionnalités</Nav.Link>
                <Nav.Link href="#pricing">Prix</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* En-tête (Header) */}
        <Container className="mb-5">
          <div className="bg-light p-5 rounded-lg text-center">
            <h1 className="display-4">Bienvenue sur mon application React!</h1>
            <p className="lead">
              Ceci est un exemple d'utilisation de React Bootstrap avec des composants modernes.
            </p>
            <hr className="my-4" />
            <p>
              Découvrez nos fonctionnalités et produits ci-dessous.
            </p>
            <Button variant="primary" size="lg">En savoir plus</Button>
          </div>
        </Container>

        {/* Section des cartes */}
        <Container>
          <h2 className="text-center mb-4">Nos Produits</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card style={{ height: '100%' }}>
                <Card.Img variant="top" src="https://via.placeholder.com/300x200?text=Produit+1" />
                <Card.Body>
                  <Card.Title>Produit 1</Card.Title>
                  <Card.Text>
                    Description du produit 1. Ceci est un exemple de carte avec React Bootstrap.
                    Vous pouvez ajouter plus de détails ici.
                  </Card.Text>
                  <Button variant="primary">Voir détails</Button>
                </Card.Body>
                <Card.Footer className="text-muted">Prix: 99.99 €</Card.Footer>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card style={{ height: '100%' }}>
                <Card.Img variant="top" src="https://via.placeholder.com/300x200?text=Produit+2" />
                <Card.Body>
                  <Card.Title>Produit 2</Card.Title>
                  <Card.Text>
                    Description du produit 2. Ceci est un exemple de carte avec React Bootstrap.
                    Vous pouvez ajouter plus de détails ici.
                  </Card.Text>
                  <Button variant="primary">Voir détails</Button>
                </Card.Body>
                <Card.Footer className="text-muted">Prix: 149.99 €</Card.Footer>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card style={{ height: '100%' }}>
                <Card.Img variant="top" src="https://via.placeholder.com/300x200?text=Produit+3" />
                <Card.Body>
                  <Card.Title>Produit 3</Card.Title>
                  <Card.Text>
                    Description du produit 3. Ceci est un exemple de carte avec React Bootstrap.
                    Vous pouvez ajouter plus de détails ici.
                  </Card.Text>
                  <Button variant="primary">Voir détails</Button>
                </Card.Body>
                <Card.Footer className="text-muted">Prix: 199.99 €</Card.Footer>
              </Card>
            </Col>
          </Row>
        </Container>

        {/* Footer */}
        <footer className="bg-dark text-white text-center py-3 mt-5">
          <Container>
            <p className="mb-0">&copy; 2024 Mon Application React. Tous droits réservés.</p>
          </Container>
        </footer>
      </div>
    </React.Fragment>
  );
}

export default App;
