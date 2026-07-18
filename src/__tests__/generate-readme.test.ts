import { describe, expect, it } from "vitest";

import { renderReadme } from "../templates/readme.template.js";

describe("renderReadme", () => {
  it("gera um topo em markdown com logo e stack real do projeto", () => {
    const readme = renderReadme({
      eventos: [],
      tba: [],
    });

    expect(readme).toContain("# Agenda Tech Ceará");
    expect(readme).toContain('<div align="center">');
    expect(readme).toContain('src="./assets/logo.png"');
    expect(readme).toContain("Agenda colaborativa de eventos tech do Ceará");
  });

  it("mostra mensagem de banco inicial vazio quando nao ha eventos", () => {
    const readme = renderReadme({
      eventos: [],
      tba: [],
    });

    expect(readme).toContain("Ainda sem eventos publicados no banco inicial.");
    expect(readme).toContain("GitHub Actions");
    expect(readme).toContain("Zod");
    expect(readme).toContain("Vitest");
  });
});
