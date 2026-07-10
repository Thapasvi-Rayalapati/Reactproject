import { useState } from "react";

function Authentication() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (name === "") {
      alert("Enter Name");
      return;
    }

    if (!email.includes("@")) {
      alert("Enter Valid Email");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    alert("Authentication Successful");
  }

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "300px",
          margin: "auto",
          padding: "20px",
          border: "1px solid gray",
          borderRadius: "8px",
        }}
      >
        <h2>Authentication</h2>

        <label>Name</label>
        <br />
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "90%", padding: "8px", margin: "8px 0" }}/>

        <br />
        <label>Email</label>
        <br />
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "90%", padding: "8px", margin: "8px 0" }}/>

        <br />

        <label>Password</label>
        <br />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "90%", padding: "8px", margin: "8px 0" }}/>

        <br />
        <button
          type="submit"
          style={{
            padding: "8px 20px",
            backgroundColor: "navy",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >Submit</button>
      </form>
    </div>
  );
}

export default Authentication;