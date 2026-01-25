import {useState} from 'react';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {showDangerToast} from '@bloovo/web-core/utils';

const useDownloadProfile = ({
	t
}: {
	t: ITranslateFunction;
}): {
	isLoadingDownloadProfile: boolean;
	submitDownloadProfile: ({candidateId}: {candidateId: string}) => Promise<void>;
} => {
	const [isLoadingDownloadProfile, setIsLoadingDownloadProfile] = useState(false);

	// const previewTemplateProfile = async ({
	// 	file,
	// 	fileName
	// }: {
	// 	file: Blob;
	// 	fileName: string;
	// }): Promise<void> => {
	// 	const {_id} = await uploadFormFileToServer({
	// 		file,
	// 		fileName
	// 	});
	// 	if (_id) {
	// 		const fileUrl = getStreamableFileUrl({id: _id});
	// 		if (fileUrl) {
	// 			await previewFile({fileUrl});
	// 		}
	// 	}
	// };

	const submitDownloadProfile = async ({candidateId: _candidateId}: {candidateId: string}): Promise<void> => {
		setIsLoadingDownloadProfile(true);
		try {
			//todo: will do when refactor download profile page
			// const {data} = await kbFetch<{data: IApplicant}>(
			// 	`${JOBS_API_LINKS.GET_APPLICANT_BY_ID}?id=${candidateId}`
			// );
			// const blobResponse = await generateUserProfileTemplate();
			// if (!blobResponse) return;
			// await previewTemplateProfile({
			// 	file: blobResponse,
			// 	fileName: data?.fullName
			// });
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
