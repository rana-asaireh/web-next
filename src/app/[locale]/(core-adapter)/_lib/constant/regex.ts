/**
 * Regular expression patterns for validation
 */
export const REGEX_PATTERNS = {
	/**
	 * URL validation pattern
	 * Allows empty string or valid URL format (with or without protocol, www, and path)
	 */
	URL: /^$|^(https?:\/\/)?(www\.)?[a-zA-Z0-9]+([a-zA-Z0-9-]*[a-zA-Z0-9]+)*\.[a-zA-Z]{2,}(\/.*)?$/
} as const;
