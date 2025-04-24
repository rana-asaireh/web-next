import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IApplicant} from '@jobs/_lib/models/applicant.interface';
import {useState} from 'react';
import {getStreamableFileUrl, previewFile} from '@core/utils/files';
import useFileUpload from '@/core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {useLocale} from 'next-intl';
import {showDangerToast} from '@/core/utils/notifications';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {generateUserProfileTemplate} from '@users/_lib/utils/user-profile-template-utils/generate-user-profile-template';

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
	const {uploadFormFileToServer} = useFileUpload();

	const previewTemplateProfile = async ({
		file,
		fileName
	}: {
		file: Blob;
		fileName: string;
	}): Promise<void> => {
		const {_id} = await uploadFormFileToServer({
			file,
			fileName
		});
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
			const {data} = await jbFetch<{data: IApplicant}>(
				`${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${candidateId}`
			);
			const blobResponse = await generateUserProfileTemplate({
				data,
				locale,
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
