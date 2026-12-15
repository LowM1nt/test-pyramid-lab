import { test } from "node:test";
import assert from "node:assert/strict";
import { cenarios, classificar, avaliarSuite } from "../src/pyramid.js";

test("lista seis cenários, dois por camada", () => {
  const lista = cenarios();
  assert.equal(lista.length, 6);
  for (const camada of ["unitario", "integracao", "e2e"]) {
    assert.equal(lista.filter((c) => c.camada === camada).length, 2);
  }
});

test("classifica regra pura como unitário", () => {
  assert.equal(classificar("regra-desconto").camada, "unitario");
});

test("classifica consulta no banco como integração", () => {
  assert.equal(classificar("consulta-banco").camada, "integracao");
});

test("classifica fluxo de compra como ponta a ponta", () => {
  assert.equal(classificar("fluxo-compra").camada, "e2e");
});

test("cenário desconhecido lança erro", () => {
  assert.throws(() => classificar("nao-existe"), /desconhecido/);
});

test("suíte vazia tem veredito próprio", () => {
  const r = avaliarSuite({});
  assert.equal(r.total, 0);
  assert.equal(r.veredito, "sem testes");
});

test("70/20/10 é equilibrada", () => {
  const r = avaliarSuite({ unitarios: 70, integracao: 20, e2e: 10 });
  assert.deepEqual(r.percentuais, { unitarios: 70, integracao: 20, e2e: 10 });
  assert.equal(r.veredito, "equilibrada");
});

test("ponta a ponta acima de 30% inverte a pirâmide", () => {
  assert.equal(avaliarSuite({ unitarios: 10, integracao: 10, e2e: 30 }).veredito, "pirâmide invertida");
});

test("base estreita quando unitários abaixo de 40%", () => {
  assert.equal(avaliarSuite({ unitarios: 20, integracao: 60, e2e: 20 }).veredito, "base estreita");
});

test("quantidade negativa ou fracionada lança erro", () => {
  assert.throws(() => avaliarSuite({ unitarios: -1 }), /inválida/);
  assert.throws(() => avaliarSuite({ e2e: 1.5 }), /inválida/);
});
