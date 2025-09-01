import {IFileUploadApiConfig} from '@bloovo/web-core/inputs';

// theres no delete api for hyrdd so i wont implement it
export const FILE_API_CONFIG: IFileUploadApiConfig = {
	uploadFileUrl: '/files',
	uploadedFileIdKey: 'file_key',
	getFileUrl: '/files?fileKey={id}'
};
