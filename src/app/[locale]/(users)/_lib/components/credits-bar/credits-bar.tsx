import React from 'react';
import {Card, Grid, GridCol, Flex, Title, Text} from '@mantine/core';
import EmployerActiveSubscriptionCard from '@users/_lib/components/employer/employer-active-subscription/employer-active-subscription-card';
import classes from './styles/kb-credits-bar.module.css';
import {useTranslations} from 'next-intl';
import {IconCoin} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IKbButton, KbButton} from '@bloovo/web-core/ui';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const CreditsBar = ({
	description,
	title
}: {
	description: string;
	title: string;
}): React.ReactNode => {
	const t = useTranslations('core');

	const activeSubscriptionButtonSchema: IKbButton = {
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
						<KbLink href="#" underline="always">
							{t('view_all')}
						</KbLink>
					</Text>
				</GridCol>
				<GridCol span="auto" mt="sm">
					<EmployerActiveSubscriptionCard />
				</GridCol>
				<GridCol span="content" mt="sm">
					<Flex justify="flex-end">
						<KbButton schema={activeSubscriptionButtonSchema} />
					</Flex>
				</GridCol>
			</Grid>
		</Card>
	);
};

export default CreditsBar;
