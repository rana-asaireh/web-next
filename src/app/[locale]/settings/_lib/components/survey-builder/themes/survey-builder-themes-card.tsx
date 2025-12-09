import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Center, Flex, Radio, Text, useMantineTheme} from '@mantine/core';
import React from 'react';
import {IconArticle} from '@tabler/icons-react';

const SurveyBuilderThemesCard = ({active, name}: {active: boolean; name: string}): React.ReactElement => {
	const theme = useMantineTheme();

	return (
		<KbListPrimaryCard schema={{shadow: 'none', p: 'md', radius: 'lg', h: '70'}}>
			<Flex wrap="nowrap" h="100%" align="center" flex={1} miw={0} gap="sm">
				<Center>
					<Radio checked={active} color="primary" />
				</Center>
				<Flex flex={1} direction="column">
					<Text>{name}</Text>
					<Text>{active ? 'Active' : 'Inactive'}</Text>
				</Flex>
				<Center bg="primary.1" w={35} h={35} bdrs="md">
					<IconArticle stroke={2} size={20} color={theme.colors.primary[5]} />
				</Center>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default SurveyBuilderThemesCard;
