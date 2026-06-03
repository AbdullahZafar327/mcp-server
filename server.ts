// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
// import * as z from "zod/v4";

// type ToolInputField = {
//   type: string;
//   required: boolean;
//   description: string;
// };

// type ToolRoute = {
//   id: string;
//   description: string;
//   kind: "query" | "mutation" | "workflow_trigger";
//   inputFields: Record<string, ToolInputField>;
//   inputSchema: Record<string, unknown>;
//   outputSchema: Record<string, unknown>;
//   executable: boolean;
//   method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "ALL" | null;
//   endpoint: string | null;
//   requiresHumanConfirmation: boolean;
// };

// const TOOLS: ToolRoute[] = [
//   {
//     "id": "book_reservation",
//     "description": "Customer confirms a table reservation with date, time, party size, and special requests",
//     "kind": "mutation",
//     "inputFields": {
//       "name": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"name\"."
//       },
//       "email": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"email\"."
//       },
//       "phone": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"phone\"."
//       },
//       "date": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"date\"."
//       },
//       "time": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"time\"."
//       },
//       "guests": {
//         "type": "number",
//         "required": true,
//         "description": "Observed in intercepted request body field \"guests\"."
//       },
//       "specialRequests": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"specialRequests\"."
//       }
//     },
//     "inputSchema": {
//       "type": "object",
//       "properties": {
//         "name": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"name\"."
//         },
//         "email": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"email\"."
//         },
//         "phone": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"phone\"."
//         },
//         "date": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"date\"."
//         },
//         "time": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"time\"."
//         },
//         "guests": {
//           "type": "number",
//           "description": "Observed in intercepted request body field \"guests\"."
//         },
//         "specialRequests": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"specialRequests\"."
//         }
//       },
//       "required": [
//         "name",
//         "email",
//         "phone",
//         "date",
//         "time",
//         "guests",
//         "specialRequests"
//       ],
//       "additionalProperties": false
//     },
//     "outputSchema": {
//       "type": "object",
//       "properties": {
//         "reservationId": {
//           "type": "string"
//         },
//         "status": {
//           "type": "string"
//         },
//         "name": {
//           "type": "string"
//         },
//         "email": {
//           "type": "string"
//         },
//         "date": {
//           "type": "string"
//         },
//         "time": {
//           "type": "string"
//         },
//         "guests": {
//           "type": "number"
//         },
//         "tableNumber": {
//           "type": "number"
//         },
//         "confirmationCode": {
//           "type": "string"
//         },
//         "message": {
//           "type": "string"
//         }
//       }
//     },
//     "executable": true,
//     "method": "POST",
//     "endpoint": "/api/reservations",
//     "requiresHumanConfirmation": false
//   },
//   {
//     "id": "place_order",
//     "description": "Customer places a food order with menu items, quantity, delivery or dine-in option, and customer details",
//     "kind": "mutation",
//     "inputFields": {
//       "items[].itemId": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"items[].itemId\"."
//       },
//       "items[].name": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"items[].name\"."
//       },
//       "items[].quantity": {
//         "type": "number",
//         "required": true,
//         "description": "Observed in intercepted request body field \"items[].quantity\"."
//       },
//       "items[].price": {
//         "type": "number",
//         "required": true,
//         "description": "Observed in intercepted request body field \"items[].price\"."
//       },
//       "customerName": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"customerName\"."
//       },
//       "orderType": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"orderType\"."
//       },
//       "tableNumber": {
//         "type": "number",
//         "required": true,
//         "description": "Observed in intercepted request body field \"tableNumber\"."
//       },
//       "deliveryAddress": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"deliveryAddress\"."
//       }
//     },
//     "inputSchema": {
//       "type": "object",
//       "properties": {
//         "items[].itemId": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"items[].itemId\"."
//         },
//         "items[].name": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"items[].name\"."
//         },
//         "items[].quantity": {
//           "type": "number",
//           "description": "Observed in intercepted request body field \"items[].quantity\"."
//         },
//         "items[].price": {
//           "type": "number",
//           "description": "Observed in intercepted request body field \"items[].price\"."
//         },
//         "customerName": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"customerName\"."
//         },
//         "orderType": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"orderType\"."
//         },
//         "tableNumber": {
//           "type": "number",
//           "description": "Observed in intercepted request body field \"tableNumber\"."
//         },
//         "deliveryAddress": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"deliveryAddress\"."
//         }
//       },
//       "required": [
//         "items[].itemId",
//         "items[].name",
//         "items[].quantity",
//         "items[].price",
//         "customerName",
//         "orderType",
//         "tableNumber",
//         "deliveryAddress"
//       ],
//       "additionalProperties": false
//     },
//     "outputSchema": {
//       "type": "object",
//       "properties": {
//         "orderId": {
//           "type": "string"
//         },
//         "status": {
//           "type": "string"
//         },
//         "estimatedMinutes": {
//           "type": "number"
//         },
//         "total": {
//           "type": "number"
//         },
//         "items[].itemId": {
//           "type": "string"
//         },
//         "items[].name": {
//           "type": "string"
//         },
//         "items[].quantity": {
//           "type": "number"
//         },
//         "items[].price": {
//           "type": "number"
//         },
//         "customerName": {
//           "type": "string"
//         },
//         "orderType": {
//           "type": "string"
//         },
//         "timestamp": {
//           "type": "string"
//         },
//         "message": {
//           "type": "string"
//         }
//       }
//     },
//     "executable": true,
//     "method": "POST",
//     "endpoint": "/api/order",
//     "requiresHumanConfirmation": false
//   },
//   {
//     "id": "send_message",
//     "description": "Customer sends a contact message with name, email, subject, and message content",
//     "kind": "mutation",
//     "inputFields": {
//       "name": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"name\"."
//       },
//       "email": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"email\"."
//       },
//       "subject": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"subject\"."
//       },
//       "message": {
//         "type": "string",
//         "required": true,
//         "description": "Observed in intercepted request body field \"message\"."
//       }
//     },
//     "inputSchema": {
//       "type": "object",
//       "properties": {
//         "name": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"name\"."
//         },
//         "email": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"email\"."
//         },
//         "subject": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"subject\"."
//         },
//         "message": {
//           "type": "string",
//           "description": "Observed in intercepted request body field \"message\"."
//         }
//       },
//       "required": [
//         "name",
//         "email",
//         "subject",
//         "message"
//       ],
//       "additionalProperties": false
//     },
//     "outputSchema": {
//       "type": "object",
//       "properties": {}
//     },
//     "executable": true,
//     "method": "POST",
//     "endpoint": "/api/contact",
//     "requiresHumanConfirmation": false
//   },
//   {
//     "id": "get_reservations",
//     "description": "Query existing reservations data",
//     "kind": "query",
//     "inputFields": {},
//     "inputSchema": {
//       "type": "object",
//       "properties": {},
//       "required": [],
//       "additionalProperties": false
//     },
//     "outputSchema": {
//       "type": "object",
//       "properties": {
//         "availableTimes": {
//           "type": "array"
//         },
//         "maxPartySize": {
//           "type": "number"
//         },
//         "advanceBookingDays": {
//           "type": "number"
//         },
//         "message": {
//           "type": "string"
//         }
//       }
//     },
//     "executable": true,
//     "method": "GET",
//     "endpoint": "/api/reservations",
//     "requiresHumanConfirmation": false
//   }
// ];
// const TOOL_BY_ID = new Map(TOOLS.map((tool) => [tool.id, tool]));

// const server = new McpServer({
//   name: "napoli-pizzeria-mcp",
//   version: "0.1.0",
// });

// for (const tool of TOOLS) {
//   server.registerTool(
//     tool.id,
//     {
//       description: tool.description,
//       inputSchema: zodSchemaFromFields(tool.inputFields),
//     },
//     async (args) => invokeTool(tool, args as Record<string, unknown>)
//   );
// }

// function zodSchemaFromFields(fields: Record<string, ToolInputField>) {
//   const shape: Record<string, any> = {};
//   for (const [name, field] of Object.entries(fields)) {
//     let schema: any = zodTypeFor(field.type);
//     if (field.description) schema = schema.describe(field.description);
//     if (!field.required) schema = schema.optional();
//     shape[name] = schema;
//   }
//   return z.object(shape);
// }

// function zodTypeFor(type: string) {
//   if (/number|float|integer|int|decimal/i.test(type)) return z.number();
//   if (/boolean|bool/i.test(type)) return z.boolean();
//   if (/array/i.test(type)) return z.array(z.unknown());
//   return z.string();
// }

// async function invokeTool(tool: ToolRoute, args: Record<string, unknown>) {
//   const declaredTool = TOOL_BY_ID.get(tool.id);
//   if (!declaredTool) {
//     return {
//       isError: true,
//       content: [{ type: "text" as const, text: `Unknown tool: ${tool.id}` }],
//     };
//   }

//   if (!tool) {
//     return {
//       isError: true,
//       content: [{ type: "text" as const, text: "Unknown tool" }],
//     };
//   }

//   if (!tool.executable || !tool.endpoint || !tool.method) {
//     return {
//       isError: true,
//       content: [
//         {
//           type: "text" as const,
//           text: [
//             `TODO: ${tool.id} is present in the ASP spec but has no executable customer API binding yet.`,
//             "Add endpoint, method, credentials, and data-source wiring before production use.",
//           ].join("\n"),
//         },
//       ],
//     };
//   }

//   const baseUrl = process.env.CUSTOMER_API_BASE_URL;
//   if (!baseUrl) {
//     return {
//       isError: true,
//       content: [
//         {
//           type: "text" as const,
//           text: "TODO: set CUSTOMER_API_BASE_URL to the real customer API origin before invoking runtime tools.",
//         },
//       ],
//     };
//   }

//   // TODO: replace this generic proxy with customer-specific SDK/API integration when available.
//   // TODO: add OAuth/API-key handling if the reviewed ASP spec marks an action as authenticated.
//   const url = new URL(tool.endpoint, baseUrl);
//   const headers: Record<string, string> = {
//     "Content-Type": "application/json",
//   };
//   if (process.env.CUSTOMER_API_TOKEN) {
//     headers.Authorization = `Bearer ${process.env.CUSTOMER_API_TOKEN}`;
//   }

//   const init: RequestInit = {
//     method: tool.method,
//     headers,
//   };

//   if (tool.method === "GET") {
//     for (const [key, value] of Object.entries(args)) {
//       if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
//     }
//   } else {
//     init.body = JSON.stringify(args);
//   }

//   if (tool.requiresHumanConfirmation && process.env.ENABLE_MUTATIONS !== "true") {
//     return {
//       isError: true,
//       content: [
//         {
//           type: "text" as const,
//           text: "TODO: mutation tools require human confirmation. Set ENABLE_MUTATIONS=true only after adding confirmation UX/policy checks.",
//         },
//       ],
//     };
//   }

//   const response = await fetch(url, init);
//   const text = await response.text();
//   let payload: unknown = text;
//   try {
//     payload = text ? JSON.parse(text) : null;
//   } catch {
//     // Keep raw text when the customer API does not return JSON.
//   }

//   return {
//     isError: !response.ok,
//     content: [
//       {
//         type: "text" as const,
//         text: JSON.stringify(
//           {
//             action_id: tool.id,
//             status: response.status,
//             data: payload,
//           },
//           null,
//           2
//         ),
//       },
//     ],
//   };
// }

// async function main() {
//   const transport = new StdioServerTransport();
//   await server.connect(transport);
// }

// main().catch((error) => {
//   console.error("MCP server failed to start", error);
//   process.exit(1);
// });


import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import * as z from "zod/v4";
import * as http from "http";
import dotenv from 'dotenv'

dotenv.config()

type ToolInputField = {
  type: string;
  required: boolean;
  description: string;
};

type ToolRoute = {
  id: string;
  description: string;
  kind: "query" | "mutation" | "workflow_trigger";
  inputFields: Record<string, ToolInputField>;
  inputSchema: Record<string, unknown>;
  outputSchema: Record<string, unknown>;
  executable: boolean;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "ALL" | null;
  endpoint: string | null;
  requiresHumanConfirmation: boolean;
};

const TOOLS: ToolRoute[] = [
  {
    "id": "book_reservation",
    "description": "Customer confirms a table reservation with date, time, party size, and special requests",
    "kind": "mutation",
    "inputFields": {
      "name": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"name\"." },
      "email": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"email\"." },
      "phone": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"phone\"." },
      "date": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"date\"." },
      "time": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"time\"." },
      "guests": { "type": "number", "required": true, "description": "Observed in intercepted request body field \"guests\"." },
      "specialRequests": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"specialRequests\"." }
    },
    "inputSchema": {},
    "outputSchema": {},
    "executable": true,
    "method": "POST",
    "endpoint": "/api/reservations",
    "requiresHumanConfirmation": false
  },
  {
    "id": "place_order",
    "description": "Customer places a food order with menu items, quantity, delivery or dine-in option, and customer details",
    "kind": "mutation",
    "inputFields": {
      "items[].itemId": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"items[].itemId\"." },
      "items[].name": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"items[].name\"." },
      "items[].quantity": { "type": "number", "required": true, "description": "Observed in intercepted request body field \"items[].quantity\"." },
      "items[].price": { "type": "number", "required": true, "description": "Observed in intercepted request body field \"items[].price\"." },
      "customerName": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"customerName\"." },
      "orderType": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"orderType\"." },
      "tableNumber": { "type": "number", "required": true, "description": "Observed in intercepted request body field \"tableNumber\"." },
      "deliveryAddress": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"deliveryAddress\"." }
    },
    "inputSchema": {},
    "outputSchema": {},
    "executable": true,
    "method": "POST",
    "endpoint": "/api/order",
    "requiresHumanConfirmation": false
  },
  {
    "id": "send_message",
    "description": "Customer sends a contact message with name, email, subject, and message content",
    "kind": "mutation",
    "inputFields": {
      "name": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"name\"." },
      "email": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"email\"." },
      "subject": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"subject\"." },
      "message": { "type": "string", "required": true, "description": "Observed in intercepted request body field \"message\"." }
    },
    "inputSchema": {},
    "outputSchema": {},
    "executable": true,
    "method": "POST",
    "endpoint": "/api/contact",
    "requiresHumanConfirmation": false
  },
  {
    "id": "get_reservations",
    "description": "Query existing reservations data",
    "kind": "query",
    "inputFields": {},
    "inputSchema": {},
    "outputSchema": {},
    "executable": true,
    "method": "GET",
    "endpoint": "/api/reservations",
    "requiresHumanConfirmation": false
  }
];

const TOOL_BY_ID = new Map(TOOLS.map((tool) => [tool.id, tool]));

function zodSchemaFromFields(fields: Record<string, ToolInputField>) {
  const shape: Record<string, any> = {};
  for (const [name, field] of Object.entries(fields)) {
    let schema: any = zodTypeFor(field.type);
    if (field.description) schema = schema.describe(field.description);
    if (!field.required) schema = schema.optional();
    shape[name] = schema;
  }
  return z.object(shape);
}

function zodTypeFor(type: string) {
  if (/number|float|integer|int|decimal/i.test(type)) return z.number();
  if (/boolean|bool/i.test(type)) return z.boolean();
  if (/array/i.test(type)) return z.array(z.unknown());
  return z.string();
}

async function invokeTool(tool: ToolRoute, args: Record<string, unknown>) {
  const declaredTool = TOOL_BY_ID.get(tool.id);
  if (!declaredTool) {
    return { isError: true, content: [{ type: "text" as const, text: `Unknown tool: ${tool.id}` }] };
  }
  if (!tool.executable || !tool.endpoint || !tool.method) {
    return { isError: true, content: [{ type: "text" as const, text: `TODO: ${tool.id} has no executable API binding yet.` }] };
  }

  const baseUrl = process.env.CUSTOMER_API_BASE_URL;
  if (!baseUrl) {
    return { isError: true, content: [{ type: "text" as const, text: "TODO: set CUSTOMER_API_BASE_URL before invoking runtime tools." }] };
  }

  const url = new URL(tool.endpoint, baseUrl);
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.CUSTOMER_API_TOKEN) {
    headers.Authorization = `Bearer ${process.env.CUSTOMER_API_TOKEN}`;
  }

  const init: RequestInit = { method: tool.method, headers };

  if (tool.method === "GET") {
    for (const [key, value] of Object.entries(args)) {
      if (value !== undefined && value !== null) url.searchParams.set(key, String(value));
    }
  } else {
    init.body = JSON.stringify(args);
  }

  const response = await fetch(url, init);
  const text = await response.text();
  let payload: unknown = text;
  try { payload = text ? JSON.parse(text) : null; } catch { /* keep raw text */ }

  return {
    isError: !response.ok,
    content: [{ type: "text" as const, text: JSON.stringify({ action_id: tool.id, status: response.status, data: payload }, null, 2) }],
  };
}

// ── HTTP server ────────────────────────────────────────────────────────────────

const PORT = Number(process.env.PORT ?? 3000);

// Each request gets its own McpServer + transport instance (stateless / no SSE sessions needed).
const httpServer = http.createServer(async (req, res) => {
  // Health-check endpoint
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  // MCP endpoint — accept POST to /mcp
  if (req.method === "POST" && req.url === "/mcp") {
    // Build a fresh server + transport per request (stateless Streamable HTTP)
    const server = new McpServer({ name: "napoli-pizzeria-mcp", version: "0.1.0" });

    for (const tool of TOOLS) {
      server.registerTool(
        tool.id,
        { description: tool.description, inputSchema: zodSchemaFromFields(tool.inputFields) },
        async (args) => invokeTool(tool, args as Record<string, unknown>)
      );
    }

    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    await server.connect(transport);

    // Pass req/res directly — the transport reads the stream itself
    await transport.handleRequest(req, res);
    return;
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Not found. POST to /mcp" }));
});

httpServer.listen(PORT, () => {
  console.log(`napoli-pizzeria MCP server listening on http://0.0.0.0:${PORT}/mcp`);
});