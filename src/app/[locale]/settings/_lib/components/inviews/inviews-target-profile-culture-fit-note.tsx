import {KbImage} from '@bloovo/web-core/ui';
import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {memo, ReactNode} from 'react';

const InviewsTargetProfileCultureFitNote = (): ReactNode => {
	const t = useTranslations('inviews');

	return (
		<Stack justify="align" mt="xl" mb="sm">
			<Title order={6} ta="center" w="100%">
				{t('based_on_your_target')}
			</Title>
			<KbImage
				schema={{
					src: '/svg/arrow-d.svg',
					alt: t('based_on_your_target'),
					width: 75,
					height: 89
				}}
			/>
		</Stack>
	);
};

export default memo(InviewsTargetProfileCultureFitNote);
