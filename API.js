function buscarCEP() {
  const cep = document.getElementById("cep").value.replace(/\D/g, "");
  if (cep.length !== 8) return;

  fetch("https://viacep.com.br/ws/" + cep + "/json/")
    .then(res => res.json())
    .then(data => {
      if (data.erro) {
        alert("CEP não encontrado!");
        return;
      }

      document.getElementById("logradouro").value = data.logradouro;
      document.getElementById("bairro").value = data.bairro;
      document.getElementById("cidade").value = data.localidade;
      document.getElementById("estado").value = data.uf;
    });
}

function salvarCliente() {
  const cliente = {
    nome: document.getElementById("nome").value,
    email: document.getElementById("email").value,
    telefone: document.getElementById("telefone").value,
    cep: document.getElementById("cep").value,
    logradouro: document.getElementById("logradouro").value,
    bairro: document.getElementById("bairro").value,
    cidade: document.getElementById("cidade").value,
    estado: document.getElementById("estado").value
  };

  localStorage.setItem("cliente", JSON.stringify(cliente));

  alert("Cliente cadastrado com sucesso!");

  buscarClima(cliente.cidade);
}

function buscarClima(cidade) {

  fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=113e086b43234d183feef7d344612aab&lang=pt_BR`
  )
    .then(res => res.json())
    .then(data => {
      console.log(data);

      let temp = (data.main.temp-273.75).toFixed(2);
      let desc = data.weather[0].description;

      let climaBox = document.getElementById("climaBox");
      climaBox.style.display = "block";

      if (temp < 15) climaBox.style.background = "blue";
      else if (temp <= 30) climaBox.style.background = "green";
      else climaBox.style.background = "red";

      const timezone = data.timezone; 
      const horaLocal = new Date(Date.now() + timezone * 1000 - (new Date().getTimezoneOffset() * 60000));

      document.getElementById("temperatura").textContent =
        "Temperatura: " + temp + "°C";

      document.getElementById("descricao").textContent =
        "Descrição: " + desc;

      document.getElementById("horaLocal").textContent =
        "Hora local: " + horaLocal.toLocaleTimeString();
    })
    .catch(err => {
      console.error(err);
      alert("Erro ao buscar clima!");
    });
}