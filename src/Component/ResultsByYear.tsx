import React, { Component } from "react";
import axios from "axios";
import { Table, Container, Spinner } from "react-bootstrap";
import "../App.css";

interface ResultData {
  state_name: string;
  state_abbr: string;
  candidate1_votes: number;
  candidate2_votes: number;
  total_votes: number;
}

interface State {
  resultsData: ResultData[];
  loading: boolean;
  error: string | null;
}

class ResultsByYear extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      resultsData: [],
      loading: true,
      error: null,
    };
  }

  componentDidMount() {
    this.fetchResultsData();
  }

  fetchResultsData = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/result_page/2024"
      );
      this.setState({ resultsData: response.data, loading: false });
    } catch (error) {
      console.error("Error fetching results data:", error);
      this.setState({
        error: "Error fetching data  try again later",
        loading: false,
      });
    }
  };

  render() {
    const { resultsData, loading, error } = this.state;

    return (
      <Container className="mt-4">
        <h1>Election 2024</h1>

        <Table bordered hover>
          <thead>
            <tr>
              <th>State</th>
              <th>Candidate</th>
              <th>Votes</th>
              <th>%</th>
              <th>%</th>
              <th>Votes</th>
              <th>Candidate</th>
            </tr>
          </thead>
          <tbody>
            {resultsData.map((item, index) => {
              const candidate1Percent = (
                (item.candidate1_votes / item.total_votes) *
                100
              ).toFixed(1);
              const candidate2Percent = (
                (item.candidate2_votes / item.total_votes) *
                100
              ).toFixed(1);

              const winningClass =
                item.candidate1_votes > item.candidate2_votes
                  ? "democrat"
                  : "republican";

              return (
                <tr key={index} className={winningClass}>
                  <td>
                    {item.state_name} ({item.state_abbr})
                  </td>
                  <td>Kamala Harris</td>
                  <td>{item.candidate1_votes.toLocaleString()}</td>
                  <td>{candidate1Percent}%</td>
                  <td>{candidate2Percent}%</td>
                  <td>{item.candidate2_votes.toLocaleString()}</td>
                  <td>Donald Trump</td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      </Container>
    );
  }
}

export default ResultsByYear;
