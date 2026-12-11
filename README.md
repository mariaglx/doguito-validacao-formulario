# Doguito Petshop — validação de formulário com JavaScript

Formulário de cadastro de um petshop fictício com validação feita em JavaScript puro, sem bibliotecas. Os erros aparecem com mensagens em português conforme a pessoa sai de cada campo.

> Projeto desenvolvido em abril de 2026, durante os cursos de JavaScript da Alura.

**Veja funcionando:** https://mariaglx.github.io/doguito-validacao-formulario/cadastro.html

![Formulário com campos obrigatórios marcados em vermelho](docs/cadastro.png)

## Funcionalidades

- Validação de campos obrigatórios, e-mail e senha com mensagens personalizadas.
- Validação de idade mínima de 18 anos pela data de nascimento.
- Validação de CPF pelos dígitos verificadores.
- Preenchimento automático do endereço a partir do CEP, consultando a API do ViaCEP com `fetch`.
- Página de cadastro concluído.

## Tecnologias

- HTML, CSS e JavaScript com módulos ES (`import`/`export`).
- Constraint Validation API: `validity` e `setCustomValidity`.
- `data-*` atributos para ligar cada campo à sua regra de validação.
- `fetch` para consumir a API do ViaCEP.

## Como rodar

Como o JavaScript usa módulos, a página precisa ser aberta por um servidor local, não direto pelo arquivo. Por exemplo:

```bash
python3 -m http.server 8080
```

Depois acesse `http://localhost:8080/cadastro.html`.

## O que pratiquei

- Manipular o DOM e reagir a eventos com `addEventListener`.
- Usar a validação nativa do navegador e estender com regras próprias.
- Organizar o código em módulos com uma função por responsabilidade.
- Consumir uma API externa e tratar a resposta.
