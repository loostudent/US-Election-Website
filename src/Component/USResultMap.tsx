import React from "react";

interface ResultData {
  state_name: string;
  state_abbr: string;
  candidate1_votes: number;
  candidate2_votes: number;
}

interface Props {
  resultsData: ResultData[];
}

const USResultMap: React.FC<Props> = ({ resultsData }) => {
  const getStateColor = (stateAbbr: string) => {
    const stateResult = resultsData.find(
      (result) => result.state_abbr === stateAbbr
    );

    if (!stateResult) return "#D3D3D3";

    return stateResult.candidate1_votes > stateResult.candidate2_votes
      ? "blue"
      : "red";
  };

  return (
    <>
      <iframe
        src="/usMap.html"
        title="US Map"
        style={{ width: "100%", height: "600px", border: "none" }}
        onLoad={(e) => {
          setTimeout(() => {
            const iframe = e.target as HTMLIFrameElement;
            const iframeDocument =
              iframe.contentDocument || iframe.contentWindow?.document;

            if (iframeDocument) {
              resultsData.forEach((result) => {
                const state = iframeDocument.getElementById(result.state_abbr);
                if (state) {
                  (state as HTMLElement).style.fill = getStateColor(
                    result.state_abbr
                  );
                }
              });
            }
          }, 100);
        }}
      ></iframe>
    </>
  );
};

export default USResultMap;
