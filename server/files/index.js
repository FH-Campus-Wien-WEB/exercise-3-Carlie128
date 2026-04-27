function loadMovies(genre) {
  const xhr = new XMLHttpRequest();
  xhr.onload = function () {
    const mainElement = document.querySelector("main");
    mainElement.innerHTML = ''; // clear previous movies
    if (xhr.status == 200) {
      const movies = JSON.parse(xhr.responseText);
      movies.forEach(movie => {
        const article = document.createElement("article");
        article.className = "movie";

        const leftDiv = document.createElement("div");
        leftDiv.className = "movie-left";

        const heading = document.createElement("h2");
        heading.textContent = movie.Title;
        leftDiv.appendChild(heading);

        const poster = document.createElement("img");
        poster.src = movie.Poster;
        poster.alt = `Poster for ${movie.Title}`;
        leftDiv.appendChild(poster);

        article.appendChild(leftDiv);

        const rightDiv = document.createElement("div");
        rightDiv.className = "movie-right";

        const details = document.createElement("section");
        details.className = "movie-details";

        function addRow(label, value) {
          const p = document.createElement("p");
          const strong = document.createElement("strong");
          strong.textContent = label + ": ";
          const text = document.createTextNode(value ?? "");
          p.appendChild(strong);
          p.appendChild(text);
          details.appendChild(p);
        }

        addRow("Released", movie.Released);
        addRow("Runtime", movie.Runtime + " min");
        addRow("Genre", movie.Genres ? movie.Genres.join(", ") : "");
        addRow("Directors", movie.Directors ? movie.Directors.join(", ") : "");
        addRow("Writers", movie.Writers ? movie.Writers.join(", ") : "");
        addRow("Actors", movie.Actors ? movie.Actors.join(", ") : "");
        addRow("Metascore", movie.Metascore);
        addRow("IMDb Rating", movie.imdbRating);

        rightDiv.appendChild(details);

        const plot = document.createElement("p");
        plot.className = "movie-plot";
        plot.textContent = movie.plot || movie.Plot || "No plot available.";
        rightDiv.appendChild(plot);

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.onclick = function() {
          location.href = 'edit.html?imdbID=' + movie.imdbID;
        };
        rightDiv.appendChild(editButton);

        article.appendChild(rightDiv);
        mainElement.appendChild(article);
      });
    } else {
      mainElement.append(
        "Data could not be loaded, Status " +
          xhr.status +
          " - " +
          xhr.statusText
      );
    }
  };
  let url = "/movies";
  if (genre && genre !== 'All') {
    url += "?genre=" + encodeURIComponent(genre);
  }
  xhr.open("GET", url);
  xhr.send();
}

window.onload = function () {
  const xhr = new XMLHttpRequest();
  xhr.onload = function () {
    if (xhr.status == 200) {
      const genres = JSON.parse(xhr.responseText);
      const nav = document.querySelector("nav");

      // Add "Add new movie" button
      const addButton = document.createElement("button");
      addButton.textContent = "Add new movie";
      addButton.onclick = () => window.location.href = '/add.html';
      nav.appendChild(addButton);

      // Add "All" button
      const allButton = document.createElement("button");
      allButton.textContent = "All";
      allButton.onclick = () => loadMovies();
      nav.appendChild(allButton);

      // Add genre buttons
      genres.forEach(genre => {
        const button = document.createElement("button");
        button.textContent = genre;
        button.onclick = () => loadMovies(genre);
        nav.appendChild(button);
      });

      // Load all movies initially
      loadMovies();
    } else {
      console.error("Failed to load genres");
    }
  };
  xhr.open("GET", "/genres");
  xhr.send();
};
