import { useRouter } from "next/navigation";

import { useState } from "react";

const FooddeliveryLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      setError(true);
      return false;
    } else {
      setError(false);
      console.log("Email:", email);
      console.log("Password:", password);
      // TODO: Add login API call or redirect
    }

    let response = await fetch("http://localhost:3000/api/food", {
      method: "POST",
      body: JSON.stringify({ email, password, login: true }),
    });
    response = await response.json();
      if (response.success) {
      const { result } = response;
      delete result.password;
      localStorage.setItem("resturentUser", JSON.stringify(result));
      router.push("/food-delivery/dashboard");
    }
    else {
      alert("login failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h3>Login Component</h3>

      <div className="input-wrapper">
        <input
          className="input-field"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          placeholder="Enter email id"
        />
        {error && !email && (
          <span className="error-text">⚠️ Please enter your email.</span>
        )}
      </div>

      <div className="input-wrapper">
        <input
          className="input-field"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Enter the password"
        />
        {error && !password && (
          <span className="error-text">⚠️ Please enter your password.</span>
        )}
      </div>

      <div className="input-wrapper">
        <button onClick={handleLogin} className="button">
          Login
        </button>
      </div>
    </div>
  );
};

export default FooddeliveryLogin;
