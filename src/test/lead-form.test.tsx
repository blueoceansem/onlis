import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Route } from "@/routes/index";

// jsdom has no IntersectionObserver; the page's reveal-on-scroll hook needs one.
class StubIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
vi.stubGlobal("IntersectionObserver", StubIntersectionObserver);

const Page = Route.options.component as unknown as () => ReactElement;

afterEach(() => cleanup());

describe("Lead form", () => {
  it("keeps a single form on the page", () => {
    render(<Page />);
    expect(document.querySelectorAll("form")).toHaveLength(1);
  });

  it("asks the two agreed questions and no longer asks for lawyer count", () => {
    render(<Page />);
    expect(screen.getByText("Qual a maior dificuldade do seu escritório?")).toBeInTheDocument();
    expect(screen.getByText("Qual o @ da sua empresa?")).toBeInTheDocument();
    expect(screen.queryByText(/Quantos advogados/)).not.toBeInTheDocument();
  });

  it("accepts a complete submission and shows the confirmation", () => {
    render(<Page />);
    const form = document.querySelector("form")!;
    fireEvent.change(form.querySelector('[name="nome"]')!, { target: { value: "Maria Souza" } });
    fireEvent.change(form.querySelector('[name="whatsapp"]')!, { target: { value: "(11) 99999-9999" } });
    fireEvent.change(form.querySelector('[name="email"]')!, { target: { value: "maria@escritorio.com.br" } });
    fireEvent.change(form.querySelector('[name="dificuldade"]')!, { target: { value: "Comissões" } });
    fireEvent.change(form.querySelector('[name="empresa"]')!, { target: { value: "@souzaadv" } });
    fireEvent.click(screen.getByRole("button", { name: /Quero minha demonstração/i }));
    expect(screen.getByText("Recebemos seu pedido!")).toBeInTheDocument();
  });

  it("rejects a submission missing the @ of the company", () => {
    render(<Page />);
    const form = document.querySelector("form")!;
    fireEvent.change(form.querySelector('[name="nome"]')!, { target: { value: "Maria Souza" } });
    fireEvent.change(form.querySelector('[name="whatsapp"]')!, { target: { value: "(11) 99999-9999" } });
    fireEvent.change(form.querySelector('[name="email"]')!, { target: { value: "maria@escritorio.com.br" } });
    fireEvent.change(form.querySelector('[name="dificuldade"]')!, { target: { value: "Comissões" } });
    fireEvent.click(screen.getByRole("button", { name: /Quero minha demonstração/i }));
    expect(screen.getByText("Informe o @ da sua empresa")).toBeInTheDocument();
    expect(screen.queryByText("Recebemos seu pedido!")).not.toBeInTheDocument();
  });
});
