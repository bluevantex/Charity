import React, { useState } from "react";

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);


  const handleSubmit = (e) => {}
  return (
    <div className=" h-screen flex justify-center items-center  ">
      <form className="w-fit max-auto flex flex-column gap-4">
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border w-100 rouded-xl h-10 indent-2"
          type="email"
          placeholder="Enter Your Email"
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border w-100 rouded-xl h-10 indent-2"
          type="password"
          placeholder="Enter Your Password"
        />
        {error && <p className="text-red-800"> Please fill out the form </p>}

        <button onClick={handleSubmit}> Submit </button>
      </form>
    </div>
  );
};

export default Auth;
