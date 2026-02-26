import React from "react";

const DonorResponse = () => {

  const handleResponse = async (status) => {
    try {
      const response = await fetch("http://127.0.0.1:5000/respond", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          emergency_id: 1,
          donor_id: 1,
          status: status
        })
      });

      const data = await response.json();
      alert(data.message);

    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Emergency Blood Request</h2>
      <p>Blood Group: O+</p>
      <p>Location: Coimbatore</p>
      <p>Hospital: Ganga Hospital</p>

      <button onClick={() => handleResponse("Accepted")}
        style={{ marginRight: "20px", padding: "10px 20px" }}>
        Accept
      </button>

      <button onClick={() => handleResponse("Rejected")}
        style={{ padding: "10px 20px" }}>
        Reject
      </button>
    </div>
  );
};

export default DonorResponse;
