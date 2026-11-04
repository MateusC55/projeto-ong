document.querySelector('#app').innerHTML = `
  <div>
    <h1>Projeto Integrador - ONG</h1>
    <p id="status-api">Carregando status da API...</p>
  </div>
`

fetch('/api/health')
  .then(response => response.json())
  .then(data => {
    document.querySelector('#status-api').innerHTML = `
      Status da API: <strong>${data.status}</strong><br>
      Data e Hora: ${data.timestamp}
    `;
  })
  .catch(error => {
    document.querySelector('#status-api').innerText = 'Erro ao conectar com a API.';
  });