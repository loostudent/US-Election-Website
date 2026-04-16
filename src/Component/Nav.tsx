import React from "react";
import { Container, Row, Col, Button, Card, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import UsLogo from "/src/assets/images/2024.png";

function Nav() {
  return (
    <Container>
      <nav>
        <img src={UsLogo} alt="Logo" width={60} height={60} />
        <Link to="/">Routes</Link> | <Link to="/states">States</Link> |{" "}
        <Link to="/Candidates">Candidates</Link> |{" "}
        <Link to="/ResultsByYear">Results 2024</Link> |{" "}
        <Link to="/EvResult">EV results</Link> |{" "}
        <Link to="/USResultMap">Results map</Link> |
        <Link to="/stats">Stats</Link> |<Link to="/login">Login --Admin</Link>{" "}
      </nav>
    </Container>
  );
}

export default Nav;
