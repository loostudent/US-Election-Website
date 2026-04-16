import React, { useState } from "react";
import axios from "axios";
import { Table, Button, Form, Container } from "react-bootstrap";

interface StateData {
  name: string;
  abbr: string;
  capital: string;
  region: string;
  ev: number;
}

interface CandidateData {
  candidate_name: string;
  candidate_party: string;
}

interface ResultData {
  year: number;
  state_name: string;
  candidate_name: string;
  votes: number;
}

function Routes() {
  const [stateData, setStateData] = useState<StateData[]>([]);
  const [candidateData, setCandidateData] = useState<CandidateData[]>([]);
  const [resultData, setResultData] = useState<ResultData[]>([]);
  const [jsonResponse, setJsonResponse] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleFetchStates = async () => {
    try {
      const response = await axios.get<StateData[]>(
        "http://localhost:5000/states"
      );
      setStateData(response.data);
      setJsonResponse(JSON.stringify(response.data, null, 2));
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.error || err.message || "Failed to fetch states";
      setError(errorMessage);
      setJsonResponse(`Error: ${errorMessage}`);
    }
  };

  const handleFetchCandidates = async () => {
    try {
      const response = await axios.get<CandidateData[]>(
        "http://localhost:5000/candidates"
      );
      setCandidateData(response.data);
      setJsonResponse(JSON.stringify(response.data, null, 2));
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.error ||
        err.message ||
        "Failed to fetch candidates";
      setError(errorMessage);
      setJsonResponse(`Error: ${errorMessage}`);
    }
  };

  const handleFetchResults = async () => {
    try {
      const response = await axios.get<ResultData[]>(
        "http://localhost:5000/results/2024"
      );
      setResultData(response.data);
      setJsonResponse(JSON.stringify(response.data, null, 2));
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.error || err.message || "Failed to fetch results";
      setError(errorMessage);
      setJsonResponse(`Error: ${errorMessage}`);
    }
  };

  return (
    <Container className="mt-4">
      <h1>Routes</h1>
      <hr />
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Description</th>
            <th>Route</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Get states</td>
            <td>
              <a
                href="http://localhost:5000/states"
                target="_blank"
                rel="noopener noreferrer"
              >
                /states
              </a>
            </td>
            <td>
              <Button variant="primary" onClick={handleFetchStates}>
                Get
              </Button>
            </td>
          </tr>
          <tr>
            <td>Get candidates</td>
            <td>
              <a
                href="http://localhost:5000/candidates"
                target="_blank"
                rel="noopener noreferrer"
              >
                /candidates
              </a>
            </td>
            <td>
              <Button variant="primary" onClick={handleFetchCandidates}>
                Get
              </Button>
            </td>
          </tr>
          <tr>
            <td>Get results by year</td>
            <td>
              <a
                href="http://localhost:5000/results/2024"
                target="_blank"
                rel="noopener noreferrer"
              >
                /results/2024
              </a>
            </td>
            <td>
              <Button variant="primary" onClick={handleFetchResults}>
                Get
              </Button>
            </td>
          </tr>
        </tbody>
      </Table>

      {jsonResponse && (
        <div className="mt-4">
          <h5>JSON Response for route:</h5>
          <Form.Control as="textarea" rows={20} value={jsonResponse} readOnly />
        </div>
      )}
    </Container>
  );
}

export default Routes;
