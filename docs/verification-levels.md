# OTEC Verification Levels

## Overview

OTEC defines three verification levels to help consumers understand the credibility and trustworthiness of experience claims:

## 1. Declared (Default)

**Definition**: The property self-identifies with this experience type without independent verification.

**Use Cases**:
- New properties launching experiences
- Internal classifications
- Pre-certification stage

**JSON Example**:
```json
{
  "experience": "yoga_retreat",
  "verified": false,
  "verification_level": "declared"
}
```

**Trust Score**: ⭐ Low (unverified)

---

## 2. Verified

**Definition**: An independent third-party organization has reviewed and confirmed the experience meets OTEC standards.

**Verification Process**:
1. Property submits experience for verification
2. Third-party auditor conducts on-site inspection
3. Auditor verifies experience quality, safety, and authenticity
4. Auditor issues verification certificate

**Verified By Examples**:
- Aeriva Certification Board
- Travel Certification International
- Regional tourism boards

**JSON Example**:
```json
{
  "experience": "wellness_retreat",
  "verified": true,
  "verification_level": "verified",
  "verified_by": "Aeriva Certification Board"
}
```

**Trust Score**: ⭐⭐⭐ Medium-High (professionally audited)

---

## 3. Certified

**Definition**: The property has met all OTEC certification requirements, including annual re-certification and compliance audits.

**Requirements**:
- Initial Verified status for 12+ months
- 100% guest satisfaction score on experience
- Compliance with international standards
- Annual recertification audit
- Minimum 50 verified experience bookings

**Certification Benefits**:
- "OTEC Certified" badge for marketing
- Premium listing on OTEC directory
- Increased visibility in search results
- Access to OTEC marketing assets

**JSON Example**:
```json
{
  "experience": "romantic_getaway",
  "verified": true,
  "verification_level": "certified",
  "verified_by": "Aeriva Certification Board"
}
```

**Trust Score**: ⭐⭐⭐⭐⭐ High (fully certified and audited)

---

## Migration Path

Properties naturally progress through verification levels:

```
Declared → Verified (3-6 months) → Certified (12+ months)
```

## Consumer Impact

The verification level influences:
- **Search Ranking**: Certified > Verified > Declared
- **Booking Confidence**: Certified experiences show confidence badges
- **Price**: Certified experiences may command premium pricing
- **Marketing**: Certified properties receive co-marketing support

## Implementation in JSON-LD

```json
{
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "Serenity Wellness Resort",
  "otec": {
    "experiences": [
      {
        "experience": "wellness_retreat",
        "verified": true,
        "verification_level": "certified",
        "verified_by": "Aeriva Certification Board",
        "certification_date": "2026-01-15",
        "certification_expires": "2027-01-15"
      }
    ]
  }
}
```
