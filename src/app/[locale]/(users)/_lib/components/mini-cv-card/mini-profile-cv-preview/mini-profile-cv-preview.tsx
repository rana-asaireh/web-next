import JbButton from '@/core/ui/components/jb-button/jb-button';
import {IconFileText} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useCvPreview from '@users/_lib/hooks/use-cv-preview';

const MiniProfileCvPreview = ({cv}: {cv?: string}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {loading, handlePreview} = useCvPreview({cv});

	return (
		<JbButton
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
