import {useState} from 'react';
import {useTranslations} from 'next-intl';
import type {IKbModalSchema} from '@bloovo/web-core/ui';
import type {IVideoModalReturn} from '@users/_lib/models/shared-profile.interface';

const useVideoModal = (): IVideoModalReturn => {
	const t = useTranslations('shared_profile');
	const [videoModalOpen, setVideoModalOpen] = useState(false);

	const videoModalSchema: IKbModalSchema = {
		size: 'lg',
		closeIcon: true,
		withoutFooter: true,
		title: t('profile_video')
	};

	const openVideoModal = () => setVideoModalOpen(true);
	const closeVideoModal = () => setVideoModalOpen(false);

	return {
		videoModalOpen,
		videoModalSchema,
		openVideoModal,
		closeVideoModal
	};
};

export default useVideoModal;
