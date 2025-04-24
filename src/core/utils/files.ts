import {MIME_TYPES_MAP} from '@core/constants/general';
import {jbFetch} from './http/jb-fetch';
import {API_LINKS} from '@core/ui/components/jb-inputs/jb-file-input/constants/api';

const apiBaseUrl = process.env.NEXT_PUBLIC_API_SERVER;

export const downloadFile = async ({
	fileUrl,
	fileName = 'offer'
}: {
	fileUrl: string;
	fileName?: string;
}): Promise<void> => {
	const blob = await jbFetch<Blob>('', {}, fileUrl);
	const blobUrl = URL.createObjectURL(blob);
	const fileExtension = getFileExtensionFromMimeType(blob.type);
	const anchor = document.createElement('a');
	anchor.href = blobUrl;
	anchor.download =
		fileExtension && !fileName.includes(fileExtension)
			? `${fileName}.${fileExtension}`
			: fileName;
	document.body.appendChild(anchor);
	anchor.click();
	document.body.removeChild(anchor);
	URL.revokeObjectURL(blobUrl);
};
export const previewFile = async ({
	fileUrl
}: {
	fileUrl: string;
	fileName?: string;
}): Promise<void> => {
	const blob = await jbFetch<Blob>('', {}, fileUrl);
	const blobUrl = URL.createObjectURL(blob);
	window.open(blobUrl, '_blank');
};

export const getStreamableFileUrl = ({
	id,
	isThumbnail
}: {
	id?: string;
	isThumbnail?: boolean;
}): string => {
	const queryParams = isThumbnail ? `?thumbnail=${isThumbnail}` : '';

	return `${apiBaseUrl}/settings/file/${id}/stream${queryParams}`;
};

/**
 * Retrieves a direct video URL from the API, ensuring work in Safari and Chrome.
 * The returned URL can be used as the video source in media players.
 *
 * @param {string} videoId - The unique identifier for the video.
 * @returns {Promise<string>} - A promise that resolves to the direct video URL.
 */
export const getValidVideoUrl = async ({
	videoId
}: {
	videoId: string;
}): Promise<string> => {
	try {
		const videoUrl = await jbFetch<string>(
			`${API_LINKS.FILE_UPLOAD}/${videoId}`
		);

		return videoUrl?.trim();
	} catch (error) {
		throw error;
	}
};

export const downloadBlob = ({
	blob,
	name
}: {
	blob: Blob;
	name?: string;
}): void => {
	const url = window.URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = url;
	a.download = name || 'file';
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
};

export const getFileExtensionFromMimeType = (
	mimeType: string
): string | undefined => {
	return MIME_TYPES_MAP[mimeType];
};

export const convertImageToBase64 = ({src}: {src: string}): Promise<string> => {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.src = src;
		img.crossOrigin = 'Anonymous';
		img.onload = () => {
			const canvas = document.createElement('canvas');
			canvas.width = img.width;
			canvas.height = img.height;
			const ctx = canvas.getContext('2d');
			if (ctx) {
				ctx.drawImage(img, 0, 0);
				resolve(canvas.toDataURL('image/png'));
			} else {
				reject(new Error('Failed to create canvas context'));
			}
		};
		img.onerror = reject;
	});
};
export const convertFontToBase64 = (fontPath: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		fetch(fontPath)
			.then((response) => response.arrayBuffer())
			.then((buffer) => {
				const uint8Array = new Uint8Array(buffer);
				let base64String = '';
				for (let i = 0; i < uint8Array.length; i++) {
					base64String += String.fromCharCode(uint8Array[i]);
				}
				const encodedBase64 = btoa(base64String);
				resolve(encodedBase64);
			})
			.catch((error) => reject(error));
	});
};
