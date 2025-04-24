export interface IFileUploadResponse {
	_id: string;
}
export interface IUseFileUpload {
	uploadFile: ({
		files,
		category,
		multiple,
		inputName
	}: {
		files: File | File[];
		category: string;
		multiple: boolean;
		inputName: string;
	}) => Promise<IFileUploadResponse | undefined>;
	fileUrls: {url: string; type: string}[] | undefined;
	loading: boolean;
	isUploading: boolean;
	loadingDelete: boolean;
	prepareFilesToPreview: ({files}: {files?: string | string[]}) => void;
	onFileUploadStart: ({key}: {key: string}) => void;
	onFileUploadEnd: ({key}: {key: string}) => void;
	deleteFileFromServer: ({ids}: {ids: string[]}) => Promise<void>;
	appendFilesToForm: ({
		files,
		category
	}: {
		files: File | File[];
		category: string;
	}) => FormData;
	uploadFileToServer: ({
		form,
		multiple
	}: {
		form: FormData;
		multiple: boolean;
	}) => Promise<IFileUploadResponse>;
	uploadFormFileToServer: ({
		file,
		fileName
	}: {
		file: Blob;
		fileName: string;
	}) => Promise<IFileUploadResponse>;
}
