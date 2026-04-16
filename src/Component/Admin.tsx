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
        error: "Error fetching data. Please try again later.",
        loading: false,
      });
    }
  };

  render() {
    const { resultsData, loading, error } = this.state;

    return (
      <Container className="mt-4">
        <h1>Admin 2024</h1>

        <Table bordered hover>
          <thead>
            <tr>
              <th>State</th>
              <th>Candidate</th>
              <th>Votes</th>
              <th>Votes</th>
              <th>Candidate</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {resultsData.map((item, index) => {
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
                  <td>
                    {" "}
                    <input value={item.candidate1_votes.toLocaleString()} />
                  </td>
                  <td>
                    <input value={item.candidate2_votes.toLocaleString()} />
                  </td>
                  <td>Donald Trump</td>
                  <td>
                    <button type="button" className="btn btn-primary">
                      Update
                    </button>
                  </td>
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
