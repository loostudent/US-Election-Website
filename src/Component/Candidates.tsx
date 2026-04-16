import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Container, Spinner } from "react-bootstrap";
import "../App.css";
import DonaldTrump from "../assets/images/Donald_Trump.jpg";
import JosephBiden from "../assets/images/Joseph_Biden.jpg";
import KamalaHarris from "../assets/images/Kamala_Harris.jpg";
import RepublicanLogo from "../assets/images/republican.png";
import DemocratLogo from "../assets/images/democrat.png";

interface CandidateData {
  candidate_name: string;
  candidate_party: string;
}

function Candidate() {
  const [candidateData, setCandidateData] = useState<CandidateData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/candidates")
      .then((response) => {
        setCandidateData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error:", error);
        setLoading(false);
      });
  }, []);

  const getImage = (name: string) => {
    switch (name) {
      case "Donald Trump":
        return DonaldTrump;
      case "Joseph Biden":
        return JosephBiden;
      case "Kamala Harris":
        return KamalaHarris;
      default:
        return "";
    }
  };

  const getPartyLogo = (party: string) => {
    return party.toLowerCase() === "republican" ? RepublicanLogo : DemocratLogo;
  };

  return (
    <Container className="mt-4">
      <h1>Candidates</h1>
      <hr />
      {loading ? (
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      ) : (
        <Table bordered hover>
          <thead>
            <tr>
              <th>Name</th>
              <th>Party</th>
            </tr>
          </thead>
          <tbody>
            {candidateData.map((item, index) => (
              <tr
                key={index}
                className={
                  item.candidate_party.toLowerCase() === "republican"
                    ? "republican"
                    : "democrat"
                }
              >
                <td>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <img
                      src={getImage(item.candidate_name)}
                      alt={item.candidate_name}
                      style={{
                        width: "60px",
                        height: "60px",
                        marginRight: "10px",
                      }}
                    />
                    <span style={{ fontSize: "18px", fontWeight: "bold" }}>
                      {item.candidate_name}
                    </span>
                  </div>
                </td>

                <td>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <img
                      src={getPartyLogo(item.candidate_party)}
                      alt={item.candidate_party}
                      style={{
                        width: "40px",
                        height: "40px",
                        marginRight: "10px",
                      }}
                    />
                    <span style={{ fontSize: "18px", fontWeight: "bold" }}>
                      {item.candidate_party}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
}

export default Candidate;
