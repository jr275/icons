# OTEC Implementation Guide

## For Hotel Properties

### Step 1: Select Experiences

Review the 28 OTEC categories and identify which experiences your property offers.

### Step 2: Structure Your Data

Create a JSON object conforming to the OTEC schema:

```json
{
  "experience": "wellness_retreat",
  "verified": false,
  "verification_level": "declared",
  "metadata": {
    "duration_minutes": 10080,
    "max_participants": 50,
    "difficulty_level": "easy",
    "age_requirement": 18
  }
}
```

### Step 3: Validate Your Data

Use the provided JSON Schema:

```bash
npm install ajv-cli
ajv validate -s schema/experience.schema.json -d your-data.json
```

### Step 4: Publish

**Option A: JSON-LD (Recommended)**
Include OTEC data in your website's `<head>` tag:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "Your Hotel",
  "otec": {
    "experiences": [ /* ... */ ]
  }
}
</script>
```

**Option B: WordPress Plugin**
Install the OTEC plugin and select experiences from the admin panel.

**Option C: API Integration**
POST your experience data to OTEC API (coming soon).

## For Developers

### React Component

```jsx
import ExperienceCard from './ExperienceCard';

function HotelListing({ experiences }) {
  return (
    <div>
      {experiences.map(exp => (
        <ExperienceCard key={exp.experience} {...exp} />
      ))}
    </div>
  );
}
```

### Next.js Integration

See `examples/nextjs/pages/experiences.tsx` for a complete example.

### Validation in JavaScript

```javascript
import Ajv from 'ajv';
import schema from './schema/experience.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

const valid = validate(experienceData);
if (!valid) console.log(validate.errors);
```

## For Booking Platforms

### Parsing OTEC Data

```javascript
const parseOTEC = (hotelData) => {
  const otec = hotelData.otec?.experiences || [];
  return otec.map(exp => ({
    category: exp.experience,
    verified: exp.verified,
    level: exp.verification_level,
    certifier: exp.verified_by
  }));
};
```

### Filtering by Verification Level

```javascript
const certifiedExperiences = (experiences) => 
  experiences.filter(e => e.verification_level === 'certified');
```

## Troubleshooting

### Schema Validation Errors

**Error**: `experience is not valid enum value`
**Solution**: Check the experience ID matches exactly (use snake_case)

**Error**: `verified_by is required`
**Solution**: `verified_by` is optional unless `verified` is true

## Support

For questions or issues:
- 📧 support@aeriva.io
- 💬 GitHub Issues: https://github.com/jr275/icons/issues
- 🌐 Documentation: https://www.aeriva.io/otec
