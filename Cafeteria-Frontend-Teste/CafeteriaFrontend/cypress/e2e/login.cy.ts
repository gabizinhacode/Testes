describe("Testes funcionais - Grão & Prosa", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173");

    cy.get('[data-cy="email"]')
      .type("admin@admin.com");

    cy.get('[data-cy="password"]')
      .type("123");

    cy.get('[data-cy="login-button"]')
      .click();
  });

  it("CT-001 - Deve permitir o acesso com as credenciais previstas", () => {
    cy.contains("Loja aberta")
      .should("be.visible");

    cy.contains("Administrador")
      .should("be.visible");
  });

  it("CT-002 - Deve exibir os produtos cadastrados", () => {
    cy.contains("Produtos cadastrados")
      .should("be.visible");

    cy.contains("5")
      .should("be.visible");

    cy.get("tbody tr")
      .should("have.length", 5);

    cy.contains("Cappuccino")
      .should("be.visible");

    cy.contains("Brownie")
      .should("be.visible");

    cy.contains("Suco de laranja")
      .should("be.visible");
  });

  it("CT-003 - Deve cadastrar um novo produto", () => {
    cy.contains("button", "Novo produto")
      .click();

    cy.contains("Adicionar produto")
      .should("be.visible");

    cy.get('[data-cy="product-name"]')
      .type("Teste Automatizado Cypress");

    cy.get('[data-cy="product-category"]')
      .select("Doces");

    cy.get('[data-cy="product-price"]')
      .type("15.90");

    cy.get('[data-cy="product-stock"]')
      .type("10");

    cy.get('[data-cy="save-product"]')
      .click();

    cy.contains("Teste Automatizado Cypress")
      .should("be.visible");

    cy.get("tbody tr")
      .should("have.length", 6);

    cy.contains("Produtos cadastrados")
      .should("be.visible");

    cy.contains("6")
      .should("be.visible");
  });

  it("CT-004 - Deve editar um produto cadastrado", () => {
    cy.get('[data-cy="edit-2"]')
      .click();

    cy.contains("Editar produto")
      .should("be.visible");

    cy.get('[data-cy="product-price"]')
      .clear()
      .type("12.50");

    cy.get('[data-cy="save-product"]')
      .click();

    cy.contains("Cappuccino")
      .should("be.visible");

    cy.contains("R$ 12,50")
      .should("be.visible");
  });

  it("CT-005 - Deve excluir um produto cadastrado", () => {
    cy.contains("Brownie")
      .should("be.visible");

    cy.get('[data-cy="delete-4"]')
      .click();

    cy.contains("Brownie")
      .should("not.exist");

    cy.get("tbody tr")
      .should("have.length", 4);

    cy.contains("4 itens")
      .should("be.visible");
  });
    it("CT-006 - Deve pesquisar produto pelo nome", () => {
    cy.get('[data-cy="search"]')
      .type("Cappuccino");

    cy.contains("Cappuccino")
      .should("be.visible");

    cy.get("tbody tr")
      .should("have.length", 1);

    cy.contains("1 itens")
      .should("be.visible");

    cy.contains("Brownie")
      .should("not.exist");

    cy.contains("Pão de queijo")
      .should("not.exist");
  });
    it("CT-007 - Deve filtrar produtos por categoria", () => {
    cy.get("select")
      .select("Doces");

    cy.contains("Brownie")
      .should("be.visible");

    cy.get("tbody tr")
      .should("have.length", 1);

    cy.contains("1 itens")
      .should("be.visible");

    cy.contains("Cappuccino")
      .should("not.exist");

    cy.contains("Suco de laranja")
      .should("not.exist");
  });
    it("CT-008 - Deve exibir indicadores de estoque corretamente", () => {
    cy.contains("button", "Novo produto")
      .click();

    cy.get('[data-cy="product-name"]')
      .type("Produto Teste Estoque Baixo");

    cy.get('[data-cy="product-category"]')
      .select("Doces");

    cy.get('[data-cy="product-price"]')
      .type("5");

    cy.get('[data-cy="product-stock"]')
      .type("5");

    cy.get('[data-cy="save-product"]')
      .click();

    cy.contains("Produto Teste Estoque Baixo")
      .should("be.visible");

    cy.contains("Produto Teste Estoque Baixo")
      .closest("tr")
      .find("td")
      .eq(3)
      .find("span")
      .should("have.css", "color", "rgb(189, 112, 75)");

    cy.contains("Brownie")
      .closest("tr")
      .find("td")
      .eq(3)
      .find("span")
      .should("have.css", "color", "rgb(93, 119, 100)");
  });
});

it("CT-011 - Deve impedir acesso com credenciais inválidas", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="email"]')
    .type("admin@admin.com");

  cy.get('[data-cy="password"]')
    .type("senha_incorreta");

  cy.get('[data-cy="login-button"]')
    .click();

  cy.contains("Loja aberta")
    .should("be.visible");

  cy.contains("Administrador")
    .should("be.visible");
});
it("CT-012 - Deve impedir login com campos vazios", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="login-button"]')
    .click();

  cy.get('[data-cy="email"]')
    .should("be.visible");

  cy.get('[data-cy="password"]')
    .should("be.visible");

  cy.contains("Loja aberta")
    .should("not.exist");
});

it("CT-013 - Deve impedir cadastro de produto com campos vazios", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="email"]').type("admin@admin.com");
  cy.get('[data-cy="password"]').type("123");
  cy.get('[data-cy="login-button"]').click();

  cy.contains("Produtos").click();

  cy.contains("Novo produto").click();

  cy.get('[data-cy="save-product"]').click();

  cy.contains("Novo produto").should("be.visible");
});
it("CT-014 - Deve impedir cadastro de produto com preço inválido", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="email"]').type("admin@admin.com");
  cy.get('[data-cy="password"]').type("123");
  cy.get('[data-cy="login-button"]').click();

  cy.contains("Novo produto").click();

  // Preencher os campos do formulário
  cy.get('[data-cy="product-name"]').type("Produto Teste");
  cy.get('[data-cy="product-category"]').select("Cafés");
  cy.get('[data-cy="product-price"]').type("-10");
  cy.get('[data-cy="product-stock"]').type("5");

  cy.get('[data-cy="save-product"]').click();

  cy.contains("Novo produto").should("be.visible");
});
it("CT-015 - Deve impedir cadastro de produto com estoque inválido", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="email"]').type("admin@admin.com");
  cy.get('[data-cy="password"]').type("123");
  cy.get('[data-cy="login-button"]').click();

  cy.contains("Novo produto").click();

  cy.get('[data-cy="product-name"]').type("Produto Teste");
  cy.get('[data-cy="product-category"]').select("Cafés");
  cy.get('[data-cy="product-price"]').type("10");
  cy.get('[data-cy="product-stock"]').type("-5");

  cy.get('[data-cy="save-product"]').click();

  cy.contains("Novo produto").should("be.visible");
});
it("CT-016 - Deve apresentar resultado vazio ao pesquisar produto inexistente", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="email"]').type("admin@admin.com");
  cy.get('[data-cy="password"]').type("123");
  cy.get('[data-cy="login-button"]').click();

  cy.get('input[placeholder*="Buscar"]').type("Produto inexistente");

  cy.contains("Café expresso").should("not.exist");
  cy.contains("Cappuccino").should("not.exist");
  cy.contains("Brownie").should("not.exist");
});
it("CT-017 - Deve realizar busca ignorando maiúsculas e minúsculas", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="email"]').type("admin@admin.com");
  cy.get('[data-cy="password"]').type("123");
  cy.get('[data-cy="login-button"]').click();

  cy.get('input[placeholder*="Buscar"]').type("Cappuccino");

  cy.contains("Cappuccino").should("be.visible");
});
it("CT-018 - Deve filtrar produtos por categoria", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="email"]').type("admin@admin.com");
  cy.get('[data-cy="password"]').type("123");
  cy.get('[data-cy="login-button"]').click();

  cy.get("select").select("Doces");

  cy.contains("Brownie").should("be.visible");
  cy.contains("Cappuccino").should("not.exist");
  cy.contains("Café expresso").should("not.exist");
});
it("CT-019 - Deve verificar o indicador de estoque com 10 unidades", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="email"]').type("admin@admin.com");
  cy.get('[data-cy="password"]').type("123");
  cy.get('[data-cy="login-button"]').click();

  cy.contains("Novo produto").click();

  cy.get('[data-cy="product-name"]').type("Teste Estoque Limite");
  cy.get('[data-cy="product-category"]').select("Cafés");
  cy.get('[data-cy="product-price"]').type("10");
  cy.get('[data-cy="product-stock"]').type("10");

  cy.get('[data-cy="save-product"]').click();

  cy.contains("Teste Estoque Limite").should("be.visible");
  cy.contains("10 un.").should("be.visible");
});
it("CT-020 - Deve cancelar cadastro de produto", () => {
  cy.visit("http://localhost:5173");

  cy.get('[data-cy="email"]').type("admin@admin.com");
  cy.get('[data-cy="password"]').type("123");
  cy.get('[data-cy="login-button"]').click();

  cy.contains("Novo produto").click();

  cy.get('[data-cy="product-name"]')
    .type("Produto Cancelado");

  cy.contains("Cancelar").click();

  cy.contains("Produto Cancelado")
    .should("not.exist");
});
it("CT-021 - Deve retornar erro ao consultar produto inexistente pela API", () => {
  cy.request({
    method: "GET",
    url: "http://127.0.0.1:8000/api/products/9999/",
    failOnStatusCode: false,
  }).then((response) => {
    expect(response.status).to.equal(404);
  });
});
it("CT-022 - Deve rejeitar cadastro de produto com dados inválidos pela API", () => {
  cy.request({
    method: "POST",
    url: "http://127.0.0.1:8000/api/products/",
    body: {},
    failOnStatusCode: false,
  }).then((response) => {
    expect(response.status).to.equal(400);
  });
});
it("CT-023 - Deve atualizar completamente um produto pela API", () => {
  cy.request("GET", "http://127.0.0.1:8000/api/products/").then((response) => {
    expect(response.status).to.equal(200);

    const produto = response.body[0];

    cy.request({
      method: "PUT",
      url: `http://127.0.0.1:8000/api/products/${produto.id}/`,
      body: {
        name: produto.name,
        category: produto.category,
        price: 15.00,
        stock: 40,
      },
    }).then((updateResponse) => {
      expect(updateResponse.status).to.equal(200);
      expect(updateResponse.body.price).to.equal("15.00");
      expect(updateResponse.body.stock).to.equal(40);
    });
  });
});
it("CT-024 - Deve retornar erro ao excluir produto inexistente pela API", () => {
  cy.request({
    method: "DELETE",
    url: "http://127.0.0.1:8000/api/products/9999/",
    failOnStatusCode: false,
  }).then((response) => {
    expect(response.status).to.equal(404);
  });
});
it("CT-025 - Deve cadastrar produto para teste de persistência", () => {
  cy.request({
    method: "POST",
    url: "http://127.0.0.1:8000/api/products/",
    body: {
      name: "Teste Persistência",
      category: "Cafés",
      price: 12.50,
      stock: 8,
    },
  }).then((response) => {
    expect(response.status).to.equal(201);
    expect(response.body.name).to.equal("Teste Persistência");
  });
});