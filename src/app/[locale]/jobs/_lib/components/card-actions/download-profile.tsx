import {IconUserDown} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useDownloadProfile from '@jobs/_lib/components/card-actions/hooks/use-download-profile';
import {USER_PERMISSIONS} from '@users/_lib/constants/user-permissions.constant';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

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
		<KbProtected
			requiredPermissions={[USER_PERMISSIONS.CANDIDATE_SEARCH_LIST]}
			allowedUserTypes={[USER_TYPE.ADMIN]}
		>
			<KbCardActionButton
				color={LAYOUT_COLORS.HEADING}
				icon={IconUserDown}
				onClick={() => submitDownloadProfile({candidateId})}
				tooltipTitle={t('download_profile')}
				loading={isLoadingDownloadProfile}
			/>
		</KbProtected>
	);
};

export default DownloadProfile;
