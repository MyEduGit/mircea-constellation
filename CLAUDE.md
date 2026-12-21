> **Every AI: read [AGENTS.md](./AGENTS.md) first.** It lists the shared places (Obsidian first, then GitHub, Drive, Notion) and the rules for every AI. Added 16 Dec 2026.

@AGENTS.md

# CLAUDE.md — Session-durable instructions for this repository

Instructions in this file are inherited by every Claude session working
in `mircea-constellation`. They are additive to [COVENANT.md](./COVENANT.md).

---

## FCA — canonical terminology (locked)

The Fork-Choice-Awareness module (`fcaclaw/`) has a **canonical
vocabulary** that must be preserved across sessions, documentation,
diagrams, and conversation.

**Definition:**

| Canonical acronym | Canonical name            | Shipped label | Code identifier    |
|-------------------|---------------------------|---------------|--------------------|
| **FCA**           | Fork-Choice-Awareness agent | —           | `Agent`            |
| **F-R**           | Fork-Recognition          | Fork          | `Agent.perceive`   |
| **C-C**           | Choice-Capacity           | Choice        | `Agent.choose`     |
| **C-A**           | Choice-Awareness          | Awareness     | `Agent.represent`  |

**Rules:**

1. Always expand **FCA** as **Fork-Choice-Awareness** unless the user
   explicitly overrides for a specific task.
2. Do not reinterpret **FCA** as any other acronym.
3. Do not rename the three primitives (**F-R / C-C / C-A**) without
   explicit user approval.
4. When documenting or diagramming FCA, preserve the triad
   **F-R / C-C / C-A**.
5. The shipped labels **Fork / Choice / Awareness** and the shipped
   code identifiers (`perceive` / `choose` / `represent`) remain valid.
   **F-R / C-C / C-A** are canonical *refinements* of those labels —
   the same three primitives named at the conceptual level. Do not
   rename code identifiers in response to terminology adoption alone.

Scope: this rule governs naming only. It does not authorize changes
to runtime behavior, signatures, or the freeze layer.

---

## Messages to Stephanos ≠ Melchizedek Truth (locked)

These are two separate sources and must never be blended.

| Source | What it is | Where it lives |
|--------|------------|----------------|
| **Messages to Stephanos** | Dr Emanoil Geaboc's (SDA, Romanian) sermon recordings, held in the `messagetostephanos@gmail.com` Gmail archive | `channels/jabbokriver/`, JRP pipeline |
| **Melchizedek Truth** | The Urantia Book teaching series (Machiventa Melchizedek, *God Never Said That*) | `channels/johnmark/`, URANTiOS |

**Rules:**

1. Never cite, quote, or summarise a Messages to Stephanos recording as
   Melchizedek Truth, or as Urantia Book teaching.
2. Never fill a Melchizedek Truth / JohnMark script, tag set or
   description with Geaboc / Stephanos material, and the reverse.
3. Melchizedek Truth content takes the Urantia Book (with its Foreword)
   as its only authority. Messages to Stephanos content is the speaker's
   own words, credited to him, and carries no Urantia Book authority.
4. In ingestion and classification, keep them as separate projects
   (`MessagesToStephanos` and `MelchizedekTruth` in
   `openclaw_ingest/classifier.py`).
