import Header from "./components/Header";
import EventCard from "./components/EventCard";
import "./App.css"
import { useState, useEffect } from "react";

function App() {
  const university = "University of Prishtina";
  const numberOfEvents = 6;

  // const getMessage = () => {
  //   return "Welcome to CampusHub!"
  // }

  const [counter, setCounter] = useState(0);
  const [likes, setLikes] = useState(0);

  const [search, setSearch] = useState("");
  const [name, setName] = useState("");

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useEffect(() => {
  //   console.log("Component rendered")
  // })

  useEffect(() => {
    console.log("Component done")
  }, [])

  useEffect(() => {
    console.log("counter changed")
  }, [counter])

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        console.log("response", response)
        if (!response.ok) {
          throw new Error("Something was wrong while fetching")
        }
        return response.json();
      })
      .then((data) => {
        console.log("data", data)
        setPosts(data)
      })
      .catch((error) => {
        console.log(error) 
        setError(error.message)
      })
      .finally(() => {
        setLoading(false);
      })
  }, [])

  console.log("array", posts)
  const events = [
    { id: 1, name: "Web Development Workshop" },
    { id: 2, name: "Programming Club Meeting" },
    { id: 3, name: "Career Day" }
  ];

  const isLoggedin = true;

  function handleSubmit(e) {
    e.preventDefault();

    alert(`Hello, ${name}`);
    setName("")
  }

  if (loading) {
    return <p>Loading...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <>
      {/* <h1 className="heading">{getMessage()}</h1> */}
      <Header />
      <img src="./assets/hero.png" alt="Hero image" />
      <br />
      <p>{university}</p>
      <p>Number of events: {numberOfEvents}</p>
      <p>{10 + 5}</p>

      <div>
        <h2>Counter: {counter}</h2>
        <button onClick={() => setCounter(counter + 1)}>Add count</button>
      </div>

      <div>
        <h2>Likes: {likes}</h2>
        <button onClick={() => setLikes(likes + 1)}>Add like</button>
      </div>

      <div>
        {events.map((event) => (
          <p key={event.id}>{event.name}</p>
        ))}
      </div>

      <div>
        {isLoggedin && (<h2>Welcome back</h2>)}
        {isLoggedin ?
          (
            <p>You are logged in</p>
          ) : (
            <p>Please log in!</p>
          )}
      </div>

      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => {
            console.log("event", e);
            setSearch(e.target.value)
          }}
          placeholder="Search something..."
        />
        <p>Search result: {search}</p>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type name..."
        />

        <button type="submit">Submit</button>
      </form>

      <div>
        <h2>Postimet</h2>

        {posts.slice(0, 5).map(post => (
          <div key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>

      <EventCard
        name="Web Development Workshop"
        date="December 7"
        description="Learn Web Development"
      />

      <EventCard
        name="Programming Club Meeting"
        date="December 10"
        description="Learn more about programming"
      />

      <EventCard
        name="Career Day"
        date="December 7"
        description="Learn more about jobs"
      />
    </>

  )
}

export default App;