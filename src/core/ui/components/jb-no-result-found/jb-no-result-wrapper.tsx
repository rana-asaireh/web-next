import {Card} from '@mantine/core';
import {useTranslations} from 'next-intl';
import JbNoResult from './jb-no-result';

const JbNoResultWrapper = ({label}: {label?: string}): React.ReactNode => {
	const t = useTranslations('core');

	return (
		<Card h="100%" bg="var(--mantine-color-white)" p="lg" shadow="sm">
			<JbNoResult label={label || t('no_result_found')} />
		</Card>
	);
};

export default JbNoResultWrapper;
