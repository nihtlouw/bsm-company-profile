import assert from "node:assert/strict";
import test from "node:test";
import { COMPANY, OFFICES } from "../src/lib/site-data.ts";
import { waLink } from "../src/lib/utils.ts";

test("WhatsApp confirmed by the user is distinct from the main phone line", () => {
  assert.equal(COMPANY.waNumber, "6281212659303");
  assert.equal(COMPANY.waDisplay, "0812-1265-9303");
  assert.equal(COMPANY.phoneNumber, "6282183965979");
  assert.notEqual(COMPANY.waNumber, COMPANY.phoneNumber);
  assert.equal(OFFICES[0].phone, COMPANY.phoneDisplay);
});

test("a disputed branch phone number is never selected by default", () => {
  assert.equal(OFFICES[1].phone, null);
});

test("a WhatsApp CTA uses an explicit destination and URL-encodes the message", () => {
  assert.equal(
    waLink("Halo, saya ingin bertanya tentang proyek 20 kV.", COMPANY.waNumber),
    "https://wa.me/6281212659303?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20proyek%2020%20kV.",
  );
});
