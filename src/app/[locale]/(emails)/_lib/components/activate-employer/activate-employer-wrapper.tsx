'use client';

import {Container, Title, Text, Loader} from '@mantine/core';
import {useTranslations} from 'next-intl';
import useActivateEmployer from './hooks/use-activate-employer';
import {KbButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const ActivateEmployerWrapper = ({
	employerId
}: {
	employerId: string;
}): React.ReactNode => {
	const t = useTranslations('errors');
	const {activateEmployerLoading, getActivateEmployerData} =
		useActivateEmployer({
			employerId
		});

	const {title, message, link, IconComponent, color} =
		getActivateEmployerData({t});

	if (activateEmployerLoading) {
		return <Loader color="var(--mantine-primary-color-filled)" size="lg" />;
	}

	return (
		<Container ta="center" p="xl">
			<Title c={color} mb="sm">
				<IconComponent strokeWidth={1} size={50} />
			</Title>
			<Title order={4}>{title}</Title>
			<Text
				c={LAYOUT_COLORS.SUB_HEADING}
				w="450px"
				ta="center"
				mt="md"
				mb="lg"
			>
				{message}
			</Text>
			<KbLink href={link}>
				<KbButton
					schema={{
						label: t('back_to_home'),
						fullWidth: false,
						size: 'lg'
					}}
				/>
			</KbLink>
		</Container>
	);
};

export default ActivateEmployerWrapper;
