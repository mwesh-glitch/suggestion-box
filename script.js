// Background Slideshow
const backgrounds = ["jpeg4.jpeg", "jpeg2.jpeg", "jpeg3.jpeg", "jpeg.jpeg"];
let bgIndex = 0;

function changeBackground() {
  document.body.style.backgroundImage = `url(${backgrounds[bgIndex]})`;
  bgIndex = (bgIndex + 1) % backgrounds.length;
}
setInterval(changeBackground, 5000);
changeBackground();


const form = document.getElementById('submit-form');
const postsContainer = document.getElementById('posts-container');
let posts = [];

form.addEventListener('submit', function (e) {
  e.preventDefault();

  
  const name = document.getElementById('name').value.trim() || 'Anonymous';
  const type = document.getElementById('type').value;
  const message = document.getElementById('message').value.trim();

  
  if (!message) {
    alert("⚠️ Please write a message before submitting.");
    return;
  }

  const post = {
    id: Date.now(),
    name,
    type,
    message,
    votes: 0,
    comments: []
  };

  posts.unshift(post);
  renderPosts();

  form.reset();
});


function renderPosts() {
  postsContainer.innerHTML = '';

  posts.forEach(post => {
    const div = document.createElement('div');
    div.className = 'post';

    
    div.innerHTML = `
      <p><strong>${post.type === 'complaint' ? 'Complaint' : 'Suggestion'} by ${post.name}</strong></p>
      <p>${post.message}</p>
      <div class="meta">Votes: <span id="vote-${post.id}">${post.votes}</span></div>
      <div class="vote">
        <button onclick="upvote(${post.id})">Upvote</button>
      </div>
      <div class="comment-box">
        <input type="text" id="comment-input-${post.id}" placeholder="Add a comment..." />
        <button onclick="addComment(${post.id})">Comment</button>
        <div id="comments-${post.id}">
          ${post.comments.map(c => `<div class="comment">${c}</div>`).join('')}
        </div>
      </div>
    `;

    postsContainer.appendChild(div);
  });
}


function upvote(id) {
  const post = posts.find(p => p.id === id);
  if (post) {
    post.votes++;
    renderPosts();
  }
}

function addComment(id) {
  const input = document.getElementById(`comment-input-${id}`);
  const comment = input.value.trim();
  if (!comment) return;

  const post = posts.find(p => p.id === id);
  if (post) {
    post.comments.push(comment);
    input.value = ''; 
    renderPosts();
  }
}
