import { apiRequest } from "@/lib/api";
import type { Tenant } from "@/web/types/tenant";

export async function getTenant(
  tenantSlug: string
): Promise<Tenant> {
  return apiRequest<Tenant>("/public/tenant", {
    method: "GET",
    tenantSlug,
  });
}