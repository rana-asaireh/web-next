import {useState} from 'react';
import {Errors} from '@bloovo/web-core/models';
import {downloadBlob, convertImageToBase64} from '@bloovo/web-core/utils';
import {
	IVirtualContactFileData,
	IUseVirtualContactFileReturn
} from '@users/_lib/models/shared-profile.interface';
import {useError} from '@bloovo/web-core/hooks';

/**
 * useVirtualContactFile
 *
 * Custom React hook for generating and downloading a virtual contact file (VCF) for a user profile.
 * Handles conversion of profile data (including social links and profile picture) into a VCF file,
 * and provides error/loading state management.
 *
 * @returns {IUseVirtualContactFileReturn} - Functions and state for generating and downloading a VCF file.
 */
const useVirtualContactFile = (): IUseVirtualContactFileReturn => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();

	/**
	 * Converts a profile picture URL to a base64 string for embedding in the VCF file.
	 * @param {string} profilePictureUrl - The URL of the profile picture.
	 * @returns {Promise<string | null>} - The base64 string (without prefix) or null if conversion fails.
	 */
	const processProfilePicture = async (
		profilePictureUrl: string
	): Promise<string | null> => {
		try {
			const dataUrl = await convertImageToBase64({
				src: profilePictureUrl
			});

			return dataUrl?.split(',')[1] || null;
		} catch {
			return null;
		}
	};

	/**
	 * Generates the content of a VCF (vCard) file from profile data.
	 * @param {IVirtualContactFileData} data - The profile data to include in the VCF.
	 * @returns {Promise<string>} - The VCF file content as a string.
	 */
	const generateVirtualContactFileContent = async ({
		fullName,
		currentJobTitle,
		email,
		mobileNumber,
		profilePictureUrl,
		socialLinks
	}: IVirtualContactFileData): Promise<string> => {
		const virtualContactFields = [
			'BEGIN:VCARD',
			'VERSION:3.0',
			`FN:${fullName || ''}`
		];

		if (currentJobTitle)
			virtualContactFields.push(`TITLE:${currentJobTitle}`);
		if (email) virtualContactFields.push(`EMAIL;TYPE=INTERNET:${email}`);
		if (mobileNumber)
			virtualContactFields.push(`TEL;TYPE=CELL:${mobileNumber}`);

		if (profilePictureUrl) {
			const base64 = await processProfilePicture(profilePictureUrl);
			if (base64)
				virtualContactFields.push(
					`PHOTO;ENCODING=b;TYPE=JPEG:${base64}`
				);
		}

		if (socialLinks?.length) {
			const socialLines = socialLinks
				.map(({key, url, displayName}) =>
					url
						? `URL;TYPE=${(displayName || key).toUpperCase()}:${url}`
						: null
				)
				.filter((line) => line !== null);
			virtualContactFields.push(...socialLines);
		}

		virtualContactFields.push('END:VCARD');

		return virtualContactFields.join('\n');
	};

	/**
	 * Triggers the download of a VCF file for the given profile data.
	 * Handles loading and error state.
	 * @param {IVirtualContactFileData} data - The profile data to include in the VCF.
	 */
	const handleDownloadVirtualContactFile = async ({
		fullName,
		...data
	}: IVirtualContactFileData): Promise<void> => {
		setLoading(true);
		resetErrors();
		try {
			const vcfContent = await generateVirtualContactFileContent({
				fullName,
				...data
			});
			const blob = new Blob([vcfContent], {type: 'text/vcard'});
			downloadBlob({blob, name: `${fullName || 'contact'}.vcf`});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setLoading(false);
		}
	};

	return {
		handleDownloadVirtualContactFile,
		generateVirtualContactFileContent,
		loading,
		error
	};
};

export default useVirtualContactFile;
