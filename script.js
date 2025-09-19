document.getElementById("registroForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const email = document.getElementById("email").value.trim();
  const clave = document.getElementById("clave").value.trim();

  // Validar nombre
  if (usuario.length < 3) {
    alert("El nombre debe tener al menos 3 caracteres.");
    return;
  }

  // Validar correo
  const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!correoRegex.test(email)) {
    alert("Por favor ingrese un correo válido.");
    return;
  }

  // Validar contraseña
  if (clave.length < 8) {
    alert("La contraseña debe tener mínimo 8 caracteres.");
    return;
  }

  alert("Registro Guardado");
  this.reset();
});
