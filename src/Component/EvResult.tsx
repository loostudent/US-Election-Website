import React, { Component } from "react";
import axios from "axios";
import { Table, Container, Image } from "react-bootstrap";
import KamalaHarris from "../assets/images/Kamala_Harris.jpg";
import DonaldTrump from "../assets/images/Donald_Trump.jpg";
import "../App.css";

interface ResultData {
  state_name: string;
  state_abbr: string;
  ev: number;
  candidate1_votes: number;
  candidate2_votes: number;
  total_votes: number;
}

interface State {
  resultsData: ResultData[];
  totalEV: { democrat: number; republican: number };
  totalVotes: { democrat: number; republican: number };
  loading: boolean;
  error: string | null;
}

class EvResult extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      resultsData: [],
      totalEV: { democrat: 0, republican: 0 },
      totalVotes: { democrat: 0, republican: 0 },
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

      const results = response.data;

      let democratEV = 0;
      let republicanEV = 0;
      let democratVotes = 0;
      let republicanVotes = 0;

      results.forEach((item: ResultData) => {
        if (item.candidate1_votes > item.candidate2_votes) {
          democratEV += item.ev;
        } else {
          republicanEV += item.ev;
        }
        democratVotes += item.candidate1_votes;
        republicanVotes += item.candidate2_votes;
      });

      this.setState({
        resultsData: results,
        totalEV: { democrat: democratEV, republican: republicanEV },
        totalVotes: { democrat: democratVotes, republican: republicanVotes },
        loading: false,
      });
    } catch (error) {
      console.error("Error fetching results data:", error);
      this.setState({
        error: "Error fetching data. Please try again later.",
        loading: false,
      });
    }
  };

  render() {
    const { resultsData, totalEV, totalVotes, loading, error } = this.state;

    const totalVotesAll = totalVotes.democrat + totalVotes.republican;
    const candidate1Percent = Math.round(
      (totalVotes.democrat / totalVotesAll) * 100
    );
    const candidate2Percent = Math.round(
      (totalVotes.republican / totalVotesAll) * 100
    );

    return (
      <Container className="mt-4">
        <h1 className="mb-4">Election 2024 Electoral Votes</h1>

        <Table bordered>
          <tbody>
            <tr>
              <th>Candidate</th>
              <td>
                <Image src={KamalaHarris} width="80" height="80" />
                <div>Kamala Harris</div>
              </td>
              <td>
                <Image src={DonaldTrump} width="80" height="80" />
                <div>Donald Trump</div>
              </td>
            </tr>
            <tr>
              <th>Electoral Votes</th>
              <td>{totalEV.democrat}</td>
              <td>{totalEV.republican}</td>
            </tr>
            <tr>
              <th>Votes</th>
              <td className="">
                {totalVotes.democrat.toLocaleString()} [{candidate1Percent}%]
              </td>
              <td className="">
                {totalVotes.republican.toLocaleString()} [{candidate2Percent}%]
              </td>
            </tr>
          </tbody>
        </Table>

        {loading ? (
          <div className="">Loading...</div>
        ) : error ? (
          <div className=" text-danger">{error}</div>
        ) : (
          <>
            <Table bordered hover>
              <thead>
                <tr>
                  <th>State</th>
                  <th>EV</th>
                  <th>Winning Candidate</th>
                </tr>
              </thead>
              <tbody>
                {resultsData.map((item, index) => {
                  const stateCandidate1Percent = Math.round(
                    (item.candidate1_votes / item.total_votes) * 100
                  );
                  const stateCandidate2Percent = Math.round(
                    (item.candidate2_votes / item.total_votes) * 100
                  );

                  const winningCandidate =
                    item.candidate1_votes > item.candidate2_votes
                      ? "Kamala Harris"
                      : "Donald Trump";
                  const winningClass =
                    item.candidate1_votes > item.candidate2_votes
                      ? "democrat"
                      : "republican";

                  return (
                    <tr key={index} className={winningClass}>
                      <td>
                        {item.state_name} ({item.state_abbr})
                      </td>
                      <td>{item.ev}</td>
                      {/* <td className="">{stateCandidate1Percent}%</td>
                      <td className="">{stateCandidate2Percent}%</td> */}
                      <td>{winningCandidate}</td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </>
        )}
      </Container>
    );
  }
}
export default EvResult;
