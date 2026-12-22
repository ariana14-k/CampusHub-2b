function App() {
  return (
    <div>
      <Messages />
      <Profile/>
    </div>
  )
}

export default App;

function Messages() {
  const array = ["Hello", "Welcome", "Goodbye"];

  return (
    <div>
      {array.map((el, index) => (
        <p key={index} >{el}</p>
      ))}
    </div>
  )
}

function Profile() {
  return (
    <ProfileInfo 
      emri="Filan Fisteku"
      profesioni="Profesor"
    />
  )
}

function ProfileInfo({emri, profesioni}) {
  return (
    <div>
      <p>Emri: {emri}</p>
      <p>Profesioni: {profesioni}</p>
    </div>
  )
}