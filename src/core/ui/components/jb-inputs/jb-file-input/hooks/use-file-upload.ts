import {FILE_UPLOAD_CATEGORY} from '@/core/constants/inputs.constant';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {API_LINKS} from '@core/ui/components/jb-inputs/jb-file-input/constants/api';
import {useMemo, useState} from 'react';
import {getStreamableFileUrl} from '@core/utils/files';
import {clearInputError, setErrorAndScrollToField} from '@core/error/error';
import {useSet} from '@mantine/hooks';
import {
	IFileUploadResponse,
	IUseFileUpload
} from '@core/ui/components/jb-inputs/jb-file-input/models/use-file-upload.interface';

// TODO: move to utils file instead of this
const useFileUpload = (): IUseFileUpload => {
	const [loading, setLoading] = useState(false);
	const [loadingDelete, setLoadingDelete] = useState(false);
	const [fileUrls, setFileUrls] = useState<
		{url: string; type: string}[] | undefined
	>([]);
	const fileUploadInfo = useSet<string>([]);

	const uploadFormFileToServer = async ({
		file,
		fileName
	}: {
		file: Blob;
		fileName: string;
	}) => {
		const form = appendFilesToForm({
			files: new File([file], `${fileName}.pdf`, {
				type: file.type
			}),
			category: FILE_UPLOAD_CATEGORY.DOCUMENT
		});

		return await uploadFileToServer({
			form,
			multiple: false
		});
	};

	const appendFilesToForm = ({
		files,
		category
	}: {
		files: File | File[];
		category: string;
	}) => {
		const form = new FormData();
		if (Array.isArray(files)) {
			if (files.length === 1) {
				form.append('file', files[0]);
			} else {
				files.forEach((file) => {
					form.append('file[]', file);
				});
			}
		} else {
			form.append('file', files);
		}
		form.append('category', category);

		return form;
	};

	const uploadFileToServer = async ({
		form,
		multiple
	}: {
		form: FormData;
		multiple: boolean;
	}): Promise<IFileUploadResponse> => {
		try {
			const {_id} = await jbFetch<IFileUploadResponse>(
				`${multiple ? API_LINKS.MULTIPLE_FILE_UPLOAD : API_LINKS.FILE_UPLOAD}`,
				{
					method: 'POST',
					payload: form,
					isFormData: true
				}
			);

			return {_id};
		} catch (error) {
			throw new Error((error as Error)?.message);
		}
	};
	const deleteFileFromServer = async ({
		ids
	}: {
		ids: string[];
	}): Promise<void> => {
		setLoadingDelete(true);
		await jbFetch(`${API_LINKS.DELETE_FILE_UPLOAD}`, {
			method: 'DELETE',
			payload: {ids}
		});
		setLoadingDelete(false);
	};

	const uploadFile = async ({
		files,
		category,
		multiple,
		inputName
	}: {
		files: File | File[];
		category: string;
		multiple: boolean;
		inputName: string;
	}) => {
		setLoading(true);
		clearInputError({inputErrorId: inputName});
		const form = appendFilesToForm({files, category});
		try {
			return await uploadFileToServer({form, multiple});
		} catch (error) {
			setErrorAndScrollToField(
				inputName,
				(error as Error)?.message,
				false
			);
		} finally {
			setLoading(false);
		}
	};

	const prepareFilesToPreview = async ({
		files
	}: {
		files?: string | string[];
	}): Promise<void> => {
		if (Array.isArray(files)) {
			let urls = await Promise.all(
				files.map(async (file) => {
					const url = file;
					const response = await jbFetch<Blob>('', {}, url);
					if (response?.type?.includes('image')) {
						return {
							url: URL.createObjectURL(response),
							type: 'image'
						};
					}

					return {
						url: url,
						type: 'document'
					};
				})
			);
			urls = urls.filter((fileObject) => fileObject.url !== '');
			if (urls) {
				setFileUrls(urls);
			}
		} else {
			const uploadedFileUrl = getStreamableFileUrl({id: files});
			if (uploadedFileUrl) {
				await prepareFilesToPreview({files: [uploadedFileUrl]});
			}
		}
	};

	const onFileUploadStart = ({key}: {key: string}): void => {
		fileUploadInfo.add(key);
	};
	const onFileUploadEnd = ({key}: {key: string}): void => {
		fileUploadInfo.delete(key);
	};
	const isUploading = useMemo(() => {
		return !!fileUploadInfo.size;
	}, [fileUploadInfo.size]);

	return {
		fileUrls,
		loading,
		isUploading,
		loadingDelete,
		uploadFile,
		prepareFilesToPreview,
		onFileUploadStart,
		onFileUploadEnd,
		deleteFileFromServer,
		appendFilesToForm,
		uploadFileToServer,
		uploadFormFileToServer
	};
};

export default useFileUpload;
