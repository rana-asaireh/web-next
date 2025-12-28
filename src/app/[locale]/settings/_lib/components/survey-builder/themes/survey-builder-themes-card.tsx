import {Center, Flex, Radio, Text, useMantineTheme} from '@mantine/core';
import React from 'react';
import {IconArticle} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderTheme} from '@settings/_lib/models/survey-builder-themes.interface';
import {useSurveyBuilderThemeModal} from '@settings/_lib/hooks/survey-builder/themes/use-survey-builder-theme-modal';
import {SurveyBuilderThemePreviewModal} from '@settings/_lib/components/survey-builder/themes/survey-builder-preview-modal/survey-builder-theme-preview-modal';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const SurveyBuilderThemesCard = ({
	surveyBuilderTheme
}: {
	surveyBuilderTheme: ISurveyBuilderTheme;
}): React.ReactElement => {
	const theme = useMantineTheme();
	const {active, name} = surveyBuilderTheme;
	const t = useTranslations('settings');

	const {isPreviewModalOpen, openPreviewModal, closePreviewModal, setThemeAsActive} = useSurveyBuilderThemeModal();
	const handlePreviewClick = (e: React.MouseEvent) => {
		e.stopPropagation();
		openPreviewModal();
	};

	return (
		<>
			<KbListPrimaryCard>
				<Flex wrap="nowrap" h="100%" align="center" justify="space-between" p="0" miw={0} gap="sm">
					<Radio.Card
						withBorder={false}
						onClick={() => setThemeAsActive({surveyBuilderTheme})}
						w="fit-content"
					>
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
					<Center
						bg="primary.1"
						w={35}
						h={35}
						bdrs="md"
						className="cursor-pointer"
						onClick={handlePreviewClick}
					>
						<IconArticle stroke={1} size={20} color={theme.colors.primary[5]} />
					</Center>
				</Flex>
			</KbListPrimaryCard>
			<SurveyBuilderThemePreviewModal
				opened={isPreviewModalOpen}
				onClose={closePreviewModal}
				themeContent={surveyBuilderTheme.content}
				isRadio={surveyBuilderTheme?.is_radio}
			/>
		</>
	);
};

export default SurveyBuilderThemesCard;
