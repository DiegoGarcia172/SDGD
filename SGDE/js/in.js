
    document.getElementById('loginForm').addEventListener('submit', function(event) {
      event.preventDefault(); 
      const user = document.getElementById("username").value;
      const pass = document.getElementById("password").value;
      const error = document.getElementById("error");
      error.textContent = "";
      const users = {
        "estudiante": { pass: "4321", panel: "Panel_Estudiante/index.html" },
        "administrativo": { pass: "0000", panel: "Panel_Administrativo/index.html" }
      };
      if (users[user] && users[user].pass === pass) {
        window.location.href = users[user].panel;
      } else {
        error.textContent = "Usuario o contraseña incorrectos.";
      }
    });