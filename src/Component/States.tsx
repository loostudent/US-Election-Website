import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Container } from "react-bootstrap";

interface StateData {
  name: string;
  abbr: string;
  capital: string;
  ev: number;
}

function States() {
  const [stateData, setStateData] = useState<StateData[]>([]);
  const [sortOrder, setSortOrder] = useState<{
    column: string;
    order: "asc" | "desc";
  }>({
    column: "ev",
    order: "asc",
  });

  const fetchStates = async () => {
    try {
      const response = await axios.get("http://localhost:5000/states");
      setStateData(response.data);
    } catch (error) {
      console.error("Error fetching states:", error);
    }
  };

  useEffect(() => {
    fetchStates();
  }, []);

  const sortByColumn = (column: keyof StateData) => {
    const newOrder =
      sortOrder.column === column && sortOrder.order === "asc" ? "desc" : "asc";

    const sortedData = [...stateData].sort((a, b) => {
      return newOrder === "asc"
        ? a[column] > b[column]
          ? 1
          : -1
        : a[column] < b[column]
        ? 1
        : -1;
    });

    setStateData(sortedData);
    setSortOrder({ column, order: newOrder });
  };

  return (
    <Container className="mt-4">
      <h1>States</h1>
      <hr />
      <Table striped bordered hover>
        <thead>
          <tr>
            <th onClick={() => sortByColumn("name")}>Name*</th>
            <th>Abbr</th>
            <th>Capital</th>
            <th onClick={() => sortByColumn("ev")}>Electoral Votes* (EV)</th>
          </tr>
        </thead>
        <tbody>
          {stateData.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.abbr}</td>
              <td>
                <a href={`http://localhost:5000/capital`}>/{item.capital}</a>
              </td>
              <td>{item.ev}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default States;
