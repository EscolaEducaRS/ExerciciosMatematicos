// Exemplo inicial de interação
function gerarExercicio() {
  const operacoes = ["+", "-", "×", "÷"];
  let a = Math.floor(Math.random() * 20) + 1;
  let b = Math.floor(Math.random() * 20) + 1;
  let op = operacoes[Math.floor(Math.random() * operacoes.length)];

  document.getElementById("exercicio").innerHTML = `
    <h3>Resolva:</h3>
    <p>${a} ${op} ${b} = ?</p>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
    const btnContinuar = document.getElementById("btnContinuar");
    const modal = document.getElementById("modalAviso");
    const spanClose = document.querySelector(".close");

    btnContinuar.addEventListener("click", () => {
        // Aqui você pode adicionar lógica para checar se o usuário já está cadastrado
        // Por enquanto, o modal sempre aparece
        modal.style.display = "block";
    });

    spanClose.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target == modal) {
            modal.style.display = "none";
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {

    // Cadastro
    const formCadastro = document.getElementById("formCadastro");
    const msgCadastro = document.getElementById("msgCadastro");

    if (formCadastro) {
        formCadastro.addEventListener("submit", (e) => {
            e.preventDefault();

            const nome = document.getElementById("nome").value.trim();
            const serie = document.getElementById("serie").value.trim();
            const turma = document.getElementById("turma").value.trim();
            const idade = document.getElementById("idade").value.trim();
            const escola = document.getElementById("escola").value.trim();

            if (!nome || !serie || !turma || !idade || !escola) return;

            const aluno = { nome, serie, turma, idade, escola };

            // Salva no LocalStorage
            localStorage.setItem("alunoCadastrado", JSON.stringify(aluno));

            msgCadastro.textContent = `Cadastro realizado com sucesso!`;
            formCadastro.reset();
        });
    }

    // Modal de aviso na página inicial
    const btnContinuar = document.getElementById("btnContinuar");
    const modal = document.getElementById("modalAviso");
    const spanClose = document.querySelector(".close");

    if (btnContinuar) {
        btnContinuar.addEventListener("click", () => {
            // Checa se já existe cadastro
            const aluno = localStorage.getItem("alunoCadastrado");

            if (!aluno) {
                modal.style.display = "block"; // Mostra modal se não cadastrado
            } else {
                // Redireciona para Exercícios
                window.location.href = "exercicios.html";
            }
        });
    }

    if (spanClose) {
        spanClose.addEventListener("click", () => {
            modal.style.display = "none";
        });

        window.addEventListener("click", (e) => {
            if (e.target == modal) modal.style.display = "none";
        });
    }
});
