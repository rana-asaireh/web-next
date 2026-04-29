import {KbImage} from '@bloovo/web-core/ui';
import {Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {memo, ReactNode} from 'react';
import arrow from '@public/svg/arrow-d.svg';

const InviewsTargetProfileCultureFitNote = (): ReactNode => {
	const t = useTranslations('inviews');

	return (
		<Stack justify="align" mt="xl" mb="sm">
			<Title order={6} ta="center" w="100%">
				{t('based_on_your_target')}
			</Title>
			<KbImage
				schema={{
					src: arrow,
					alt: t('based_on_your_target'),
					width: 75,
					height: 89
				}}
			/>
		</Stack>
	);
};

export default memo(InviewsTargetProfileCultureFitNote);
