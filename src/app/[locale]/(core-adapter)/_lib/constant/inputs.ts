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
 * @property {string} [deleteFileUrl] - The URL for deleting a file. This is currently not implemented as there is no corresponding API endpoint.
 */
export const FILE_API_CONFIG: IFileUploadApiConfig = {
	uploadFileUrl: '/files',
	uploadedFileIdKey: 'file_key',
	getFileUrl: '/files?fileKey={id}'
};
