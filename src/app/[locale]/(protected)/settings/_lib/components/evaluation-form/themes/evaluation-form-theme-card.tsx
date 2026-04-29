import {Center, Flex, Radio, Text, useMantineTheme} from '@mantine/core';
import React from 'react';
import {IconArticle} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {IEvaluationForm, IEvaluationFormTheme} from '@settings/_lib/models/evaluation-form.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {EvaluationFormPreviewModal} from '@settings/_lib/components/evaluation-form/evaluation-form-preview-modal';
import {useEvaluationFormThemeCard} from '@settings/_lib/hooks/evaluation-form/use-evaluation-form-theme-modal';
import {
	sampleEvaluationFormCategories,
	sampleEvaluationFormMarkingCriteria,
	sampleEvaluationFormRecommendationOptions
} from '@settings/_lib/constants/evaluation-form.constant';

const EvaluationFormThemeCard = ({
	evaluationFormTheme
}: {
	evaluationFormTheme: IEvaluationFormTheme;
}): React.ReactElement => {
	const theme = useMantineTheme();
	const {active, name} = evaluationFormTheme;
	const t = useTranslations('settings');
	const {isPreviewModalOpen, activeLayoutContent, openPreviewModal, closePreviewModal, setThemeAsActive} =
		useEvaluationFormThemeCard();

	return (
		<>
			<KbListPrimaryCard>
				<Flex wrap="nowrap" h="100%" align="center" justify="space-between" p="0" miw={0} gap="sm">
					<Radio.Card
						withBorder={false}
						onClick={() => setThemeAsActive({evaluationFormTheme})}
						w="fit-content"
					>
						<Flex align="center" gap="sm">
							<Center>
								<Radio
									color="primary"
									checked={active}
									readOnly
									size="xs"
									classNames={{
										radio: 'cursor-pointer'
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
						onClick={openPreviewModal}
					>
						<IconArticle stroke={1} size={20} color={theme.colors.primary[5]} />
					</Center>
				</Flex>
			</KbListPrimaryCard>
			<EvaluationFormPreviewModal
				opened={isPreviewModalOpen}
				onClose={closePreviewModal}
				content={activeLayoutContent}
				evaluationFormData={
					{
						name: 'Interview Form',
						categories: sampleEvaluationFormCategories,
						evaluation_marking_criteria: sampleEvaluationFormMarkingCriteria,
						recommendation_options: sampleEvaluationFormRecommendationOptions
					} as IEvaluationForm
				}
			/>
		</>
	);
};

export default EvaluationFormThemeCard;
