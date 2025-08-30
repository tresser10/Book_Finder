import React, { useReducer } from "react";
import "./App.css";
import 'css-doodle';
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import { BookContext } from "./context/BookContext";
import { bookReducer, initialState } from "./context/bookReducer";

function App() {
  const [state, dispatch] = useReducer(bookReducer, initialState);

  return (
    <BookContext.Provider value={{ state, dispatch }}>
      <div className="App">
        <h1>📚 Book Finder</h1>
        <SearchBar />
        <BookList />
      </div>
    </BookContext.Provider>
  );
}



export default App;
