const nome = document.getElementById("nome");
const categoria = document.getElementById("categoria");
const ano = document.getElementById("ano");
const valor = document.getElementById("valor");
const condicao = document.getElementById("condicao");
const localItem = document.getElementById("local");
const descricao = document.getElementById("descricao");
const imagem = document.getElementById("imagem");
const salvarBtn = document.getElementById("salvarBtn");
const lista = document.getElementById("lista");
const busca = document.getElementById("busca");
const filtroCategoria = document.getElementById("filtroCategoria");
const ordenarPor = document.getElementById("ordenarPor");

const totalItens = document.getElementById("totalItens");
const totalCategorias = document.getElementById("totalCategorias");
const valorTotal = document.getElementById("valorTotal");

let colecao = JSON.parse(localStorage.getItem("colecao")) || [];

// Renderização principal
function render() {
  lista.innerHTML = "";
  let dados = [...colecao];

  // Filtro por busca
  const termo = busca.value.toLowerCase();
  dados = dados.filter(i => i.nome.toLowerCase().includes(termo));

  // Filtro por categoria
  if (filtroCategoria.value) {
    dados = dados.filter(i => i.categoria === filtroCategoria.value);
  }

  // Ordenação
  dados.sort((a, b) => (a[ordenarPor.value] > b[ordenarPor.value] ? 1 : -1));

  dados.forEach((item, index) => {
    const card = document.createElement("div");
    card.classList.add("item-card");
    card.innerHTML = `
      <img src="${item.imagem}" alt="${item.nome}">
      <div class="info">
        <h3>${item.nome}</h3>
        <p><b>Categoria:</b> ${item.categoria}</p>
        <p><b>Ano:</b> ${item.ano || "—"}</p>
        <p><b>Valor:</b> R$ ${item.valor || "—"}</p>
        <button onclick="verItem(${index})">Ver</button>
        <button onclick="remover(${index})">Remover</button>
      </div>
    `;
    lista.appendChild(card);
  });

  atualizarEstatisticas();
  atualizarFiltroCategorias();
}

function atualizarEstatisticas() {
  totalItens.textContent = colecao.length;
  const categoriasUnicas = [...new Set(colecao.map(i => i.categoria))];
  totalCategorias.textContent = categoriasUnicas.length;
  valorTotal.textContent = colecao.reduce((acc, i) => acc + Number(i.valor || 0), 0).toFixed(2);
}

function atualizarFiltroCategorias() {
  const categorias = [...new Set(colecao.map(i => i.categoria))];
  filtroCategoria.innerHTML = `<option value="">Todas as categorias</option>`;
  categorias.forEach(cat => {
    const opt = document.createElement("option");
    opt.textContent = cat;
    filtroCategoria.appendChild(opt);
  });
}

// Adicionar novo item
salvarBtn.addEventListener("click", () => {
  const reader = new FileReader();
  const file = imagem.files[0];
  if (!nome.value || !categoria.value) {
    alert("Preencha pelo menos o nome e a categoria!");
    return;
  }

  reader.onload = (e) => {
    colecao.push({
      nome: nome.value,
      categoria: categoria.value,
      ano: ano.value,
      valor: valor.value,
      condicao: condicao.value,
      local: localItem.value,
      descricao: descricao.value,
      imagem: e.target.result || "",
    });
    localStorage.setItem("colecao", JSON.stringify(colecao));
    limparCampos();
    render();
  };

  if (file) reader.readAsDataURL(file);
  else reader.onload({ target: { result: "" } });
});

function limparCampos() {
  nome.value = "";
  categoria.value = "";
  ano.value = "";
  valor.value = "";
  condicao.value = "";
  localItem.value = "";
  descricao.value = "";
  imagem.value = "";
}

// Modal
const modal = document.getElementById("modal");
const fecharModal = document.getElementById("fecharModal");
function verItem(index) {
  const item = colecao[index];
  document.getElementById("modalImagem").src = item.imagem;
  document.getElementById("modalTitulo").textContent = item.nome;
  document.getElementById("modalDescricao").textContent = `📘 ${item.descricao}`;
  document.getElementById("modalAno").textContent = `📅 Ano: ${item.ano}`;
  document.getElementById("modalValor").textContent = `💰 Valor: R$ ${item.valor}`;
  document.getElementById("modalCondicao").textContent = `⚙️ Condição: ${item.condicao}`;
  document.getElementById("modalLocal").textContent = `📦 Local: ${item.local}`;
  modal.style.display = "block";
}

fecharModal.onclick = () => (modal.style.display = "none");
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

function remover(index) {
  if (confirm("Deseja realmente remover este item?")) {
    colecao.splice(index, 1);
    localStorage.setItem("colecao", JSON.stringify(colecao));
    render();
  }
}

busca.addEventListener("input", render);
filtroCategoria.addEventListener("change", render);
ordenarPor.addEventListener("change", render);

render();
