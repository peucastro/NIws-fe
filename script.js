// Exercise 3: This script will fetch news articles from the API and display them on the page.
// your task: complete the code to fetch the news and show them as cards.

document.addEventListener("DOMContentLoaded", () => {
  // 1. Get the articles grid element from the page
  var articlesGrid = document.getElementById("articles-grid");
  var apiUrl = "https://niws-be-962517862006.europe-southwest1.run.app/news";

  // 2. Fetch the news from the API
  function loadArticles() {
    fetch(apiUrl)
      .then(function (response) {
        // 3. Handle any error
        return response.json();
      })
      .then(function (newsList) {
        // 4. Loop through the news and create the article cards
        articlesGrid.innerHTML = "";
        newsList.forEach(function (article) {
          // Create the article card
          // var card = document.createElement('article');
          // card.className = 'article-card';
          // ... add title, body, author ...
          // articlesGrid.appendChild(card);
        });
      })
      .catch(function (error) {
        // 5. If there is an error, show a message in the articlesGrid
        articlesGrid.innerHTML = "<p>Failed to load articles.</p>";
        console.error("Error fetching news:", error);
      });
  }

  loadArticles();

  // Exercise 4: Send a POST request to the backend to create a new article
  // Select the form element by its ID, class, or tag
  const form = document.querySelector("form"); // or use '#myForm' for an ID

  // Check if the form exists before working with it
  if (form) {
    // The form exists, so you can safely add event listeners or manipulate it
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // Prevent the default form submission
      // ...handle form data here...
    });
  }
});
