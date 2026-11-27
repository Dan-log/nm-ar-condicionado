import './style.css';

document.querySelector('#app').innerHTML = `
  <header>
    <h1>N&M Ar Condicionado</h1>
    <p>Instalação, manutenção e higienização de ar-condicionado</p>
  </header>
  <main>
    <section class="card">
      <h2>Verificação do sistema</h2>
      <p id="status-api">Verificando status da API...</p>
    </section>
    <section class="card">
      <h2>Nossos serviços</h2>
      <ul>
        <li>Instalação de ar-condicionado</li>
        <li>Manutenção preventiva e corretiva</li>
        <li>Higienização de equipamentos</li>
        <li>Reparos e assistência técnica</li>
      </ul>
    </section>
  </main>
  <footer><p>&copy; N&M Ar Condicionado</p></footer>
`;

async function verificarAPI() {
  const status = document.querySelector('#status-api');
  try {
    const resposta = await fetch('/api/health');
    if (!resposta.ok) throw new Error('Falha ao consultar a API');
    const dados = await resposta.json();
    status.textContent = `Status da API: ${dados.status}`;
    status.classList.add('ok');
  } catch (erro) {
    status.textContent = 'Status da API: indisponível';
    status.classList.add('erro');
    console.error(erro);
  }
}

verificarAPI();
