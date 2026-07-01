import React, { useState } from "react";
import "./styles.css";

const booksData = [
  { title: "Data Science Handbook", author: "Nathen Bose", year: 2017, category: "Data Science" },
  { title: "Introduction to Machine Learning", author: "Alex", year: 2020, category: "AI" },
  { title: "Artificial Intelligence", author: "Alan Turing", year: 2019, category: "AI" },
  { title: "Python Programming", author: "John David", year: 2016, category: "Programming" }
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filteredBooks = booksData.filter((book) =>
    (book.title.toLowerCase().includes(search.toLowerCase()) ||
     book.author.toLowerCase().includes(search.toLowerCase())) &&
    (category === "" || book.category === category)
  );

  return (
    <div>
      {/* Header */}
      <header>
        <h2>Smart Library</h2>
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <div className="container">
        
        {/* Sidebar */}
        <div className="sidebar">
          <h3>Category</h3>
          <select onChange={(e) => setCategory(e.target.value)}>
            <option value="">All</option>
            <option value="AI">AI</option>
            <option value="Data Science">Data Science</option>
            <option value="Programming">Programming</option>
          </select>
        </div>

        {/* Results */}
        <div className="results">
          {filteredBooks.map((book, index) => (
            <div className="card" key={index}>
              <h4>{book.title}</h4>
              <p>{book.author}</p>
              <p>{book.year}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
