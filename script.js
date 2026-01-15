const searchBtn = document.getElementById("searchBtn");
const usernameInput = document.getElementById("usernameInput");
const errorDiv = document.getElementById("error");
const profileDiv = document.getElementById("profile");
const reposDiv = document.getElementById("repos");

searchBtn.addEventListener("click", searchUser);
usernameInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") searchUser();
});

function searchUser() {
  const username = usernameInput.value.trim();
  errorDiv.textContent = "";
  profileDiv.innerHTML = "";
  reposDiv.innerHTML = "";

  if (username === "") {
    alert("Please enter a GitHub username");
    return;
  }

  fetch(`https://api.github.com/users/${username}`)
    .then(res => {
      if (!res.ok) throw new Error("User not found");
      return res.json();
    })
    .then(user => {
      showProfile(user);
      return fetch(`https://api.github.com/users/${username}/repos`);
    })
    .then(res => res.json())
    .then(repos => showRepos(repos))
    .catch(err => errorDiv.textContent = err.message);
}

function showProfile(user) {
  profileDiv.innerHTML = `
    <div class="profile">
      <img src="${user.avatar_url}">
      <div class="profile-details">
        <p><b>${user.name || "No Name"}</b> (@${user.login})</p>
        <p>${user.bio || "No bio available"}</p>
        <p>📍 ${user.location || "N/A"}</p>
        <p>👥 ${user.followers} Followers | ${user.following} Following</p>
        <a href="${user.html_url}" target="_blank">View GitHub Profile</a>
      </div>
    </div>
  `;
}

function showRepos(repos) {
  reposDiv.innerHTML = "<h2>📦 Public Repositories</h2>";
  repos.forEach(repo => {
    reposDiv.innerHTML += `
      <div class="repo">
        <a href="${repo.html_url}" target="_blank">${repo.name}</a>
        <p>${repo.description || "No description"}</p>
        <p>⭐ ${repo.stargazers_count}</p>
      </div>
    `;
  });
}