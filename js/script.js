const form = document.getElementById('form-registo');
const mensagemErro = document.getElementById('mensagem-erro');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    // Reseta a mensagem e a cor a cada tentativa
    mensagemErro.textContent = '';
    mensagemErro.style.color = 'red';

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const senha = document.getElementById('senha').value.trim();
    const endereco = document.getElementById('endereco').value.trim();

    // 1. Validação do Nome Completo (mínimo 3 letras e pelo menos um espaço)
    if (nome.length < 3 || nome.indexOf(' ') === -1) {
        mensagemErro.textContent = 'Por favor, insira seu nome e sobrenome.';
        return;
    }

    // 2. Validação de E-mail com Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mensagemErro.textContent = 'Insira um e-mail válido (ex: seu.nome@email.com).';
        return;
    }

    // 3. Validação de Telefone (exatamente 10 ou 11 números)
    const telefoneNumeros = telefone.replace(/\D/g, ''); 
    if (telefoneNumeros.length < 10 || telefoneNumeros.length > 11) {
        mensagemErro.textContent = 'O telefone deve conter o DDD e o número correto (10 a 11 dígitos).';
        return;
    }

    // 4. Validação de Força da Senha
    // Explicação do Regex: Mínimo 8 chars, 1 maiúscula, 1 número, 1 caractere especial
    const senhaRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!senhaRegex.test(senha)) {
        mensagemErro.textContent = 'A senha deve ter no mínimo 8 caracteres, incluindo uma letra maiúscula, um número e um símbolo (@$!%*?&).';
        return;
    }

    // 5. Validação de Endereço básico
    if (endereco.length < 5) {
        mensagemErro.textContent = 'Por favor, insira um endereço válido.';
        return;
    }

    // Se passar por todas as validações (Sucesso!)
    mensagemErro.style.color = 'green';
    mensagemErro.textContent = 'Tudo certo! Processando seu cadastro...';
    
    // Quando você for integrar com um back-end no futuro, o código de envio entraria aqui.
    // form.submit(); 
});