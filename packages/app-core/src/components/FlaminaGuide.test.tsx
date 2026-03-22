// @vitest-environment jsdom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FlaminaGuideCard } from "./FlaminaGuide";

describe("FlaminaGuideCard", () => {
  it("explains provider impact on character behavior", () => {
    const renderedText = renderToStaticMarkup(
      React.createElement(FlaminaGuideCard, { topic: "provider" }),
    );

    expect(renderedText).toContain("reasons");
    expect(renderedText).toContain("latency");
    expect(renderedText).toContain("output quality");
  });

  it("explains rpc impact on external capabilities", () => {
    const renderedText = renderToStaticMarkup(
      React.createElement(FlaminaGuideCard, { topic: "rpc" }),
    );

    expect(renderedText).toContain("wallets");
    expect(renderedText).toContain("chains");
    expect(renderedText).toContain("external execution");
  });

  it("explains permissions impact on local access", () => {
    const renderedText = renderToStaticMarkup(
      React.createElement(FlaminaGuideCard, { topic: "permissions" }),
    );

    expect(renderedText).toContain("see");
    expect(renderedText).toContain("control");
    expect(renderedText).toContain("locally");
  });

  it("explains voice impact on presentation", () => {
    const renderedText = renderToStaticMarkup(
      React.createElement(FlaminaGuideCard, { topic: "voice" }),
    );

    expect(renderedText).toContain("sounds");
    expect(renderedText).toContain("spoken interactions");
    expect(renderedText).toContain("saved");
  });
});
