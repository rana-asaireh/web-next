import {IconUserDown} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbCardActionButton from '@/core/ui/components/jb-card-action-button/jb-card-action-button';
import useDownloadProfile from '@jobs/_lib/components/card-actions/hooks/use-download-profile';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {USER_TYPE} from '@/core/constants/general';

const DownloadProfile = ({
	candidateId = ''
}: {
	candidateId?: string;
}): React.ReactNode => {
	const t = useTranslations('job_seeker');
	const {isLoadingDownloadProfile, submitDownloadProfile} =
		useDownloadProfile({
			t
		});

	return (
		<JbCardActionButton
			color={LAYOUT_COLORS.HEADING}
			icon={IconUserDown}
			onClick={() => submitDownloadProfile({candidateId})}
			tooltipTitle={t('download_profile')}
			loading={isLoadingDownloadProfile}
			permissions={[USER_PERMISSIONS.SEARCH_CANDIDATES]}
			allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
		/>
	);
};

export default DownloadProfile;
