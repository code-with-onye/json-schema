{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "Subscription",
  "type": "object",
  "required": ["id", "userId", "plan", "status", "billingCycle"],
  "properties": {
    "id": {
      "type": "string",
      "pattern": "^[a-zA-Z0-9_-]{10,}$"
    },
    "userId": {
      "type": "string"
    },
    "status": {
      "type": "string",
      "enum": ["active", "paused", "cancelled"]
    },
    "billingCycle": {
      "type": "string",
      "enum": ["monthly", "yearly"]
    },
    "plan": {
      "type": "object",
      "required": ["name", "price", "currency"],
      "properties": {
        "name": { "type": "string" },
        "price": {
          "type": "number",
          "minimum": 0
        },
        "currency": {
          "type": "string",
          "minLength": 3,
          "maxLength": 3
        },
        "tiers": {
          "type": "array",
          "items": {
            "type": "object",
            "required": ["min", "max", "rate"],
            "properties": {
              "min": { "type": "number" },
              "max": { "type": "number" },
              "rate": { "type": "number" }
            }
          }
        }
      }
    },
    "lineItems": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["description", "amount"],
        "properties": {
          "description": { "type": "string" },
          "amount": { "type": "number" }
        }
      }
    },
    "totalAmount": {
      "type": "number"
    }
  },
  "allOf": [
    {
      "if": {
        "properties": { "billingCycle": { "const": "yearly" } }
      },
      "then": {
        "properties": {
          "discount": { "type": "number", "minimum": 0 }
        },
        "required": ["discount"]
      }
    }
  ]
}
