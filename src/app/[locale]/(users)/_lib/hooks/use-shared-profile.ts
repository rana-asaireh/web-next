import {useState, useEffect} from 'react';
import {useParams} from 'next/navigation';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getStreamableFileUrl} from '@core-adapter/_lib/utils/general';
import {getValidVideoUrl} from '@bloovo/web-core/utils';
import {PUBLIC_API_LINKS} from '@users/_lib/constants/apis';
import {
	SOCIAL_MEDIA_PLATFORMS,
	SHARED_PROFILE_ICONS
} from '@users/_lib/constants/shared-profile.constants';
import useVirtualContactFile from '@users/_lib/hooks/use-virtual-contact-file';
import {
	ISharedProfile,
	IUseSharedProfileReturn,
	ISocialItemWithDisplay
} from '@users/_lib/models/shared-profile.interface';

const useSharedProfile = (): IUseSharedProfileReturn => {
	const {['jobseeker-id']: jobseekerId} = useParams();
	const [videoModalOpen, setVideoModalOpen] = useState(false);
	const [profileVideoUrl, setProfileVideoUrl] = useState<string>();
	const {handleDownloadVirtualContactFile: downloadVirtualContactFile} =
		useVirtualContactFile();
	const {data: profile, isLoading} = useKbFetch<ISharedProfile>({
		url: `${PUBLIC_API_LINKS.SHARED_PROFILE_SETTINGS}/${jobseekerId}`,
		shouldHitApi: !!jobseekerId
	});

	const {
		fullName,
		currentJobTitle,
		email,
		mobileNumber,
		profilePicture,
		profileVideo,
		cv,
		socialLinks
	} = profile || {};

	const fetchProfileVideoUrl = async () => {
		const videoId = profileVideo?.file?._id || profileVideo?._id;
		if (videoId) {
			const url = await getValidVideoUrl({videoId});
			setProfileVideoUrl(url);
		}
	};

	useEffect(() => {
		fetchProfileVideoUrl();
	}, [profileVideo]);

	const profilePictureUrl = profilePicture?._id
		? getStreamableFileUrl({id: profilePicture?._id})
		: SHARED_PROFILE_ICONS.MALE_AVATAR;
	const cvUrl = cv?.file?._id
		? getStreamableFileUrl({id: cv.file._id})
		: cv?._id
			? getStreamableFileUrl({id: cv._id})
			: undefined;

	const socialButtons: ISocialItemWithDisplay[] = [];
	for (const key of Object.keys(SOCIAL_MEDIA_PLATFORMS)) {
		const {icon, displayName} =
			SOCIAL_MEDIA_PLATFORMS[key as keyof typeof SOCIAL_MEDIA_PLATFORMS];
		const url = String(
			socialLinks?.[key as keyof typeof socialLinks] ?? ''
		);
		if (url) socialButtons.push({key, url, Icon: icon, displayName});
	}

	const handleDownloadVirtualContactFile = async () => {
		await downloadVirtualContactFile({
			fullName,
			currentJobTitle,
			email,
			mobileNumber,
			profilePictureUrl,
			socialButtons,
			socialLinks: socialButtons
		});
	};

	return {
		isLoading,
		fullName,
		currentJobTitle,
		email,
		mobileNumber,
		profilePictureUrl,
		profileVideoUrl,
		cvUrl,
		socialButtons,
		videoModalOpen,
		setVideoModalOpen,
		handleDownloadVirtualContactFile
	};
};

export default useSharedProfile;
