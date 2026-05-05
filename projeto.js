function agendar() { //pegar os valores dos campos do formulário.
  const nome = document.getElementById("nome").value;
  const data = document.getElementById("data").value;
  const horario = document.getElementById("horario").value;
  const serviço = document.getElementById("serviço").value;
  const msg = document.getElementById("mensagem");

 // verificar se os campos estão preenchidos.
  if (!nome || !data || !horario || !serviço) {
    msg.textContent = "Preencha todos os campos!";
    msg.style.color = "red";
    return;
  }
// verificar se o horario esta ocupado.
  let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];

  const conflito = agendamentos.find(a => a.data === data && a.serviço === serviço && a.horario === horario);

  if (conflito) {
    alert("Esse horário já está ocupado!");
  
    return;
  }
  // REDIRECIONAR PARA WHATSAPP
  const numero = "5583991793600"; // <-- coloca seu número aqui (com DDD e 55)
  const texto = `Olá! Meu nome é ${nome} e acabei de agendar um(a) ${serviço}.\nData: ${data}\nHorário: ${horario}`;
  
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

  window.open(url, "_blank"); // abre o WhatsApp
  agendamentos.push({ nome, data, horario, serviço });

  localStorage.setItem("agendamentos", JSON.stringify(agendamentos));

  msg.textContent = "Agendamento realizado!";
  msg.style.color = "green";

  listar();
}