import React from 'react';
import {Grid, GridCol, Text, Flex, Card} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import classes from './styles/employer-active-subscription.module.css';

const EmployerActiveSubscriptionCard = (): React.ReactNode => {
	const t = useTranslations('employer');

	return (
		<Grid mb="sm">
			<GridCol span={6} px="xs">
				<Card
					padding="sm"
					withBorder
					className={classes.activeSubscriptionCreditsBg}
				>
					<Flex justify="space-between">
						<Text
							lh="lg"
							fw="600"
							component="span"
							c={LAYOUT_COLORS.HEADING}
							size="sm"
						>
							{t('used_credits')}
						</Text>
						<Text
							size="sm"
							lh="lg"
							component="span"
							ta="right"
							c={LAYOUT_COLORS.DANGER_COLOR}
						>
							0
						</Text>
					</Flex>
				</Card>
			</GridCol>
			<GridCol span={6} px="xs">
				<Card
					padding="sm"
					withBorder
					className={classes.activeSubscriptionCreditsBg}
				>
					<Flex justify="space-between">
						<Text
							lh="lg"
							fw="600"
							component="span"
							c={LAYOUT_COLORS.HEADING}
							size="sm"
						>
							{t('available_credits')}
						</Text>
						<Text
							size="sm"
							lh="lg"
							component="span"
							ta="right"
							c={LAYOUT_COLORS.SUCCESS_COLOR}
						>
							0
						</Text>
					</Flex>
				</Card>
			</GridCol>
		</Grid>
	);
};

export default EmployerActiveSubscriptionCard;
