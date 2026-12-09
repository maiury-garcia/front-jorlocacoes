const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface ApiError {
  code?: string;
  message?: string;
}

interface ApiRequestOptions extends RequestInit {
  tenantSlug: string;
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions
): Promise<T> {
  const { tenantSlug, headers, ...requestOptions } = options;

  if (!API_URL) {
    throw new Error(
      "NEXT_PUBLIC_API_URL não está definida. Configure-a na raiz do projeto."
    );
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...requestOptions,
    headers: {
      "Content-Type": "application/json",
      "X-Tenant-Slug": tenantSlug,
      ...headers,
    },
  });

  if (!response.ok) {
    const error: ApiError = await response.json();
    throw new Error(
      error.message ??
        `API request failed with status ${response.status} ${response.statusText}`
    );
  }

  return response.json();
}