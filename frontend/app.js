const API = "http://127.0.0.1:8000";

// REGISTER
function register() {
  fetch(API + "/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("reg_email").value,
      password: document.getElementById("reg_pass").value
    })
  })
  .then(res => res.json())
  .then(data => alert(JSON.stringify(data)));
}

// LOGIN
function login() {
  fetch(API + "/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("login_email").value,
      password: document.getElementById("login_pass").value
    })
  })
  .then(res => res.json())
  .then(data => alert(JSON.stringify(data)));
}

// POST JOB
function postJob() {
  fetch(API + "/jobs", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      title: document.getElementById("title").value,
      description: document.getElementById("desc").value,
      location: document.getElementById("loc").value,
      salary: document.getElementById("salary").value
    })
  })
  .then(res => res.json())
  .then(data => alert(JSON.stringify(data)));
}

// GET JOBS
function getJobs() {
  fetch(API + "/jobs")
  .then(res => res.json())
  .then(data => {
    let html = "";
    data.forEach(job => {
      html += `<p>${job.title} - ${job.location}</p>`;
    });
    document.getElementById("jobs").innerHTML = html;
  });
}