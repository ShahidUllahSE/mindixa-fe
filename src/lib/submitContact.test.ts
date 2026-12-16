import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { submitContactForm } from "./submitContact.ts";

const ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = "test-web3forms-access-key";

const sample = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Product question",
  message: "Hello from the contact form.",
};

describe("contact form submission", () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  afterEach(() => {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) {
      delete process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    } else {
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY = originalKey;
    }
  });

  function installFetch(responder: () => Response | Promise<Response>) {
    const calls: { url: string; init: RequestInit }[] = [];

    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      calls.push({ url: String(input), init: init ?? {} });
      return responder();
    }) as typeof fetch;

    return calls;
  }

  it("sends every form field and the access key when Web3Forms accepts the submission", async () => {
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = ACCESS_KEY;
    const calls = installFetch(() =>
      Response.json({
        success: true,
        body: { message: "Email sent successfully!" },
      }),
    );

    const result = await submitContactForm(sample);

    assert.deepEqual(result, { ok: true });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, ENDPOINT);
    assert.equal(calls[0].init.method, "POST");

    const headers = new Headers(calls[0].init.headers);
    assert.equal(headers.get("content-type"), "application/json");
    assert.equal(headers.get("accept"), "application/json");
    assert.deepEqual(JSON.parse(String(calls[0].init.body)), {
      access_key: ACCESS_KEY,
      name: sample.name,
      email: sample.email,
      subject: sample.subject,
      message: sample.message,
    });
  });

  it("reports failure when Web3Forms rejects the submission", async () => {
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = ACCESS_KEY;
    const calls = installFetch(() =>
      Response.json({ success: false, message: "Invalid access key" }, { status: 400 }),
    );

    const result = await submitContactForm(sample);

    assert.deepEqual(result, { ok: false, reason: "request-failed" });
    assert.equal(calls.length, 1);
    assert.deepEqual(JSON.parse(String(calls[0].init.body)), {
      access_key: ACCESS_KEY,
      name: sample.name,
      email: sample.email,
      subject: sample.subject,
      message: sample.message,
    });
  });

  it("reports failure when Web3Forms returns success false with HTTP 200", async () => {
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = ACCESS_KEY;
    installFetch(() => Response.json({ success: false, message: "Something went wrong" }));

    const result = await submitContactForm(sample);

    assert.deepEqual(result, { ok: false, reason: "request-failed" });
  });

  it("reports failure when the request cannot be completed and does not retry", async () => {
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY = ACCESS_KEY;
    const calls = installFetch(() => {
      throw new Error("network down");
    });

    const result = await submitContactForm(sample);

    assert.deepEqual(result, { ok: false, reason: "request-failed" });
    assert.equal(calls.length, 1);
  });

  it("does not call Web3Forms when the access key is missing", async () => {
    delete process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    const calls = installFetch(() => Response.json({ success: true }));

    const result = await submitContactForm(sample);

    assert.deepEqual(result, { ok: false, reason: "not-configured" });
    assert.equal(calls.length, 0);
  });
});
