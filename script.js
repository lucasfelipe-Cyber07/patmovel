const botoes = document.querySelectorAll(".comprar");
const confirmacao = document.getElementById("confirmacao");

botoes.forEach(botao => {
    botao.addEventListener("click", () => {

        const plano = botao.dataset.plano;
        const preco = botao.dataset.preco;

        const valorFormatado = Number(preco).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        confirmacao.style.display = "block";

        confirmacao.innerHTML = `
            <h3>Plano selecionado!</h3>
            <p>Plano: ${plano}</p>
            <p>Valor: ${valorFormatado}</p>

            <button id="confirmar">
                Confirmar escolha
            </button>
        `;

        confirmacao.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        document.getElementById("confirmar")
            .addEventListener("click", () => {
                alert(
                    "Você escolheu o plano " +
                    plano + " no valor de " + valorFormatado
                );
            });
    });
});
