import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {useState} from 'react';
import {useLocale} from 'next-intl';
import {generateUserProfileTemplate} from '@users/_lib/utils/user-profile-template-utils/generate-user-profile-template';
// import {useFileUpload} from '@bloovo/web-core/inputs';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	getStreamableFileUrl,
	previewFile,
	kbFetch,
	showDangerToast
} from '@bloovo/web-core/utils';
import {useWebsiteSettings} from '@/app/[locale]/settings/_lib/hooks/use-website-settings';
import {getLogoUrl} from '@core-adapter/_lib/utils/general';

const useDownloadProfile = ({
	t
}: {
	t: ITranslateFunction;
}): {
	isLoadingDownloadProfile: boolean;
	submitDownloadProfile: ({
		candidateId
	}: {
		candidateId: string;
	}) => Promise<void>;
} => {
	const [isLoadingDownloadProfile, setIsLoadingDownloadProfile] =
		useState(false);

	const locale = useLocale()?.toUpperCase();
	// const {uploadFormFileToServer} = useFileUpload();
	const {settings} = useWebsiteSettings();

	const previewTemplateProfile = async ({
		file,
		fileName
	}: {
		file: Blob;
		fileName: string;
	}): Promise<void> => {
		//TODO: this causes lint error, this hook its not used right now, so i commented the code that causes the error for now ..
		// const {_id} = await uploadFormFileToServer({
		// 	file,
		// 	fileName
		// });
		const _id = fileName + file.text; // TODO: its dummy, remove this line when uncomment the above code
		if (_id) {
			const fileUrl = getStreamableFileUrl({id: _id});
			if (fileUrl) {
				await previewFile({fileUrl});
			}
		}
	};

	const submitDownloadProfile = async ({
		candidateId
	}: {
		candidateId: string;
	}): Promise<void> => {
		setIsLoadingDownloadProfile(true);
		try {
			const {data} = await kbFetch<{data: IApplicant}>(
				`${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${candidateId}`
			);
			const logoImageUrl =
				getLogoUrl({locale, logo: settings?.logo}) ?? '';
			const blobResponse = await generateUserProfileTemplate({
				data,
				locale,
				logoImageUrl,
				t
			});
			if (!blobResponse) return;
			await previewTemplateProfile({
				file: blobResponse,
				fileName: data?.fullName
			});
		} catch {
			showDangerToast({
				title: t('download_profile_error_title'),
				message: t('download_profile_error_message')
			});
		} finally {
			setIsLoadingDownloadProfile(false);
		}
	};

	return {
		isLoadingDownloadProfile,
		submitDownloadProfile
	};
};

export default useDownloadProfile;
