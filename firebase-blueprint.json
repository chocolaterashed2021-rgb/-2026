{
  "entities": {
    "User": {
      "title": "User",
      "description": "User profile information.",
      "type": "object",
      "properties": {
        "uid": { "type": "string", "description": "Unique identifier for the user." },
        "displayName": { "type": "string", "description": "User's display name." },
        "email": { "type": "string", "format": "email", "description": "User's email address." },
        "photoURL": { "type": "string", "description": "URL to the user's profile photo." },
        "role": { "type": "string", "enum": ["admin", "user", "guest"], "description": "User's role in the app." },
        "createdAt": { "type": "string", "format": "date-time", "description": "When the user account was created." }
      },
      "required": ["uid", "displayName", "email", "role"]
    },
    "Asset": {
      "title": "Asset",
      "description": "A precious metal or gemstone owned by a user.",
      "type": "object",
      "properties": {
        "userId": { "type": "string", "description": "Owner's UID." },
        "type": { "type": "string", "enum": ["gold", "silver", "diamond"], "description": "Type of asset." },
        "name": { "type": "string", "description": "Name of the asset (e.g., Gold Bar 24K)." },
        "amount": { "type": "number", "description": "Quantity (grams or carats)." },
        "unit": { "type": "string", "description": "Unit of measurement (g, ct)." },
        "value": { "type": "number", "description": "Current estimated value in USD." },
        "updatedAt": { "type": "string", "format": "date-time", "description": "Last time the value was updated." }
      },
      "required": ["userId", "type", "amount", "unit", "value"]
    },
    "Transaction": {
      "title": "Transaction",
      "description": "Record of a buy or sell operation.",
      "type": "object",
      "properties": {
        "userId": { "type": "string", "description": "User's UID." },
        "type": { "type": "string", "enum": ["buy", "sell", "deposit", "withdraw"], "description": "Transaction type." },
        "assetType": { "type": "string", "enum": ["gold", "silver", "diamond", "cash"], "description": "Asset involved." },
        "amount": { "type": "number", "description": "Amount of asset." },
        "value": { "type": "number", "description": "Monetary value in USD." },
        "status": { "type": "string", "enum": ["completed", "pending", "failed"], "description": "Status of the transaction." },
        "timestamp": { "type": "string", "format": "date-time", "description": "When the transaction occurred." }
      },
      "required": ["userId", "type", "assetType", "amount", "value", "status", "timestamp"]
    },
    "Post": {
      "title": "Post",
      "description": "A community discussion post.",
      "type": "object",
      "properties": {
        "authorUid": { "type": "string", "description": "Author's UID." },
        "authorName": { "type": "string", "description": "Author's display name." },
        "authorPhoto": { "type": "string", "description": "Author's profile photo URL." },
        "content": { "type": "string", "description": "Content of the post." },
        "likesCount": { "type": "integer", "description": "Number of likes." },
        "commentsCount": { "type": "integer", "description": "Number of comments." },
        "createdAt": { "type": "string", "format": "date-time", "description": "When the post was created." }
      },
      "required": ["authorUid", "authorName", "content", "createdAt"]
    },
    "InvestmentPlan": {
      "title": "InvestmentPlan",
      "description": "An automated investment plan.",
      "type": "object",
      "properties": {
        "userId": { "type": "string", "description": "User's UID." },
        "name": { "type": "string", "description": "Plan name." },
        "assetType": { "type": "string", "enum": ["gold", "silver", "diamond"], "description": "Target asset." },
        "monthlyAmount": { "type": "number", "description": "Amount to invest monthly." },
        "status": { "type": "string", "enum": ["active", "paused"], "description": "Plan status." },
        "createdAt": { "type": "string", "format": "date-time", "description": "When the plan was created." }
      },
      "required": ["userId", "name", "assetType", "monthlyAmount", "status"]
    }
  },
  "firestore": {
    "/users/{userId}": {
      "schema": "User",
      "description": "User profile collection."
    },
    "/assets/{assetId}": {
      "schema": "Asset",
      "description": "Collection of user assets."
    },
    "/transactions/{transactionId}": {
      "schema": "Transaction",
      "description": "Collection of user transactions."
    },
    "/posts/{postId}": {
      "schema": "Post",
      "description": "Community posts collection."
    },
    "/investmentPlans/{planId}": {
      "schema": "InvestmentPlan",
      "description": "User investment plans collection."
    }
  }
}
