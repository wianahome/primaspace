import { NextRequest, NextResponse } from "next/server";
import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import { supabase } from "@/app/utils/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isAuthorized(req: NextRequest): boolean {
  const expectedKey = process.env.MCP_API_KEY;
  if (!expectedKey) return false;

  const authHeader = req.headers.get("authorization");
  const bearerToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : null;
  const customHeader = req.headers.get("x-mcp-api-key")?.trim();

  return bearerToken === expectedKey || customHeader === expectedKey;
}

const handler = createMcpHandler((server) => {
  server.registerTool(
    "get_recent_kolam_projects",
    {
      title: "Proyek Kolam Terbaru",
      description:
        "Mengambil daftar proyek kolam renang terbaru dari Supabase (read-only).",
      inputSchema: {
        limit: z.number().int().min(1).max(20).default(5),
      },
    },
    async ({ limit }) => {
      const { data, error } = await supabase
        .from("kolam_projects")
        .select(
          "id, client_name, pool_length, pool_width, pool_depth, pool_type, created_at"
        )
        .order("created_at", { ascending: false })
        .limit(limit);

      if (error) {
        return {
          content: [{ type: "text", text: `Error Supabase: ${error.message}` }],
          isError: true,
        };
      }

      return {
        content: [{ type: "text", text: JSON.stringify(data ?? [], null, 2) }],
      };
    }
  );

  server.registerTool(
    "get_invoices_by_status",
    {
      title: "Daftar Invoice",
      description:
        "Mengambil daftar invoice dari Supabase, opsional difilter berdasarkan status (read-only).",
      inputSchema: {
        status: z.string().trim().optional(),
        limit: z.number().int().min(1).max(30).default(10),
      },
    },
    async ({ status, limit }) => {
      let query = supabase
        .from("invoices")
        .select(
          "id, invoice_number, client_name, client_company, invoice_date, due_date, total_amount, status, created_at"
        )
        .order("created_at", { ascending: false })
        .limit(limit);

      if (status) {
        query = query.ilike("status", status);
      }

      const { data, error } = await query;

      if (error) {
        return {
          content: [{ type: "text", text: `Error Supabase: ${error.message}` }],
          isError: true,
        };
      }

      return {
        content: [{ type: "text", text: JSON.stringify(data ?? [], null, 2) }],
      };
    }
  );
});

async function protectedHandler(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { error: "Unauthorized: token MCP tidak valid atau belum diatur." },
      { status: 401 }
    );
  }
  return handler(req);
}

export {
  protectedHandler as GET,
  protectedHandler as POST,
  protectedHandler as DELETE,
};