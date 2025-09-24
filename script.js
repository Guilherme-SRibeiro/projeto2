let titulo = document.getElementById("titulo");
let paragrafos = document.getElementsByClassName("texto");
let itensP = document.getElementsByTagName("p");
let textentrada = document.querySelector("#entrada");
let lista = document.querySelector("#lista");
let btnAdicionar = document.getElementById("btnAdicionar");
let btnLimpar = document.getElementById("btnLimpar");

let contador = document.getElementById('contador');
if (!contador) {
	contador = document.createElement('div');
	contador.id = 'contador';
	contador.style.margin = '16px 0';
	lista.parentNode.insertBefore(contador, lista.nextSibling);
}

function atualizarContagem() {
	let itens = lista.querySelectorAll('li');
	let comprados = lista.querySelectorAll('li.comprado');
	contador.innerHTML = `Comprados: <b>${comprados.length}</b> | Faltam: <b>${itens.length - comprados.length}</b>`;
}

btnAdicionar.addEventListener("click", function() {
	if (textentrada.value.trim() !== "") {
		let li = document.createElement("li");
		li.innerText = textentrada.value;
		li.style.cursor = "pointer";

		li.addEventListener("click", function(e) {
			if (e.target.classList.contains("btnRemover")) return;
			li.classList.toggle("comprado");
			if (li.classList.contains("comprado")) {
				li.style.textDecoration = "line-through";
				li.style.color = "#888";
			} else {
				li.style.textDecoration = "";
				li.style.color = "";
			}
			atualizarContagem();
		});

		let botaoRemover = document.createElement("span");
		botaoRemover.innerHTML = " ❌ ";
		botaoRemover.classList.add("btnRemover");
		botaoRemover.style.cursor = "pointer";
		botaoRemover.style.marginLeft = "10px";
		botaoRemover.addEventListener("click", (event) => {
			event.stopPropagation();
			li.remove();
			atualizarContagem();
		});

		li.appendChild(botaoRemover);
		lista.appendChild(li);
		textentrada.value = "";
		atualizarContagem();
	} else {
		alert("Digite um produto!");
	}
});

textentrada.addEventListener("keydown", function(e) {
	if (e.key === "Enter") {
		btnAdicionar.click();
	}
});

btnLimpar.addEventListener("click", function() {
	lista.innerHTML = "";
	atualizarContagem();
});

textentrada.addEventListener("keyup", (event) => {
	titulo.innerText = "Você está digitando: " + event.target.value;
	if (event.target.value === "") {
		titulo.innerText = "Lista de Compras";
	}
});

atualizarContagem();
