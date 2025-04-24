import {IconVideo} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbCardActionButton from '@/core/ui/components/jb-card-action-button/jb-card-action-button';
import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import JbVideo from '@/core/ui/components/jb-video/jb-video';
import useJobseekerProfileVideo from '@users/_lib/hooks/use-jobseeker-profile-video';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const ViewProfileVideoActionCard = ({
	videoProfileId
}: {
	videoProfileId?: string;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {openVideoModal, isLoadingVideo, opened, closeVideoModal, videoUrl} =
		useJobseekerProfileVideo({
			videoProfileId,
			t
		});

	return (
		<>
			<JbCardActionButton
				color={LAYOUT_COLORS.HEADING}
				icon={IconVideo}
				onClick={openVideoModal}
				loading={isLoadingVideo}
				tooltipTitle={t('view_profile_video')}
				permissions={[USER_PERMISSIONS.SEARCH_CANDIDATES]}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			/>
			<JbModal
				modalSchema={{
					size: 'md',
					closeIcon: true,
					withoutFooter: true,
					title: t('profile_video')
				}}
				opened={opened}
				setOpened={closeVideoModal}
			>
				<JbVideo
					t={t}
					label="profile video"
					url={videoUrl}
					maxHeight="214px"
				/>
			</JbModal>
		</>
	);
};

export default ViewProfileVideoActionCard;
