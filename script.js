// Alternar entre Aluno e Instrutor
function setProfile(profile) {
    const buttons = document.querySelectorAll('.btn-profile');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Adiciona classe ativa ao botão clicado
    event.target.classList.add('active');
    console.log("Perfil selecionado:", profile);
}

// Máscara de CPF automática
const cpfInput = document.getElementById('cpf');

cpfInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é número
    if (value.length > 11) value = value.slice(0, 11);

    // Aplica a máscara
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');

    e.target.value = value;
});

// Lógica de Submissão
document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const cpf = cpfInput.value;
    const pass = document.getElementById('password').value;

    if (cpf.length < 14) {
        alert("Por favor, insira um CPF válido.");
        return;
    }

    alert(`Tentativa de login enviada!\nCPF: ${cpf}\nApp: HabilitAI`);
    // Aqui você integraria com sua API/Backend
});