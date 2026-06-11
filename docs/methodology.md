# OTEC Methodology

## Introduction

The Open Travel Experience Classification (OTEC) standard was developed to provide a machine-readable, globally consistent taxonomy for describing travel experiences offered by hotels, resorts, tour operators, and destination management companies.

## Design Principles

1. **Open**: Not owned or controlled by any single organization
2. **Extensible**: Can be extended with new categories through community consensus
3. **Machine-Readable**: Valid JSON and JSON Schema for automated processing
4. **Verifiable**: Includes verification levels (Declared, Verified, Certified)
5. **Multilingual**: All categories have labels in English, Portuguese, and Spanish
6. **Icon-Based**: Each category includes an SVG icon for visual identification

## Category Structure

OTEC organizes experiences into 8 major groups:

1. **Wellness & Relaxation** (4 categories)
2. **Adventure** (4 categories)
3. **Culture & History** (4 categories)
4. **Nature** (4 categories)
5. **Romance** (4 categories)
6. **Culinary** (3 categories)
7. **Family** (4 categories)
8. **Nightlife** (4 categories)

Each category includes:
- Unique identifier (snake_case)
- English, Portuguese, and Spanish names
- Detailed description in multiple languages
- Associated SVG icon
- Parent category reference

## JSON Structure

All experience definitions follow a consistent JSON schema:

```json
{
  "id": "romantic_getaway",
  "name_en": "Romantic Getaway",
  "name_pt": "Fuga Romântica",
  "name_es": "Escapada Romântica",
  "description_en": "Intimate getaways designed for couples...",
  "description_pt": "Fugas íntimas projetadas para casais...",
  "description_es": "Escapadas íntimas diseñadas para parejas...",
  "icon": "romantic_getaway.svg",
  "parent": "romance"
}
```

## Validation

All instances must conform to the JSON Schema defined in `schema/experience.schema.json`.

### Schema Validation Example

```bash
npm install ajv-cli
ajv validate -s schema/experience.schema.json -d examples/hotel-single.json
```

## Verification Levels

See [Verification Levels Documentation](verification-levels.md) for detailed information on how properties claim and verify experience classifications.
