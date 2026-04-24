// importa a função de alvo do evento
export function valida(evento) {
    evento.preventDefault();
    let input = evento.target;

    const tipoDeInput = input.dataset.tipo;
    
// essa função olha os validadores e compara, ex. se o data-tipo for cpf ela entra na função dele
// ela usa custom.validity que cria erros personalizados q o html nao percebe sozinho
    if (validadores[tipoDeInput]) {
        validadores[tipoDeInput](input);
    };

    if (input.validity.valid) {
        // se for true ela remove a classe de erro do html e limpa o texto
        input.parentElement.classList.remove('input-container--invalido');
        input.setCustomValidity('');
    } else {
        debugger
        if (input.parentElement.classList.contains('input-container--invalido') == false) {
            // se tiver erro ela busca nas definições 
            const mensagem = mostraMensagemDeErro(input);
            input.setCustomValidity(mensagem);
            input.parentElement.classList.add('input-container--invalido');
            input.reportValidity();
        }
    };
};

const validadores = { // separa os tipos de inputs para suas devidas funções

    dataNascimento: input => validaDataNascimento(input),
    cpf: input => validaCPF(input),
    cep: input => recuperarCEP(input)
};

const tiposDeErro = [ // define os tipos de erros 
    'valueMissing',
    'typeMismatch',
    'patternMismatch',
    'customError'
];

function mostraMensagemDeErro(input) {  // percorre a lista de tipos de erro
    let mensagem = '';
    const validade = input.validity;
    const tipo = input.dataset.tipo;

    tiposDeErro.forEach(erro => { // para cada item ela pergunta ao input se ele esta com erro tal agora 
        if (validade[erro]) { // se a resposta for sim, envia mensagem de erro 
            switch (erro) {
                case'valueMissing':
                    mensagem = `O campo de ${tipo} não pode estar vazio.`;
                    break;
                case 'patternMismatch':
                    if (tipo === 'senha') {
                        mensagem = 'A senha deve conter entre 6 a 12 caracteres, deve conter pelo menos uma letra maiúscula e minúscula, um número e não deve conter símbolos.';
                    } 
                    if (tipo === 'cep') {
                        mensagem = 'Deve seguir o padrão de 00000-000'
                    } else {
                    };
                    break;
                case 'typeMismatch':
                    mensagem = `O ${tipo} digitado não é válido.`;
                    break;
                case 'customError':
                    mensagem = input.validationMessage; // assim busca as mensagens personalizadas das funções
                    break;
                default:
                    mensagem = 'Campo inválido.'
            };           
        }
    });
    return mensagem;
};

function validaDataNascimento(input) {
    const dataRecebida = new Date(input.value);
    let mensagem = '';

    if (!maiorQue18(dataRecebida)) {
        mensagem = 'Você deve ser maior que 18 anos para se cadastrar.';
    };

    input.setCustomValidity(mensagem);
};

function maiorQue18(data) {
    const dataAtual = new Date();
    const dataMais18 = new Date(data.getUTCFullYear() + 18, data.getUTCMonth(), data.getUTCDate());

    return dataMais18 <= dataAtual;
};

function validaCPF(input) {
    const cpfFormatado = input.value.replace(/\D/g, '');
    let mensagem = '';

    if (cpfFormatado.length !== 11) {
        mensagem = 'O CPF deve conter 11 dígitos.';
    };
    if (checaCPFRepetido(cpfFormatado)) {
        mensagem = 'O CPF digitado não é válido.';
    }
    if (!checaEstruturaCPF(cpfFormatado)) {
        mensagem = 'O CPF digitado não é válido .';
    }

    input.setCustomValidity(mensagem);
}

function checaCPFRepetido(cpf) { // pois matematicamente esses valores estão corretos
    const valoresRepetidos = [
        '00000000000', '11111111111', '22222222222', '33333333333', '44444444444',
        '55555555555', '66666666666', '77777777777', '88888888888', '99999999999'
    ];
    return valoresRepetidos.includes(cpf);
}

function checaEstruturaCPF(cpf) {
    let soma = 0;
    let resto;
// valida primeiro dígito
    for (let i = 1; i <= 9; i++) {
        soma = soma + parseInt(cpf.substring(i-1, i)) * (11 - i);
    }
    resto = (soma * 10) % 11;
    if ((resto == 10) || (resto == 11)) resto = 0;
    if (resto != parseInt(cpf.substring(9, 10))) return false; 
// valida segundo dígito
    soma = 0;
    for (let i = 1; i <= 10; i++) {
        soma = soma + parseInt(cpf.substring(i-1, i)) * (12-i);
    }
    resto = (soma * 10) % 11;
    if ((resto == 10) || (resto == 11)) resto = 0;
    if (resto != parseInt(cpf.substring(10, 11))) return false; 
    return true;
} 

function recuperarCEP(input) {
    const cep = input.value.replace(/\D/g, ''); // limpa tudo do input que não for número e substitui por vazio
    // para buscar os dados externos via api, precisamos de dois objetos
    const url = `https://viacep.com.br/ws/${cep}/json`; // recebe a url da api com o input
    const options = {  // para setar oq exatamente iremos fazer com a api
        method: 'GET', // definimos o tipo de requisição que será trazer informações
        mode: 'cors', // comunicação será feita em diferentes domínios
        headers: { // diz a forma em que queremos receber as informações
            'content-type': 'application/json;charset=utf-8'
        }
    };

    // verifica se os campos estão validos e sem erros
    if (!input.validity.patternMismatch && !input.validity.valueMissing) {
        fetch(url, options).then( // faz a busca que definimos antes no viacep
            response => response.json() // transforma a resposta em json
        ).then(
            data => { // recebemos os dados,  
                if (data.erro) { //se o cep não existir ele entra no if
                    input.setCustomValidity('Não foi possivel buscar o CEP.'); // e envia mensagem de erro
                    return;
                }
                input.setCustomValidity(''); // se o cep estiver correto ele responde com nada
                preencheCamposComCEP(data); // e chama a função 
                return;
            }
        )
    };
};

function preencheCamposComCEP(data) {
    // busca no html os campos através do data-tipo
    const logradouro = document.querySelector('[data-tipo="logradouro"]');
    const cidade = document.querySelector('[data-tipo="cidade"]');
    const estado = document.querySelector('[data-tipo="estado"]');
    // pega a data que veio da api e passa os valores para os campos
    logradouro.value = data.logradouro;
    cidade.value = data.localidade;
    estado.value = data.uf; 
};