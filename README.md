    # 💱 Conversor de Moedas

Aplicação web que converte valores entre moedas consultando cotações de uma API externa. Feita com HTML, CSS e JavaScript puro.

![Tela da aplicação](tela.jpeg)

## Funcionalidades

- Conversão entre as moedas disponíveis na API
- Lista de moedas carregada automaticamente, com nomes em português
- Conversão automática ao trocar de moeda
- Botão para inverter as moedas de origem e destino
- Exibição da taxa de câmbio e da data da cotação
- Valor formatado de acordo com a moeda
- Mensagens de erro quando a API não responde ou o valor é inválido
- Layout responsivo

## Tecnologias

- HTML5
- CSS3 (variáveis CSS, flexbox e responsividade)
- JavaScript (`fetch`, `async/await`, tratamento de erros e `Intl`)
- API [Frankfurter](https://frankfurter.dev), gratuita e sem necessidade de chave

## Como rodar

Não precisa instalar nada, só ter conexão com a internet.

```bash
git clone https://github.com/jorge20250026002-ui/conversor-de-moedas.git
```

Abra o arquivo `index.html` no navegador.

## Como funciona

1. Ao abrir a página, o app busca a lista de moedas disponíveis na API.
2. Ao converter, ele consulta a taxa entre as duas moedas escolhidas.
3. O valor digitado é multiplicado pela taxa e o resultado é exibido formatado.

> As cotações vêm do Banco Central Europeu e são atualizadas nos dias úteis, então não refletem variações em tempo real.

## Estrutura do projeto

```
conversor-de-moedas/
├── index.html   # Estrutura da página
├── style.css    # Estilos
├── script.js    # Consumo da API e lógica de conversão
└── tela.png     # Print usado neste README
```

## Aprendizados

- Consumo de API externa com `fetch` e `async/await`
- Tratamento de erros e estados de carregamento em requisições
- Como evitar que uma resposta antiga sobrescreva uma mais nova
- Formatação de moedas e nomes com `Intl` e `toLocaleString`

## Possíveis melhorias

- Histórico das conversões
- Gráfico da variação da moeda nos últimos dias
- Favoritar pares de moedas

## Autor

**Jorge Augusto** — Estudante de Ciência da Computação na UERN
GitHub: [jorge20250026002-ui](https://github.com/jorge20250026002-ui)