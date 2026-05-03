function showDetails(title, description) {
  alert(title + ": " + description);
}


let form = document.getElementById("form");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let event = document.getElementById("event").value;

    let div = document.createElement("div");
    div.className = "alert alert-success mt-3";

    div.innerHTML =
      "<h5>Registered!</h5>" +
      "<p>Name: " + name + "</p>" +
      "<p>Email: " + email + "</p>" +
      "<p>Event: " + event + "</p>";

    document.getElementById("output").appendChild(div);
  });
}