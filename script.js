// Aluno: Kaio Moraes Silva
// Projeto 4 - JavaScript Puro + Web Services + API IBGE

const listaEstados = document.getElementById("listaEstados");
const statusTexto = document.getElementById("status");

fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados")
  .then((response) => response.json())
  .then((estados) => {
    statusTexto.textContent = `Total de estados: ${estados.length}`;

    estados.forEach((estado) => {
      const li = document.createElement("li");
      li.textContent = `${estado.nome} (${estado.sigla})`;
      listaEstados.appendChild(li);
    });
  })
  .catch((erro) => {
    statusTexto.textContent = "Erro ao buscar estados na API do IBGE.";
    console.error("Erro ao buscar estados:", erro);
  });
