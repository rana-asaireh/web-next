import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Center, Flex, Radio, Text, useMantineTheme} from '@mantine/core';
import React from 'react';
import {IconArticle} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderTheme} from '../../../models/survey-builder.interface';
import {useSurveyBuilderThemesActions} from '../../../hooks/survey-builder/themes/use-survey-builder-theme-actions';

const SurveyBuilderThemesCard = ({
	surveyBuilderTheme
}: {
	surveyBuilderTheme: ISurveyBuilderTheme;
}): React.ReactElement => {
	const theme = useMantineTheme();
	const {active, name} = surveyBuilderTheme;
	const t = useTranslations('settings');

	const {setThemeAsActive} = useSurveyBuilderThemesActions({surveyBuilderTheme});

	return (
		<KbListPrimaryCard schema={{shadow: 'none', radius: 'lg', h: '70'}}>
			<Flex wrap="nowrap" h="100%" align="center" justify="space-between" p="0" miw={0} gap="sm">
				<Radio.Card withBorder={false} onClick={setThemeAsActive} w="fit-content">
					<Flex align="center" gap="sm">
						<Center>
							<Radio
								color="primary"
								checked={active}
								readOnly
								size="xs"
								styles={{
									root: {cursor: 'pointer'},
									label: {cursor: 'pointer'},
									radio: {cursor: 'pointer'}
								}}
							/>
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
				<Center bg="primary.1" w={35} h={35} bdrs="md" className="cursor-pointer">
					<IconArticle stroke={1} size={20} color={theme.colors.primary[5]} />
				</Center>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default SurveyBuilderThemesCard;
