import React from 'react';
import {Card, Grid, GridCol, Flex, Title, Text} from '@mantine/core';
import JbButton from '@/core/ui/components/jb-button/jb-button';
import EmployerActiveSubscriptionCard from '@users/_lib/components/employer/employer-active-subscription/employer-active-subscription-card';
import classes from './styles/jb-credits-bar.module.css';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {useTranslations} from 'next-intl';
import {IconCoin} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import JbLink from '@core/ui/components/jb-link/jb-link';

const JbCreditsBar = ({
	description,
	title
}: {
	description: string;
	title: string;
}): React.ReactNode => {
	const t = useTranslations('core');

	const activeSubscriptionButtonSchema: IJbButton = {
		label: t('buy_more_credits'),
		fullWidth: false,
		variant: 'linkOutline',
		leftSection: <IconCoin size={20} />
	};

	return (
		<Card
			withBorder
			px="lg"
			radius="md"
			className={classes.activeSubscriptionBg}
		>
			<Grid>
				<GridCol span={{base: 12, lg: 'auto'}}>
					<Title c={LAYOUT_COLORS.HEADING} size="md">
						{title}
					</Title>
					<Text
						c={LAYOUT_COLORS.SUB_HEADING}
						px={0}
						size="sm"
						mt="xs"
					>
						{description}
						<JbLink href="#" underline="always">
							{t('view_all')}
						</JbLink>
					</Text>
				</GridCol>
				<GridCol span="auto" mt="sm">
					<EmployerActiveSubscriptionCard />
				</GridCol>
				<GridCol span="content" mt="sm">
					<Flex justify="flex-end">
						<JbButton schema={activeSubscriptionButtonSchema} />
					</Flex>
				</GridCol>
			</Grid>
		</Card>
	);
};

export default JbCreditsBar;
