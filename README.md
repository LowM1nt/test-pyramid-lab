# Laboratório da Pirâmide de Testes

Projeto pessoal de estudo sobre onde cada teste deve morar: unitário, integração ou ponta a ponta.

**Demonstração:** https://lowm1nt.github.io/test-pyramid-lab/

## O que faz

- Classifica seis cenários reais (regra de desconto, consulta no banco, fluxo de compra, entre outros) na camada certa da pirâmide, com o motivo de cada escolha.
- Avalia o equilíbrio de uma suíte a partir das quantidades informadas, usando a referência prática de 70% unitário, 20% integração e 10% ponta a ponta, e devolve um veredito: equilibrada, base estreita, pirâmide invertida, aceitável ou sem testes.

## Como rodar

Requer Node.js 18 ou superior, sem dependências externas.

```bash
npm test
```

A interface é estática: abra `web/index.html` no navegador ou acesse a demonstração acima.

## Estrutura

- `src/pyramid.js`: lógica pura, sem interface, fácil de testar.
- `tests/pyramid.test.js`: 10 testes com o executor nativo do Node.
- `web/`: interface no padrão visual Releasy, com destaque verde próprio do projeto e a mesma lógica em JavaScript no navegador.

## O que foi aprendido

Separar a lógica pura da interface é o que torna o teste unitário barato: a mesma função que classifica o cenário na tela é a que o teste chama direto, sem navegador e sem banco. Quando a lógica mora dentro do componente, cada teste vira teste de interface, e a pirâmide inverte sem ninguém perceber.
