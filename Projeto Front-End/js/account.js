document.querySelectorAll(".accountForm").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const status = form.querySelector(".accountStatus");
        const email = form.elements.namedItem("email");
        const name = form.elements.namedItem("name");
        const password = form.elements.namedItem("password");

        if (
            !(status instanceof HTMLElement) ||
            !(email instanceof HTMLInputElement) ||
            !(password instanceof HTMLInputElement)
        ) {
            throw new Error("O formulário de conta está sem os campos necessários.");
        }

        if (form.dataset.accountAction === "signup") {
            if (!(name instanceof HTMLInputElement)) {
                throw new Error("O formulário de cadastro está sem o campo de nome.");
            }

            status.textContent = `Cadastro de demonstração concluído para ${name.value.trim()}. Seus dados não foram enviados nem salvos.`;
        } else {
            status.textContent = `Login de demonstração concluído para ${email.value.trim()}. Nenhuma conta real foi autenticada.`;
        }

        password.value = "";
        status.hidden = false;
    });
});
