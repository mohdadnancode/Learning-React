import { useState } from "react";

function LoggedIn() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <p>{isLoggedIn ? "Welcome Adnan" : "Please Login In"}</p>
      <button onClick={() => setIsLoggedIn(prev => !prev)}>
        {isLoggedIn? "Logout" : "Login"}
    </button>
    </div>
  );
}

export default LoggedIn;
