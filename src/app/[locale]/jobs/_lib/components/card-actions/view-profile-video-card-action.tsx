import {IconVideo} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useJobseekerProfileVideo from '@users/_lib/hooks/use-jobseeker-profile-video';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbCardActionButton, KbModal, KbVideo} from '@bloovo/web-core/ui';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';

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
			<KbProtectedButton
				requiredPermissions={[USER_PERMISSIONS.SEARCH_CANDIDATES]}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<KbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconVideo}
					onClick={openVideoModal}
					loading={isLoadingVideo}
					tooltipTitle={t('view_profile_video')}
				/>
			</KbProtectedButton>
			<KbModal
				modalSchema={{
					size: 'md',
					closeIcon: true,
					withoutFooter: true,
					title: t('profile_video')
				}}
				opened={opened}
				setOpened={closeVideoModal}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<KbVideo
					t={t}
					label="profile video"
					url={videoUrl}
					maxHeight="214px"
				/>
			</KbModal>
		</>
	);
};

export default ViewProfileVideoActionCard;
