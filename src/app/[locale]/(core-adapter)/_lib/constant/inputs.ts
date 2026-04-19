import {IFileUploadApiConfig} from '@bloovo/web-core/inputs';

/**
 * Configuration for file uploads.
 *
 * This constant defines the API endpoints and keys required for handling file uploads
 * within the application. It is utilized by the `InputSchema` when the `inputType` is
 * set to `INPUT_TYPE.FILE_UPLOAD`.
 *
 * @property {string} uploadFileUrl - The URL for uploading files.
 * @property {string} uploadedFileIdKey - The key used to identify the uploaded file ID in the response.
 * @property {string} getFileUrl - The URL for retrieving a file, with `{id}` as a placeholder for the file key.
 */

export const BASE_FILE_API_CONFIG: Omit<IFileUploadApiConfig, 'uploadFileUrl'> = {
	uploadedFileIdKey: 'file_key',
	getFileUrl: '/files?fileKey={id}'
};
export const FILE_API_CONFIG: IFileUploadApiConfig = {
	...BASE_FILE_API_CONFIG,
	uploadFileUrl: '/files'
};
export const FILE_API_CONFIG_PUBLIC_BUCKET: IFileUploadApiConfig = {
	...BASE_FILE_API_CONFIG,
	uploadFileUrl: '/files?public=true'
};

// whether to use a local api server for file operations,
// default: false Replace external base URL with internal interceptor link
// From: http://dev-staging.hyrddsa.com/api/files?fileKey=...
// To:/be-api/files?fileKey=...
export const FILE_API_CONFIG_WITH_LOCAL_API_SERVER: IFileUploadApiConfig = {
	...BASE_FILE_API_CONFIG,
	uploadFileUrl: '/files',
	withLocalApiServer: true
};
