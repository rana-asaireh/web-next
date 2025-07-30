import {IconFileText} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useCvPreview from '@users/_lib/hooks/use-cv-preview';
import {KbButton} from '@bloovo/web-core/ui';

const MiniProfileCvPreview = ({cv}: {cv?: string}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {loading, handlePreview} = useCvPreview({cv});

	return (
		<KbButton
			schema={{
				variant: 'default',
				leftSection: <IconFileText />,
				label: t('view_cv'),
				loading: loading
			}}
			onClick={handlePreview}
		/>
	);
};

export default MiniProfileCvPreview;
