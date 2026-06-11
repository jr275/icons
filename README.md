# OTEC — Open Travel Experience Classification

**A global open standard for classifying travel experiences, maintained by Aeriva.**

## Overview

OTEC provides a machine-readable, extensible taxonomy and JSON Schema for categorizing and describing travel experiences — from hotels to tour operators to destination management companies.

- **23 experience categories** with multilingual labels
- **Formal JSON Schema** (draft 2020-12) for validation
- **SVG icons** for each category
- **Practical examples** for HTML/JSON-LD, React, Next.js, WordPress
- **Verification levels**: Declared → Verified → Certified

## Quick Start

### Using the Taxonomy

```json
{
  "experience": "romantic_getaway",
  "verified": false,
  "verified_by": null
}
```

### Validation with Schema

```bash
npm install ajv-cli
ajv validate -s schema/experience.schema.json -d examples/hotel-single.json
```

## Structure

```
.
├── taxonomy/              # JSON definitions of all experience categories
├── schema/                # JSON Schema validators
├── icons/                 # SVG icons for each category
├── examples/              # Implementation examples
│   ├── html/
│   ├── react/
│   ├── nextjs/
│   ├── wordpress/
│   └── json-ld/
└── docs/                  # Full documentation and methodology
```

## Categories

- **Wellness & Relaxation**: spa, wellness_retreat, yoga_retreat, thermal_bath
- **Adventure**: hiking, mountaineering, water_sports, extreme_sports
- **Culture & History**: archaeological_tour, museum_visit, cultural_festival, historical_site
- **Nature**: nature_walk, wildlife_safari, bird_watching, botanical_garden
- **Romance**: romantic_getaway, couples_spa, sunset_experience, wine_tasting
- **Culinary**: food_tour, cooking_class, wine_tasting, farm_to_table
- **Family**: family_resort, theme_park, beach_resort, kids_activities
- **Nightlife**: nightclub, karaoke, bar_lounge, live_music

## Documentation

Full documentation available in `/docs`:

- [Methodology](docs/methodology.md) — How OTEC was designed
- [Verification Levels](docs/verification-levels.md) — Declared/Verified/Certified
- [JSON Schema Guide](docs/schema-guide.md) — How to validate
- [Implementation Guide](docs/implementation-guide.md) — Integrate into your system

## License

MIT — See LICENSE file

## Contributing

Proposals for new categories? Open an issue or discussion.

---

**Maintained by Aeriva** — Making travel classification open and standardized.
