import React from 'react';
import {useTranslations} from 'next-intl';
import {Flex} from '@mantine/core';
import {KbModal, KbVideo} from '@bloovo/web-core/ui';
import useSharedProfile from '@users/_lib/hooks/use-shared-profile';
import useVideoModal from '@users/_lib/hooks/use-video-modal';
import {ProfileCard} from '@users/_lib/components/shared-profile/profile-card';
import {SHARED_PROFILE_ICONS} from '@users/_lib/constants/shared-profile.constants';
import {getSharedProfileCards} from '@users/_lib/utils/user-profile-template-utils/user-profile-helpers';

export const ProfileCards: React.FC = () => {
	const t = useTranslations('shared_profile');
	const {cvUrl, profileVideoUrl} = useSharedProfile();
	const {videoModalOpen, videoModalSchema, openVideoModal, closeVideoModal} =
		useVideoModal();

	const sharedProfileCards = getSharedProfileCards(
		cvUrl,
		profileVideoUrl,
		t,
		SHARED_PROFILE_ICONS,
		openVideoModal
	);

	return (
		<>
			<Flex justify="center" gap="md">
				{sharedProfileCards.map((profileCard) => (
					<ProfileCard
						key={profileCard.key}
						sharedProfileCardInfo={profileCard}
					/>
				))}
			</Flex>

			{profileVideoUrl && (
				<KbModal
					modalSchema={videoModalSchema}
					opened={videoModalOpen}
					setOpened={closeVideoModal}
					allowedUserTypes={[]}
				>
					<KbVideo
						url={profileVideoUrl}
						label={t('profile_video')}
						t={t}
					/>
				</KbModal>
			)}
		</>
	);
};
