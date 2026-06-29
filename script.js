"use strict";

const PRICE_CONFIG = {
  defaults: {
    itemType: "namecard",
    materialPreset: "namecard-matte",
    width: 2,
    height: 5,
    quantity: 100,
    designCharge: 0,
    markupPercent: 50,
    rounding: "none"
  },
  itemTypes: {
    namecard: "Namecard",
    banner: "Banting / Banner",
    flyers: "Flyers / Brochure",
    sticker: "Sticker"
  },
  materialPresets: {
    "namecard-matte": {
      itemType: "namecard",
      label: "Matte Laminate",
      note: "54mm x 89mm, Gloss Art Card 250gsm, 2 sides coated, matte laminate.",
      tiers: [
        { quantity: 100, cost: 18.5 },
        { quantity: 200, cost: 17.65 },
        { quantity: 300, cost: 21.05 },
        { quantity: 500, cost: 26.1 },
        { quantity: 1000, cost: 56.6 },
        { quantity: 2000, cost: 103.95 }
      ]
    },
    "namecard-spot-uv-both": {
      itemType: "namecard",
      label: "Silkscreen Spot UV (Both)",
      note: "Size: 54mm x 89mm\nPaper: Gloss Art Card 250gsm (2 sides coated)\nLamination: Matte Laminate\nSpot UV: Silkscreen Spot UV (Both)",
      tiers: [
        { quantity: 300, cost: 37.6 },
        { quantity: 500, cost: 47.25 },
        { quantity: 1000, cost: 76.25 },
        { quantity: 2000, cost: 146.7 }
      ]
    },
    "banner-standard": {
      itemType: "banner",
      label: "Banner Standard",
      rate: 1.7,
      note: "Banner print with standard outdoor finishing."
    },
    "banting-standard": {
      itemType: "banner",
      label: "Banting Standard",
      rate: 1.9,
      note: "Banting print with standard eyelet finishing."
    },
    "flyer-a5": {
      itemType: "flyers",
      label: "A5 - Gloss Art Paper 100gsm",
      paper: "Gloss Art Paper 100gsm",
      sizeText: "A5 (148mm x 210mm)",
      tiers: [
        { quantity: 600, cost: 120.05 },
        { quantity: 1000, cost: 140.7 },
        { quantity: 2000, cost: 157.65 },
        { quantity: 4000, cost: 202.55 },
        { quantity: 6000, cost: 266.8 },
        { quantity: 8000, cost: 329.85 },
        { quantity: 10000, cost: 378.4 }
      ],
      note: "A5 (148mm x 210mm), Gloss Art Paper 100gsm."
    },
    "flyer-a6": {
      itemType: "flyers",
      label: "A6 - Gloss Art Paper 100gsm",
      paper: "Gloss Art Paper 100gsm",
      sizeText: "A6 (105mm x 148mm)",
      tiers: [
        { quantity: 250, cost: 342 },
        { quantity: 500, cost: 345.65 },
        { quantity: 1000, cost: 100 },
        { quantity: 2000, cost: 150.4 },
        { quantity: 3000, cost: 155 },
        { quantity: 4000, cost: 163.7 },
        { quantity: 5000, cost: 173.75 },
        { quantity: 6000, cost: 183.7 },
        { quantity: 7000, cost: 417.2 },
        { quantity: 8000, cost: 224.35 },
        { quantity: 9000, cost: 443.85 },
        { quantity: 10000, cost: 251.05 }
      ],
      note: "A6 (105mm x 148mm), Gloss Art Paper 100gsm."
    },
    "flyer-a4": {
      itemType: "flyers",
      label: "A4 - Gloss Art Paper 100gsm",
      paper: "Gloss Art Paper 100gsm",
      sizeText: "A4 (210mm x 297mm)",
      tiers: [
        { quantity: 300, cost: 133.4 },
        { quantity: 500, cost: 143.1 },
        { quantity: 1000, cost: 154 },
        { quantity: 2000, cost: 202.55 },
        { quantity: 3000, cost: 251.05 },
        { quantity: 4000, cost: 298.35 },
        { quantity: 5000, cost: 361.4 },
        { quantity: 6000, cost: 459.65 },
        { quantity: 8000, cost: 557.85 },
        { quantity: 10000, cost: 664.6 }
      ],
      note: "A4 (210mm x 297mm), Gloss Art Paper 100gsm."
    },
    "flyer-a3": {
      itemType: "flyers",
      label: "A3 - Gloss Art Paper 100gsm",
      paper: "Gloss Art Paper 100gsm",
      sizeText: "A3 (297mm x 420mm)",
      tiers: [
        { quantity: 300, cost: 231.65 },
        { quantity: 500, cost: 240.1 },
        { quantity: 1000, cost: 277.7 },
        { quantity: 2000, cost: 390.5 },
        { quantity: 3000, cost: 489.95 },
        { quantity: 4000, cost: 589.4 },
        { quantity: 5000, cost: 715.5 },
        { quantity: 6000, cost: 878.05 },
        { quantity: 8000, cost: 998.95 },
        { quantity: 10000, cost: 1301.9 }
      ],
      note: "A3 (297mm x 420mm), Gloss Art Paper 100gsm."
    },
    "sticker-vinyl": {
      itemType: "sticker",
      label: "Sticker Vinyl",
      rate: 8,
      note: "Sticker vinyl calculated by square feet. Edit rate if material changes."
    },
    "sticker-transparent": {
      itemType: "sticker",
      label: "Sticker Transparent",
      rate: 10,
      note: "Transparent sticker calculated by square feet. Edit rate if material changes."
    }
  }
};

const fields = {
  itemType: document.querySelector("#itemType"),
  materialPreset: document.querySelector("#materialPreset"),
  width: document.querySelector("#width"),
  height: document.querySelector("#height"),
  rate: document.querySelector("#rate"),
  quantity: document.querySelector("#quantity"),
  quantitySelect: document.querySelector("#quantitySelect"),
  designCharge: document.querySelector("#designCharge"),
  markupPercent: document.querySelector("#markupPercent"),
  rounding: document.querySelector("#rounding"),
  finishingNote: document.querySelector("#finishingNote")
};

const labels = {
  rate: document.querySelector("#rateLabel"),
  size: document.querySelector("#sizeLabel")
};

const output = {
  error: document.querySelector("#errorMessage"),
  totalPrice: document.querySelector("#totalPrice"),
  formula: document.querySelector("#formulaText"),
  item: document.querySelector("#summaryItem"),
  size: document.querySelector("#summarySize"),
  area: document.querySelector("#summaryArea"),
  print: document.querySelector("#summaryPrint"),
  markup: document.querySelector("#summaryMarkup"),
  design: document.querySelector("#summaryDesign"),
  note: document.querySelector("#summaryNote"),
  copyStatus: document.querySelector("#copyStatus")
};

const buttons = {
  reset: document.querySelector("#resetButton"),
  whatsapp: document.querySelector("#copyWhatsapp"),
  internal: document.querySelector("#copyInternal"),
  quickSizes: document.querySelectorAll("[data-size]")
};

const areaFields = document.querySelectorAll(".area-field");
const namecardFields = document.querySelectorAll(".namecard-field");
const flyersFields = document.querySelectorAll(".flyers-field");
const markupFields = document.querySelectorAll(".markup-field");
const markupSummary = document.querySelector(".markup-summary");

const money = new Intl.NumberFormat("ms-MY", {
  style: "currency",
  currency: "MYR",
  minimumFractionDigits: 2
});

let latestQuote = null;

function moneyText(value) {
  return money.format(value);
}

function numberValue(field) {
  return Number.parseFloat(field.value);
}

function plainNumber(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2);
}

function currentQuantityValue() {
  return fields.quantitySelect.hidden
    ? Number.parseFloat(fields.quantity.value)
    : Number.parseFloat(fields.quantitySelect.value);
}

function setQuantity(value) {
  fields.quantity.value = value;
  fields.quantitySelect.value = value;
}

function getActiveTierPreset() {
  if (!isNamecardMode() && !isFlyersMode()) return null;
  return PRICE_CONFIG.materialPresets[fields.materialPreset.value] || null;
}

function populateQuantityOptions() {
  const preset = getActiveTierPreset();
  if (!preset?.tiers) return;

  fields.quantitySelect.innerHTML = preset.tiers
    .map((tier) => `<option value="${tier.quantity}">${tier.quantity.toLocaleString("en-US")} pcs</option>`)
    .join("");

  if (!preset.tiers.some((tier) => tier.quantity === Number.parseFloat(fields.quantity.value))) {
    setQuantity(preset.tiers[0].quantity);
  }
  fields.quantitySelect.value = fields.quantity.value;
}

function isNamecardMode() {
  return fields.itemType.value === "namecard";
}

function isAreaMode() {
  return fields.itemType.value === "banner" || fields.itemType.value === "sticker";
}

function isBannerMode() {
  return fields.itemType.value === "banner";
}

function isUnitMode() {
  return fields.itemType.value === "flyers";
}

function isFlyersMode() {
  return fields.itemType.value === "flyers";
}

function getPresetsForItem(itemType) {
  return Object.entries(PRICE_CONFIG.materialPresets)
    .filter(([, preset]) => preset.itemType === itemType);
}

function populateMaterialPresets() {
  const presets = getPresetsForItem(fields.itemType.value);
  fields.materialPreset.innerHTML = presets
    .map(([value, preset]) => `<option value="${value}">${preset.label}</option>`)
    .join("");
}

function applyPreset(presetKey) {
  const preset = PRICE_CONFIG.materialPresets[presetKey];
  if (!preset) return;

  if (Number.isFinite(preset.rate)) {
    fields.rate.value = preset.rate.toFixed(2);
  }
  fields.finishingNote.value = preset.note;
  if (preset.itemType === "namecard") {
    renderNamecardTierBox(presetKey);
  }
  if (preset.itemType === "flyers") {
    renderFlyersTierBox(presetKey);
  }
  if (preset.itemType === "namecard" || preset.itemType === "flyers") {
    populateQuantityOptions();
  }
}

function renderNamecardTierBox(presetKey) {
  const preset = PRICE_CONFIG.materialPresets[presetKey];
  const box = document.querySelector("#namecardTierBox");
  if (!preset || !box) return;

  const title = box.querySelector(".tier-copy strong");
  const description = box.querySelector(".tier-copy span");
  const grid = box.querySelector(".tier-grid");

  if (title) {
    title.textContent = "Namecard 54mm x 89mm";
  }
  if (description) {
    description.textContent = preset.note;
  }
  if (grid) {
    grid.innerHTML = preset.tiers
      .map((tier) => `<span>${plainNumber(tier.quantity)} pcs</span><strong>${moneyText(tier.cost)}</strong>`)
      .join("");
  }
}

function renderFlyersTierBox(presetKey) {
  const preset = PRICE_CONFIG.materialPresets[presetKey];
  const box = document.querySelector("#flyersTierBox");
  if (!preset || !box) return;

  const title = box.querySelector(".tier-copy strong");
  const description = box.querySelector(".tier-copy span");
  const grid = box.querySelector(".tier-grid");

  if (title) {
    title.textContent = preset.label;
  }
  if (description) {
    description.textContent = `${preset.sizeText}\n${preset.paper}`;
  }
  if (grid) {
    grid.innerHTML = preset.tiers
      .map((tier) => `<span>${tier.quantity.toLocaleString("en-US")} pcs</span><strong>${moneyText(tier.cost)}</strong>`)
      .join("");
  }
}

function syncModeFields() {
  const namecardMode = isNamecardMode();
  const areaMode = isAreaMode();
  const flyersMode = isFlyersMode();
  const bannerMode = isBannerMode();

  areaFields.forEach((element) => {
    element.hidden = !areaMode;
  });
  namecardFields.forEach((element) => {
    element.hidden = !namecardMode;
  });
  flyersFields.forEach((element) => {
    element.hidden = !flyersMode;
  });
  markupFields.forEach((element) => {
    element.hidden = bannerMode;
  });
  if (markupSummary) {
    markupSummary.hidden = bannerMode;
  }

  fields.rate.disabled = namecardMode || flyersMode;
  fields.rate.parentElement.hidden = namecardMode || flyersMode;
  fields.markupPercent.disabled = bannerMode;
  fields.quantity.hidden = namecardMode || flyersMode;
  fields.quantity.parentElement.hidden = namecardMode || flyersMode;
  fields.quantitySelect.hidden = !(namecardMode || flyersMode);
  fields.quantitySelect.parentElement.hidden = !(namecardMode || flyersMode);
  fields.quantity.step = namecardMode || flyersMode ? "100" : "1";

  if (namecardMode) {
    fields.quantity.setAttribute("list", "namecardQuantityList");
    labels.rate.textContent = "Rate";
    labels.size.textContent = "Size (feet)";
  } else if (flyersMode) {
    fields.quantity.setAttribute("list", "flyersQuantityList");
    labels.rate.textContent = "Rate";
    labels.size.textContent = "Size";
  } else {
    fields.quantity.removeAttribute("list");
    labels.rate.textContent = isUnitMode() ? "Rate / pc" : "Rate / sq ft";
    labels.size.textContent = fields.itemType.value === "sticker" ? "Size (feet)" : "Size (feet)";
  }
}

function syncPresetForItemType() {
  populateMaterialPresets();
  const firstPreset = getPresetsForItem(fields.itemType.value)[0]?.[0];
  fields.materialPreset.value = firstPreset || "";
  applyPreset(fields.materialPreset.value);

  if (isNamecardMode()) {
    setQuantity(100);
  } else if (isUnitMode()) {
    setQuantity(600);
  } else {
    setQuantity(1);
  }

  fields.designCharge.value = "0.00";
  fields.markupPercent.value = isBannerMode() ? "0" : "50";
  fields.rounding.value = "none";
  syncModeFields();
}

function applyDefaults() {
  const defaults = PRICE_CONFIG.defaults;
  fields.itemType.value = defaults.itemType;
  populateMaterialPresets();
  fields.materialPreset.value = defaults.materialPreset;
  fields.width.value = defaults.width;
  fields.height.value = defaults.height;
  setQuantity(defaults.quantity);
  fields.designCharge.value = defaults.designCharge.toFixed(2);
  fields.markupPercent.value = defaults.markupPercent;
  fields.rounding.value = defaults.rounding;
  applyPreset(defaults.materialPreset);
  syncModeFields();
  calculate();
}

function roundPrice(value, mode) {
  const rules = {
    "nearest-1": { type: "nearest", amount: 1 },
    "nearest-5": { type: "nearest", amount: 5 },
    "nearest-10": { type: "nearest", amount: 10 },
    "up-1": { type: "up", amount: 1 },
    "up-5": { type: "up", amount: 5 },
    "up-10": { type: "up", amount: 10 }
  };
  const rule = rules[mode];
  if (!rule) return value;
  return rule.type === "up"
    ? Math.ceil(value / rule.amount) * rule.amount
    : Math.round(value / rule.amount) * rule.amount;
}

function getNamecardTier(quantity, presetKey = fields.materialPreset.value) {
  const tiers = PRICE_CONFIG.materialPresets[presetKey]?.tiers || [];
  return tiers.find((tier) => tier.quantity === quantity);
}

function getTier(presetKey, quantity) {
  const tiers = PRICE_CONFIG.materialPresets[presetKey]?.tiers || [];
  return tiers.find((tier) => tier.quantity === quantity);
}

function getValues() {
  return {
    itemType: fields.itemType.value,
    materialPreset: fields.materialPreset.value,
    width: numberValue(fields.width),
    height: numberValue(fields.height),
    rate: numberValue(fields.rate),
    quantity: currentQuantityValue(),
    designCharge: numberValue(fields.designCharge),
    markupPercent: numberValue(fields.markupPercent),
    rounding: fields.rounding.value,
    finishingNote: fields.finishingNote.value.trim()
  };
}

function validate(values) {
  if (![values.quantity, values.designCharge, values.markupPercent].every(Number.isFinite)) {
    return "Please enter valid numbers for quantity, markup and design charge.";
  }
  if (values.quantity < 1 || values.designCharge < 0 || values.markupPercent < 0) {
    return "Quantity must be more than zero. Markup and design charge cannot be negative.";
  }

  if (isNamecardMode()) {
    if (!getNamecardTier(values.quantity, values.materialPreset)) {
      return "Please choose a quantity available for the selected namecard material.";
    }
    return "";
  }

  if (isFlyersMode()) {
    const tier = getTier(values.materialPreset, values.quantity);
    if (!tier) {
      return "Please choose a quantity available for the selected flyers size.";
    }
    if (!Number.isFinite(tier.cost)) {
      return "Harga kos flyers belum diisi untuk size dan quantity ini.";
    }
    return "";
  }

  if (!Number.isFinite(values.rate) || values.rate < 0) {
    return "Please enter a valid rate.";
  }

  if (isAreaMode() && (![values.width, values.height].every(Number.isFinite) || values.width <= 0 || values.height <= 0)) {
    return "Width and height must be more than zero.";
  }

  return "";
}

function buildQuote(values, base) {
  const effectiveMarkupPercent = values.itemType === "banner" ? 0 : values.markupPercent;
  const markupAmount = base.printSubtotal * (effectiveMarkupPercent / 100);
  const beforeRounding = base.printSubtotal + markupAmount + values.designCharge;
  const total = roundPrice(beforeRounding, values.rounding);
  const itemLabel = PRICE_CONFIG.itemTypes[values.itemType] || values.itemType;
  const materialLabel = PRICE_CONFIG.materialPresets[values.materialPreset]?.label || values.materialPreset;

  return {
    ...values,
    ...base,
    markupPercent: effectiveMarkupPercent,
    markupAmount,
    beforeRounding,
    total,
    itemLabel,
    materialLabel
  };
}

function calculate() {
  const values = getValues();
  const error = validate(values);

  if (error) {
    output.error.textContent = error;
    latestQuote = null;
    return;
  }

  output.error.textContent = "";

  if (isNamecardMode()) {
    const preset = PRICE_CONFIG.materialPresets[values.materialPreset];
    const tier = getNamecardTier(values.quantity, values.materialPreset);
    latestQuote = buildQuote(values, {
      mode: "namecard",
      area: 0,
      printRaw: tier.cost,
      printSubtotal: tier.cost,
      sizeText: "54mm x 89mm",
      rate: tier.cost / values.quantity,
      finishingNote: preset.note
    });
    renderQuote(latestQuote);
    return;
  }

  if (isUnitMode()) {
    const preset = PRICE_CONFIG.materialPresets[values.materialPreset];
    const tier = getTier(values.materialPreset, values.quantity);
    const printSubtotal = tier.cost;
    latestQuote = buildQuote(values, {
      mode: "flyers",
      area: 0,
      printRaw: printSubtotal,
      printSubtotal,
      sizeText: preset.sizeText,
      rate: printSubtotal / values.quantity,
      finishingNote: preset.note
    });
    renderQuote(latestQuote);
    return;
  }

  const area = values.width * values.height;
  const printSubtotal = area * values.rate * values.quantity;
  latestQuote = buildQuote(values, {
    mode: "area",
    area,
    printRaw: printSubtotal,
    printSubtotal,
    sizeText: `${plainNumber(values.width)} ft x ${plainNumber(values.height)} ft`,
    finishingNote: values.finishingNote
  });
  renderQuote(latestQuote);
}

function renderQuote(quote) {
  output.totalPrice.textContent = moneyText(quote.total);

  if (quote.mode === "namecard") {
    output.formula.textContent = `${plainNumber(quote.quantity)} pcs: ${moneyText(quote.printSubtotal)} + ${plainNumber(quote.markupPercent)}% markup`;
    output.size.textContent = quote.sizeText;
    output.area.textContent = `${plainNumber(quote.quantity)} pcs`;
  } else if (quote.mode === "flyers") {
    output.formula.textContent = `${moneyText(quote.rate)} x ${plainNumber(quote.quantity)} pcs + ${plainNumber(quote.markupPercent)}% markup`;
    output.size.textContent = quote.sizeText;
    output.area.textContent = `${plainNumber(quote.quantity)} pcs`;
  } else {
    output.formula.textContent = `${plainNumber(quote.width)} x ${plainNumber(quote.height)} x ${moneyText(quote.rate)} x ${plainNumber(quote.quantity)} + ${plainNumber(quote.markupPercent)}% markup`;
    if (quote.itemType === "banner") {
      output.formula.textContent = `${plainNumber(quote.width)} x ${plainNumber(quote.height)} x ${moneyText(quote.rate)} x ${plainNumber(quote.quantity)}`;
    }
    output.size.textContent = quote.sizeText;
    output.area.textContent = `${quote.area.toFixed(2)} sq ft`;
  }

  output.item.textContent = `${quote.itemLabel} - ${quote.materialLabel}`;
  output.print.textContent = moneyText(quote.printSubtotal);
  output.markup.textContent = `${moneyText(quote.markupAmount)} (${plainNumber(quote.markupPercent)}%)`;
  output.design.textContent = moneyText(quote.designCharge);
  output.note.textContent = quote.finishingNote || "No finishing note.";
}

function whatsappText(quote) {
  const preset = PRICE_CONFIG.materialPresets[quote.materialPreset];
  const itemPrice = quote.printSubtotal + quote.markupAmount;
  const priceLabel = {
    namecard: "Harga Namecard",
    flyers: "Harga Flyers",
    area: quote.itemType === "sticker" ? "Harga Sticker" : "Harga Banting / Banner"
  }[quote.mode] || "Harga";
  const lines = [
    "Hi, quotation from Firejets:",
    `Item: ${quote.itemLabel}`
  ];

  if (quote.mode === "area") {
    lines.push(
      `Size: ${quote.sizeText}`,
      `Material  :  ${quote.materialLabel}`,
      `Qty: ${plainNumber(quote.quantity)} pcs`
    );
  } else if (quote.mode === "flyers") {
    lines.push(
      `Size: ${quote.sizeText}`,
      `Material  :  ${preset?.paper || quote.materialLabel}`,
      `Qty: ${plainNumber(quote.quantity)} pcs`
    );
  } else {
    lines.push(
      `Size: ${quote.sizeText}`,
      `Material  :  ${quote.materialLabel}`,
      `Qty: ${plainNumber(quote.quantity)} pcs`
    );
  }

  lines.push(
    "",
    `${priceLabel}: ${moneyText(itemPrice)}`,
    `Harga Design: ${moneyText(quote.designCharge)}`,
    `Total: ${moneyText(quote.total)}`
  );

  return lines.join("\n");
}

function internalText(quote) {
  const lines = [
    "FIREJETS INTERNAL COSTING",
    `Item Type: ${quote.itemLabel}`,
    `Material Preset: ${quote.materialLabel}`
  ];

  if (quote.mode === "area") {
    lines.push(
      `Formula: ${plainNumber(quote.width)} x ${plainNumber(quote.height)} x ${quote.rate.toFixed(2)} x ${plainNumber(quote.quantity)}`,
      `Area: ${quote.area.toFixed(2)} sq ft`
    );
  } else if (quote.mode === "flyers") {
    lines.push(
      `Size: ${quote.sizeText}`,
      `Formula: ${quote.rate.toFixed(2)} x ${plainNumber(quote.quantity)} pcs`
    );
  } else {
    lines.push(
      `Size: ${quote.sizeText}`,
      `Quantity: ${plainNumber(quote.quantity)} pcs`,
      `Cost / pcs: ${moneyText(quote.rate)}`
    );
  }

  lines.push(
    `Raw Cost: ${moneyText(quote.printRaw)}`,
    `Print Subtotal: ${moneyText(quote.printSubtotal)}`,
    `Markup: ${plainNumber(quote.markupPercent)}% (${moneyText(quote.markupAmount)})`,
    `Design Charge: ${moneyText(quote.designCharge)}`,
    `Before Rounding: ${moneyText(quote.beforeRounding)}`,
    `Rounding: ${quote.rounding}`,
    `Final Total: ${moneyText(quote.total)}`,
    `Note: ${quote.finishingNote || "-"}`
  );

  return lines.join("\n");
}

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    output.copyStatus.textContent = successMessage;
  } catch (error) {
    output.copyStatus.textContent = "Copy failed. Select and copy manually if browser blocks clipboard.";
  }
}

function copyQuote(type) {
  calculate();
  if (!latestQuote) return;

  const isWhatsapp = type === "whatsapp";
  const text = isWhatsapp ? whatsappText(latestQuote) : internalText(latestQuote);
  const message = isWhatsapp ? "WhatsApp quotation copied." : "Internal costing copied.";
  copyText(text, message);
}

function bindEvents() {
  Object.values(fields).forEach((field) => {
    field.addEventListener("input", calculate);
    field.addEventListener("change", calculate);
  });

  fields.materialPreset.addEventListener("change", () => {
    applyPreset(fields.materialPreset.value);
    if (isNamecardMode() && !getNamecardTier(numberValue(fields.quantity), fields.materialPreset.value)) {
      setQuantity(PRICE_CONFIG.materialPresets[fields.materialPreset.value].tiers[0].quantity);
    }
    calculate();
  });

  fields.itemType.addEventListener("change", () => {
    syncPresetForItemType();
    calculate();
  });

  buttons.quickSizes.forEach((button) => {
    button.addEventListener("click", () => {
      const [width, height] = button.dataset.size.split("x");
      fields.width.value = width;
      fields.height.value = height;
      calculate();
    });
  });

  buttons.reset.addEventListener("click", applyDefaults);
  buttons.whatsapp.addEventListener("click", () => copyQuote("whatsapp"));
  buttons.internal.addEventListener("click", () => copyQuote("internal"));
}

const dataList = document.createElement("datalist");
dataList.id = "namecardQuantityList";
dataList.innerHTML = [...new Set(getPresetsForItem("namecard")
  .flatMap(([, preset]) => preset.tiers.map((tier) => tier.quantity)))]
  .sort((a, b) => a - b)
  .map((quantity) => `<option value="${quantity}"></option>`)
  .join("");
document.body.appendChild(dataList);

const flyersDataList = document.createElement("datalist");
flyersDataList.id = "flyersQuantityList";
flyersDataList.innerHTML = [250, 300, 500, 600, 1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000]
  .map((quantity) => `<option value="${quantity}"></option>`)
  .join("");
document.body.appendChild(flyersDataList);

populateMaterialPresets();
bindEvents();
applyDefaults();
