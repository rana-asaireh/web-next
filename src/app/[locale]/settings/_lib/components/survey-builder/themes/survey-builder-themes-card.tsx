import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Center, Flex, Radio, Text, useMantineTheme} from '@mantine/core';
import React from 'react';
import {IconArticle} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';

const SurveyBuilderThemesCard = ({
	_id,
	active,
	name
}: {
	_id: string;
	active: boolean;
	name: string;
}): React.ReactElement => {
	const theme = useMantineTheme();
	const t = useTranslations('settings');
	const onClick = () => {
		// TODO: Implement the logic to assign the theme as active
	};

	return (
		<KbListPrimaryCard schema={{shadow: 'none', radius: 'lg', h: '70'}}>
			<Flex wrap="nowrap" h="100%" align="center" p="0" flex={1} miw={0} gap="sm">
				<Radio.Card withBorder={false} onClick={onClick}>
					<Flex align="center" gap="sm">
						<Center>
							<Radio color="primary" checked={active} readOnly size="xs" />
						</Center>

						<Flex direction="column">
							<Text lh={1} size="md">
								{name}
							</Text>
							<Text lh={1} size="sm" c={active ? 'success' : 'danger'}>
								{active ? t('active') : t('inactive')}
							</Text>
						</Flex>
					</Flex>
				</Radio.Card>
				<Center bg="primary.1" w={35} h={35} bdrs="md">
					<IconArticle stroke={1} size={20} color={theme.colors.primary[5]} />
				</Center>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default SurveyBuilderThemesCard;
