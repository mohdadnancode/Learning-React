

function UserGreeting(props) {
  if (props.isLoggedIn) {
    return <h3 style={{ color: "teal" }}>Welcome {props.username}</h3>;
  } else {
    return <h3 style={{ color: "crimson" }}>Login to continue</h3>;
  }
}
export default UserGreeting;
