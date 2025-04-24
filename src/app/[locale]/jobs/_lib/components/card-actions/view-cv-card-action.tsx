import {IconFileText} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useCvPreview from '@users/_lib/hooks/use-cv-preview';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import JbCardActionButton from '@/core/ui/components/jb-card-action-button/jb-card-action-button';

const ViewCvCardAction = ({cv}: {cv?: string}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {loading, handlePreview} = useCvPreview({cv});

	return (
		<JbCardActionButton
			color={LAYOUT_COLORS.HEADING}
			icon={IconFileText}
			onClick={handlePreview}
			tooltipTitle={t('view_cv')}
			loading={loading}
		/>
	);
};

export default ViewCvCardAction;
