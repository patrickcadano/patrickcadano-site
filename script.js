const channelId = "UC0A7J2ETxx-K5jFUAZAms4w";
const apiKey = "egeg7ts8zvxbigv89hfvzr1xqwjfw50k7n8l7kft";
const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}&api_key=${apiKey}&count=5`;

fetch(apiUrl)
  .then(response => response.json())
  .then(data => {
    const latestVideo = data.items.find(item => !item.link.includes('/shorts/'));
    const videoId = latestVideo.link.match(/v=([^&]+)/)[1];
    document.getElementById("latest-video").innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}" width="100%" height="360" frameborder="0" allowfullscreen></iframe>`;
  })
  .catch(error => console.error("Something broke:", error));

function showPoem(poems, key) {
  const poem = poems[key];
  const html = poem.paragraphs.map(p => `<p>${p}</p>`).join("");
  document.getElementById("featured-poem").innerHTML = `
    <h3>${poem.title}</h3>
    ${html}
    <a href="${poem.link}" class="card-meta">permalink ↗</a>
  `;
}

fetch("poems.json")
  .then(response => response.json())
  .then(poems => {
    document.querySelectorAll(".poem-list a").forEach(link => {
      link.addEventListener("click", function(event) {
        event.preventDefault();
        document.querySelectorAll(".poem-list a").forEach(l => l.classList.remove("active"));
        this.classList.add("active");
        const key = this.dataset.poem;
        showPoem(poems, key);
      });
    });

    const defaultLink = document.querySelector('.poem-list a[data-poem="notification"]');
    if (defaultLink) defaultLink.classList.add("active");
  })
  .catch(error => console.error("Something broke:", error));
