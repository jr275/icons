# OTEC JSON Schema Guide

## Understanding the Schema

The OTEC JSON Schema (draft 2020-12) defines the structure and constraints for experience classifications.

### Schema Location

```
schema/experience.schema.json
```

### Full Schema

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://www.aeriva.io/otec/schema/experience.schema.json",
  "title": "OTEC Experience Classification",
  "type": "object",
  "required": ["experience"],
  "properties": {
    "experience": {
      "type": "string",
      "enum": [ /* 28 category IDs */ ]
    },
    "verified": {
      "type": "boolean",
      "default": false
    },
    "verification_level": {
      "type": "string",
      "enum": ["declared", "verified", "certified"],
      "default": "declared"
    },
    "verified_by": {
      "type": ["string", "null"],
      "description": "Certifying organization (required if verified=true)"
    },
    "metadata": {
      "type": "object",
      "properties": {
        "duration_minutes": { "type": "integer" },
        "max_participants": { "type": "integer" },
        "difficulty_level": { "enum": ["easy", "moderate", "hard"] },
        "age_requirement": { "type": "integer" }
      }
    }
  }
}
```

## Field Reference

### `experience` (Required)

**Type**: String (Enum)

**Valid Values**: One of 28 OTEC categories:
- `spa`, `wellness_retreat`, `yoga_retreat`, `thermal_bath`
- `hiking`, `mountaineering`, `water_sports`, `extreme_sports`
- `archaeological_tour`, `museum_visit`, `cultural_festival`, `historical_site`
- `nature_walk`, `wildlife_safari`, `bird_watching`, `botanical_garden`
- `romantic_getaway`, `couples_spa`, `sunset_experience`, `wine_tasting`
- `food_tour`, `cooking_class`, `farm_to_table`
- `family_resort`, `theme_park`, `beach_resort`, `kids_activities`
- `nightclub`, `karaoke`, `bar_lounge`, `live_music`

**Example**:
```json
{ "experience": "wellness_retreat" }
```

### `verified` (Optional)

**Type**: Boolean

**Default**: `false`

**Meaning**: Has this experience been verified by a third party?

**Example**:
```json
{ "verified": true }
```

### `verification_level` (Optional)

**Type**: String (Enum: `declared`, `verified`, `certified`)

**Default**: `declared`

**Rules**:
- Can only be `verified` or `certified` if `verified` is `true`
- Progression: `declared` → `verified` → `certified`

**Example**:
```json
{ "verification_level": "certified" }
```

### `verified_by` (Optional)

**Type**: String or Null

**When Required**: When `verified` is `true`

**Examples**:
```json
{
  "verified": true,
  "verified_by": "Aeriva Certification Board"
}
```

### `metadata` (Optional)

**Type**: Object

**Allowed Properties**:

| Field | Type | Min | Max | Example |
|-------|------|-----|-----|----------|
| `duration_minutes` | Integer | 0 | ∞ | 480 (8 hours) |
| `max_participants` | Integer | 1 | ∞ | 50 |
| `difficulty_level` | Enum | - | - | "moderate" |
| `age_requirement` | Integer | 0 | ∞ | 18 |

**Example**:
```json
{
  "metadata": {
    "duration_minutes": 10080,
    "max_participants": 50,
    "difficulty_level": "moderate",
    "age_requirement": 18
  }
}
```

## Validation Examples

### Valid Document

```json
{
  "experience": "wellness_retreat",
  "verified": true,
  "verification_level": "certified",
  "verified_by": "Aeriva Certification Board",
  "metadata": {
    "duration_minutes": 10080,
    "max_participants": 50,
    "difficulty_level": "moderate",
    "age_requirement": 18
  }
}
```

### Minimal Valid Document

```json
{
  "experience": "hiking"
}
```

### Invalid Document (will fail validation)

```json
{
  "experience": "hiking_adventure",  // ❌ Invalid enum value
  "verified": true,
  "verified_by": null  // ❌ verified_by required when verified=true
}
```

## Validation Tools

### Command Line (Node.js)

```bash
npm install ajv-cli
ajv validate -s schema/experience.schema.json -d data.json
```

### JavaScript

```javascript
import Ajv from 'ajv';
import schema from './schema/experience.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

if (validate(data)) {
  console.log('Valid!');
} else {
  console.log('Errors:', validate.errors);
}
```

### Python

```python
import json
from jsonschema import validate, ValidationError

with open('schema/experience.schema.json') as f:
    schema = json.load(f)

with open('data.json') as f:
    data = json.load(f)

try:
    validate(instance=data, schema=schema)
    print('Valid!')
except ValidationError as e:
    print(f'Invalid: {e.message}')
```

## Advanced: Custom Extensions

You can extend the schema with additional properties:

```json
{
  "experience": "yoga_retreat",
  "verified": false,
  "x-custom-field": "your value"
}
```

The schema allows additional properties by default. To disable:

```json
{ "additionalProperties": false }
```
