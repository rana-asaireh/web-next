import {ITranslateFunction} from '@/core/models/translation.interface';
import {getValidVideoUrl} from '@/core/utils/files';
import {showWarningToast} from '@/core/utils/notifications';
import {useDisclosure} from '@mantine/hooks';
import {useState} from 'react';

const useJobseekerProfileVideo = ({
	videoProfileId,
	t
}: {
	videoProfileId?: string;
	t: ITranslateFunction;
}): {
	opened: boolean;
	videoUrl: string;
	isLoadingVideo: boolean;
	closeVideoModal: () => void;
	openVideoModal: () => void;
} => {
	const [opened, {open: openVideo, close: closeVideoModal}] =
		useDisclosure(false);
	const [videoUrl, setVideoUrl] = useState('');
	const [isLoadingVideo, setLoadingVideo] = useState(false);
	const openVideoModal = async () => {
		if (videoProfileId) {
			setLoadingVideo(true);
			const url = await getValidVideoUrl({
				videoId: videoProfileId
			});
			setVideoUrl(url);
			setLoadingVideo(false);
			openVideo();
		} else {
			showWarningToast({
				title: t('no_profile_video'),
				message: t('no_profile_video_description'),
				t
			});
		}
	};

	return {
		opened,
		videoUrl,
		isLoadingVideo,
		closeVideoModal,
		openVideoModal
	};
};

export default useJobseekerProfileVideo;
