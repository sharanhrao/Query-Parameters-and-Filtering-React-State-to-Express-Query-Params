import ThreadList from "./components/ThreadList";

function App() {
  return (
    <main className="app">
      <header className="hero">
        <div>
          <p className="eyebrow">THREADBASE</p>
          <h1>Explore threads</h1>
          <p className="subtitle">
            Search and sort threads using React state, TanStack Query, Axios,
            and Express query parameters.
          </p>
        </div>
      </header>

      <ThreadList />
    </main>
  );
}

export default App;
