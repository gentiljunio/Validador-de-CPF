function validarCPF() {
    let cpf = document.getElementById("cpf").value;
    let resultado = document.getElementById("resultado");

    cpf = cpf.replace(/[^\d]+/g, '');

    if (cpf.length !== 11) {
        resultado.innerText = "CPF inválido!";
        return;
    }

    if (/^(\d)\1+$/.test(cpf)) {
        resultado.innerText = "CPF inválido!";
        return;
    }

    let soma = 0;
    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpf.charAt(i)) * (10 - i);
    }

    let resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) {
        resto = 0;
    }

    if (resto !== parseInt(cpf.charAt(9))) {
        resultado.innerText = "CPF inválido!";
        return;
    }

    soma = 0;
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpf.charAt(i)) * (11 - i);
    }

    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) {
        resto = 0;
    }

    if (resto !== parseInt(cpf.charAt(10))) {
        resultado.innerText = "CPF inválido!";
        return;
    }

    resultado.innerText = "CPF válido!";
}