const DEFAULT_TIMEOUT = 15000; // 15s

const getBaseUrl = () => {
	// Use Vite env var if provided, otherwise default to empty (relative paths)
	return import.meta.env.VITE_API_BASE_URL || "";
};

const buildUrl = (path) => {
	const base = getBaseUrl();
	if (!path) return base;
	// if path already absolute, return as-is
	if (/^https?:\/\//.test(path)) return path;
	return `${base}${path.startsWith("/") ? path : `/${path}`}`;
};

async function request(method, path, { params, body, headers, timeout } = {}) {
	const url = buildUrl(path);

	const controller = new AbortController();
	const t = setTimeout(() => controller.abort(), timeout || DEFAULT_TIMEOUT);

	const opts = {
		method: method.toUpperCase(),
		signal: controller.signal,
		headers: {
			"Content-Type": "application/json",
			...(headers || {}),
		},
	};

	if (body !== undefined && body !== null) {
		opts.body = JSON.stringify(body);
	}

	// attach query params
	let finalUrl = url;
	if (params && typeof params === "object") {
		const qs = new URLSearchParams();
		Object.entries(params).forEach(([k, v]) => {
			if (v !== undefined && v !== null) qs.append(k, String(v));
		});
		const sep = finalUrl.includes("?") ? "&" : "?";
		finalUrl = `${finalUrl}${qs.toString() ? sep + qs.toString() : ""}`;
	}

	try {
		const res = await fetch(finalUrl, opts);
		clearTimeout(t);
		const contentType = res.headers.get("content-type") || "";
		let data = null;
		if (contentType.includes("application/json")) {
			data = await res.json();
		} else {
			data = await res.text();
		}

		if (!res.ok) {
			const err = new Error(data?.message || `Request failed: ${res.status}`);
			err.status = res.status;
			err.data = data;
			throw err;
		}

		return data;
	} catch (err) {
		if (err.name === "AbortError") {
			const e = new Error("Request timed out");
			e.code = "ETIMEDOUT";
			throw e;
		}
		throw err;
	}
}

export const api = {
	get: (path, opts) => request("GET", path, opts),
	post: (path, opts) => request("POST", path, opts),
	put: (path, opts) => request("PUT", path, opts),
	del: (path, opts) => request("DELETE", path, opts),
};

export default api;
