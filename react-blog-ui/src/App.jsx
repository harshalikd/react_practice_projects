import { useState } from "react";
import posts from "./data/posts.json";
import BlogCard from "./components/BlogCard";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <h1>React Blog UI</h1>

      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
      />

      <Filter setSelectedCategory={setSelectedCategory} />

      <div className="cards">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <BlogCard
              key={post.id}
              title={post.title}
              category={post.category}
            />
          ))
        ) : (
          <p>No posts found</p>
        )}
      </div>
    </div>
  );
}

export default App;
