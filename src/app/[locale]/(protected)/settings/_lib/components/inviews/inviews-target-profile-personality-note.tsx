import {Text, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ReactNode} from 'react';

const InviewsTargetProfilePersonalityNote = (): ReactNode => {
	const t = useTranslations('inviews');

	return (
		<>
			<Title order={6}>{t('create_inviews_targeted_profile')}</Title>
			<Title order={6} fw={500}>
				{t('personality')}
			</Title>
			<Text fz="sm">{t('you_are_looking_for')}</Text>
		</>
	);
};

export default InviewsTargetProfilePersonalityNote;
