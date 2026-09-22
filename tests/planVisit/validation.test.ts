import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  LIMITS,
  MIN_FILL_MS,
  SERVICE_OPTIONS,
  containsLink,
  formatForSlack,
  hasUnexpectedFields,
  looksLikeBot,
  primaryContact,
  sanitizeBlock,
  sanitizeLine,
  validatePlanVisit,
} from "../../src/lib/planVisit/validation";

function submission(overrides: Record<string, unknown> = {}) {
  return {
    name: "Jane Hobbs",
    phone: "(620) 244-2012",
    email: "",
    preferredTime: SERVICE_OPTIONS[1],
    partySize: "Two adults and three children",
    notes: "Our youngest is two — is the nursery open on Sunday morning?",
    ...overrides,
  };
}

describe("validatePlanVisit", () => {
  test("accepts a realistic submission", () => {
    const { data, errors } = validatePlanVisit(submission());
    assert.deepEqual(errors, {});
    assert.equal(data?.name, "Jane Hobbs");
    assert.equal(data?.preferredTime, SERVICE_OPTIONS[1]);
  });

  test("an email alone is enough to reply to", () => {
    const { data } = validatePlanVisit(
      submission({ phone: "", email: "jane@example.org" }),
    );
    assert.equal(data?.email, "jane@example.org");
  });

  test("rejects a submission with no way to reply", () => {
    const { data, errors } = validatePlanVisit(
      submission({ phone: "", email: "" }),
    );
    assert.equal(data, null);
    assert.match(errors.phone ?? "", /phone number or an email/);
  });

  test("rejects a missing name", () => {
    const { data, errors } = validatePlanVisit(submission({ name: "   " }));
    assert.equal(data, null);
    assert.ok(errors.name);
  });

  test("rejects a name that is all digits and symbols", () => {
    const { data } = validatePlanVisit(submission({ name: "123456 $$$" }));
    assert.equal(data, null);
  });

  test("rejects a phone number that is too short or too long", () => {
    assert.equal(validatePlanVisit(submission({ phone: "12345" })).data, null);
    assert.equal(
      validatePlanVisit(submission({ phone: "1234567890123456" })).data,
      null,
    );
  });

  test("rejects a malformed email", () => {
    const { data, errors } = validatePlanVisit(
      submission({ email: "jane@@example" }),
    );
    assert.equal(data, null);
    assert.ok(errors.email);
  });

  test("rejects a service that is not one we offer", () => {
    const { data, errors } = validatePlanVisit(
      submission({ preferredTime: "Midnight mass" }),
    );
    assert.equal(data, null);
    assert.ok(errors.preferredTime);
  });

  test("an unanswered service dropdown is fine", () => {
    const { data } = validatePlanVisit(submission({ preferredTime: "" }));
    assert.equal(data?.preferredTime, "");
  });

  test("rejects a note that is over the length limit", () => {
    const { data } = validatePlanVisit(
      submission({ notes: "a".repeat(LIMITS.notes + 1) }),
    );
    assert.equal(data, null);
  });

  test("rejects a note containing a link", () => {
    const { data, errors } = validatePlanVisit(
      submission({ notes: "Great site! Visit cheap-meds.ru for a deal." }),
    );
    assert.equal(data, null);
    assert.ok(errors.notes);
  });

  test("strips control characters rather than passing them through", () => {
    const { data } = validatePlanVisit(
      submission({ name: "Jane\r\nBcc: someone@example.com" }),
    );
    // Sanitized to one line, so nothing can be smuggled into the Slack post.
    assert.ok(!(data?.name ?? "").includes("\n"));
  });
});

describe("looksLikeBot", () => {
  test("a filled honeypot is a bot", () => {
    assert.equal(
      looksLikeBot({ website: "http://spam.example", elapsedMs: 9000 }),
      true,
    );
    assert.equal(looksLikeBot({ botcheck: true, elapsedMs: 9000 }), true);
  });

  test("an instant fill is a bot", () => {
    assert.equal(looksLikeBot({ elapsedMs: 40 }), true);
  });

  test("a missing timer is a bot — it means the page was skipped", () => {
    assert.equal(looksLikeBot({}), true);
  });

  test("a person who took a moment is not", () => {
    assert.equal(looksLikeBot({ elapsedMs: MIN_FILL_MS + 1 }), false);
  });
});

describe("hasUnexpectedFields", () => {
  test("passes the fields the form actually has", () => {
    assert.deepEqual(hasUnexpectedFields(submission()), []);
  });

  test("catches a field the form never had", () => {
    assert.deepEqual(hasUnexpectedFields({ name: "Jane", isAdmin: true }), [
      "isAdmin",
    ]);
  });
});

describe("containsLink", () => {
  for (const spam of [
    "https://example.com",
    "www.example.com",
    "[url=http://x.ru]buy[/url]",
    "check out example.shop",
    '<a href="#">click</a>',
  ]) {
    test(`catches ${spam}`, () => assert.equal(containsLink(spam), true));
  }

  test("leaves ordinary church words alone", () => {
    assert.equal(
      containsLink("We heard about you from the Gigers. See you Sunday a.m."),
      false,
    );
  });
});

describe("sanitizers", () => {
  test("sanitizeLine collapses whitespace", () => {
    assert.equal(sanitizeLine("  Jane   Hobbs \t"), "Jane Hobbs");
  });

  test("sanitizeBlock keeps real paragraph breaks", () => {
    assert.equal(sanitizeBlock("one\n\n\n\ntwo"), "one\n\ntwo");
  });
});

describe("formatForSlack", () => {
  test("labels every line and names the form", () => {
    const { data } = validatePlanVisit(submission());
    const message = formatForSlack(data!);
    assert.match(message, /\*Coming to:\*/);
    assert.match(message, /\*Who is coming:\*/);
    assert.match(message, /Plan a Visit form/);
    assert.match(message, /nursery open on Sunday morning\?/);
  });

  test("says so plainly when no service was chosen", () => {
    const { data } = validatePlanVisit(submission({ preferredTime: "" }));
    assert.match(formatForSlack(data!), /They did not say/);
  });

  // The chat backend prints its own "Contact:" line from primaryContact, so
  // the body must not repeat it — that read as duplication in the real post.
  test("does not repeat the contact detail the post already shows", () => {
    const { data } = validatePlanVisit(submission({ phone: "620-244-2012" }));
    assert.equal(primaryContact(data!), "620-244-2012");
    assert.ok(!formatForSlack(data!).includes("620-244-2012"));
  });

  test("shows the email as well when they left both", () => {
    const { data } = validatePlanVisit(
      submission({ phone: "620-244-2012", email: "jane@example.org" }),
    );
    assert.match(formatForSlack(data!), /\*Email:\* jane@example\.org/);
  });

  test("an email-only guest is not shown their email twice", () => {
    const { data } = validatePlanVisit(
      submission({ phone: "", email: "jane@example.org" }),
    );
    assert.equal(primaryContact(data!), "jane@example.org");
    assert.ok(!formatForSlack(data!).includes("jane@example.org"));
  });
});

describe("SERVICE_OPTIONS", () => {
  test("is built from the church's real service times", () => {
    assert.ok(SERVICE_OPTIONS.some((o) => o.startsWith("Morning Worship")));
    assert.ok(SERVICE_OPTIONS.some((o) => o.includes("Wednesday")));
    assert.equal(SERVICE_OPTIONS.at(-1), "I'm not sure yet");
  });
});
