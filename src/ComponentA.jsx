import { useState, createContext } from "react";
import ComponentB from "./ComponentB";

export const UserContext = createContext();
const Provider = UserContext.Provider;

function ComponentA() {
  const [user, setUser] = useState("BroCode");
  
  return (
    <div className="box">
      <h1>ComponentA</h1>
      <h2>{`Hello ${user}`}</h2>
      <Provider value={user}>
        <ComponentB />
      </Provider>
    </div>
  )
}

export default ComponentA;