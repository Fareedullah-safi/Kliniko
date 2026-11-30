import sanitizeHtml from "sanitize-html";

const MAX_CARDS = 50;
const MAX_RICH_LENGTH = 10000;

const cleanHtml = (html) =>
  sanitizeHtml(html, {
    allowedTags: [
      ...new Set([...sanitizeHtml.defaults.allowedTags, "span", "h1", "h2"]),
    ],

    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      "*": ["style"],
      a: ["href", "title", "target", "rel"],
    },

    allowedClasses: {
      "*": [/^ql-(?:align|size|indent)-[a-z0-9-]+$/],
    },

    allowedStyles: {
      "*": {
        color: [/^#[a-f\d]{3,8}$/i, /^rgba?\([\d.,\s%]+\)$/i],
        "background-color": [/^#[a-f\d]{3,8}$/i, /^rgba?\([\d.,\s%]+\)$/i],
        "text-align": [/^(left|center|right|justify)$/],
      },
    },

    allowedSchemes: ["https", "http", "mailto", "tel"],
  });

function visible(html) {
  return sanitizeHtml(html, {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/&(?:nbsp|#160|#xA0);/gi, " ")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .trim();
}

function validLink(link, isImage = false) {
  if (!link) return true;

  if (
    link.startsWith("/") &&
    !link.startsWith("//") &&
    !/[\\\s]/.test(link)
  ) {
    return true;
  }

  if (!isImage && /^#[a-z\d_-]+$/i.test(link)) {
    return true;
  }

  try {
    const url = new URL(link);

    return (
      (isImage
        ? url.protocol === "https:"
        : ["http:", "https:"].includes(url.protocol)) &&
      Boolean(url.hostname)
    );
  } catch {
    return false;
  }
}

function cleanFields(fields, input, location, errors) {
  const result = {};

  const source =
    input && typeof input === "object" && !Array.isArray(input) ? input : {};

  for (const field of fields) {
    const value = source[field.key];
    const key = `${location}.${field.key}`;

    // Multilingual rich text.
    if (field.type === "rich") {
      if (
        value != null &&
        (typeof value !== "object" || Array.isArray(value))
      ) {
        errors[key] = `${field.label} must contain language translations.`;
        continue;
      }

      const translations = {};

      for (const [code, raw] of Object.entries(value || {})) {
        if (
          !/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(code) ||
          typeof raw !== "string"
        ) {
          errors[key] = `${field.label} has an invalid language entry.`;
          continue;
        }

        if (raw.length > MAX_RICH_LENGTH) {
          errors[key] = `${field.label} is too long in ${code}.`;
          continue;
        }

        translations[code.toLowerCase()] = cleanHtml(raw);
      }

      if (field.required && !visible(translations.en || "")) {
        errors[key] = `${field.label} is required in English.`;
      }

      result[field.key] = translations;
      continue;
    }

    // Album photos. Older albums may have an empty string or an array of URLs.
    if (field.type === "gallery") {
      const items = value == null || value === "" ? [] : value;

      if (!Array.isArray(items)) {
        errors[key] = `${field.label} must be a list of photos.`;
        continue;
      }

      const photos = [];

      for (const item of items) {
        const photo = typeof item === "string" ? { url: item } : item;
        const url = typeof photo?.url === "string" ? photo.url.trim() : "";
        const publicId = photo?.publicId ?? "";

        if (!url || url.length > 2000 || !validLink(url, true)) {
          errors[key] = `${field.label} contains an invalid image URL.`;
          break;
        }

        if (
          typeof publicId !== "string" ||
          publicId.length > 250 ||
          (publicId &&
            (!/^[a-z\d_./-]+$/i.test(publicId) ||
              publicId.split("/").includes("..")))
        ) {
          errors[key] = `${field.label} contains an invalid image public ID.`;
          break;
        }

        photos.push({
          url,
          publicId,
          ...(photo.alt != null ? { alt: photo.alt } : {}),
        });
      }

      if (field.required && items.length === 0) {
        errors[key] = `${field.label} is required.`;
      }

      result[field.key] = photos;
      continue;
    }

    // Single image shared across languages.
    if (field.type === "image") {
      const url = typeof value === "string" ? value.trim() : "";
      const idValue = source[`${field.key}PublicId`];
      const id = typeof idValue === "string" ? idValue.trim() : "";

      if (url.length > 2000 || !validLink(url, true)) {
        errors[key] =
          `${field.label} must be a valid HTTPS image URL or internal path.`;
      }

      if (
        id.length > 250 ||
        (id && (!/^[a-z\d_./-]+$/i.test(id) || id.split("/").includes("..")))
      ) {
        errors[key] = `${field.label} has an invalid public ID.`;
      }

      result[field.key] = url;
      result[`${field.key}PublicId`] = url ? id : "";
      continue;
    }

    // Text, links, numbers, and dates.
    if (value != null && typeof value !== "string") {
      errors[key] = `${field.label} must be a string.`;
      continue;
    }

    const v = (value || "").trim();

    if (v.length > 2000) {
      errors[key] = `${field.label} is too long.`;
    }

    if (
      ["buttonLink", "appointmentLink", "videoLink", "link"].includes(
        field.key,
      ) &&
      !validLink(v)
    ) {
      errors[key] = `${field.label} must be a valid URL or internal link.`;
    }

    if (field.type === "date" && v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) {
      errors[key] = `${field.label} requires YYYY-MM-DD.`;
    }

    if (
      field.type === "number" &&
      v &&
      (!Number.isFinite(Number(v)) || Number(v) < 1 || Number(v) > 5)
    ) {
      errors[key] = `${field.label} must be between 1 and 5.`;
    }

    result[field.key] = v;
  }

  return result;
}

export function validateSectionDraft(config, payload) {
  const errors = {};

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return {
      data: null,
      errors: { form: "Invalid request body." },
    };
  }

  if (
    payload.content == null ||
    typeof payload.content !== "object" ||
    Array.isArray(payload.content)
  ) {
    return {
      data: null,
      errors: { content: "Section content is required." },
    };
  }

  if (payload.cards != null && !Array.isArray(payload.cards)) {
    return {
      data: null,
      errors: { cards: "Cards must be an array." },
    };
  }

  const cardsInput = payload.cards || [];

  if (cardsInput.length > MAX_CARDS) {
    errors.cards = `Maximum ${MAX_CARDS} cards allowed.`;
  }

  if (!config.cardFields && cardsInput.length) {
    errors.cards = "This section does not support cards.";
  }

  const content = cleanFields(
    config.fields,
    payload.content,
    "content",
    errors,
  );

  const seenIds = new Set();

  const cards = (config.cardFields ? cardsInput.slice(0, MAX_CARDS) : []).map(
    (card, index) => {
      const id = card?.id;

      if (
        typeof id !== "string" ||
        !/^[a-z0-9_-]{1,80}$/i.test(id) ||
        seenIds.has(id)
      ) {
        errors[`cards.${index}.id`] = "Each card must have a unique valid ID.";
      }

      if (typeof id === "string") {
        seenIds.add(id);
      }

      return {
        id,
        ...cleanFields(config.cardFields, card, `cards.${index}`, errors),
      };
    },
  );

  return {
    data: Object.keys(errors).length ? null : { content, cards },
    errors,
  };
}

export function collectImageIds(config, data) {
  const all = new Set();

  const add = (fields, values) => {
    for (const field of fields || []) {
      if (field.type === "gallery") {
        const photos = values?.[field.key];

        if (Array.isArray(photos)) {
          for (const photo of photos) {
            if (typeof photo?.publicId === "string" && photo.publicId) {
              all.add(photo.publicId);
            }
          }
        }

        continue;
      }

      if (field.type !== "image") continue;

      const id = values?.[`${field.key}PublicId`];

      if (typeof id === "string" && id) {
        all.add(id);
      }
    }
  };

  add(config.fields, data?.content);

  for (const card of data?.cards || []) {
    add(config.cardFields, card);
  }

  return all;
}