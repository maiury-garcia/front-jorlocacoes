const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface ApiError {
  code: string;
  message: string;
}

interface ApiRequestOptions extends RequestInit {
  tenantSlug: string;
}

export async function apiRequest<T>(
  endpoint: string,
  options: ApiRequestOptions
): Promise<T> {
  const { tenantSlug, headers, ...requestOptions } = options;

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

    throw {
      code: error.code,
      message: error.message,
    };
  }

  return response.json();
}