const authBox = document.querySelector("#auth");
const current = JSON.parse(localStorage.getItem("currentUser") ?? "null");

if (current) {
  const name = document.createElement("span");
  name.className = "auth-name";
  name.textContent = `Hi, ${current.name}`;

  const out = document.createElement("button");
  out.className = "auth-btn";
  out.textContent = "Log out";
  out.addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    location.reload();
  });

  authBox.replaceChildren(name, out);
}
