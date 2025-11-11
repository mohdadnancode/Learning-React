import React from "react";


//Functional component
function functionalComp() {
  return (
    <>
      <header>
        <h1>Functional Component</h1>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact</li>
        </ul>
      </header>
    </>
  );
}
// export default functionalComp;



//Class component
class ClassComp extends React.Component {
  render() {
    return (
      <>
        <header>
          <h1>Class Component</h1>
          <ul>
            <li>Apple</li>
            <li>Orange</li>
            <li>Banana</li>
            <li>Cherry</li>
          </ul>
        </header>
      </>
    );
  }
}
// export default ClassComp;
