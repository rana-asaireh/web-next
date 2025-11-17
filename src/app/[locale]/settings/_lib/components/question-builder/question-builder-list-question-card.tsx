import {Flex, SimpleGrid, Stack, Text} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbGradientCard, KbTruncatedText} from '@bloovo/web-core/ui';
import {useLocale, useTranslations} from 'next-intl';
import {IQuestionBuilderListQuestionCardProps} from '@settings/_lib/models/question-builder/question-builder.interface';
import {formatDate} from '@bloovo/web-core/utils';
import {QUESTIONS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.questions-builder.permssions';
import {useQuestionBuilderCardActions} from '@settings/_lib/hooks/question-builder/use-question-builder-actions';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';

const QuestionBuilderListQuestionCard: React.FC<
	IQuestionBuilderListQuestionCardProps
> = ({questionBuilderData}) => {
	const t = useTranslations('question_builder');
	const locale = useLocale();
	const {created_at, questions, name, deleted} = questionBuilderData;
	const questionsCount = questions.length;
	const formattedCreatedAt = formatDate({dateString: created_at, locale});
	const {onClickDelete, onClickEdit} = useQuestionBuilderCardActions();

	const requiredPermissions = {
		add: [],
		edit:
			QUESTIONS_BUILDER_PERMISSIONS.canUpdateQuestionsBuilder()
				.requiredPermissions || [],
		deleteRestore:
			QUESTIONS_BUILDER_PERMISSIONS.canDeleteQuestionsBuilder()
				.requiredPermissions || []
	};

	return (
		<KbListPrimaryCard>
			<SimpleGrid w="100%" cols={2}>
				<Stack gap="sm" style={{overflow: 'hidden'}}>
					<KbTruncatedText
						textSchema={{
							fw: '500',
							c: 'var(--mantine-color-misc-5)'
						}}
					>
						{name}
					</KbTruncatedText>
					<Text size="xs">
						{t('created_on', {date: formattedCreatedAt})}
					</Text>
					<Flex>
						<KbListSecondaryCardActions
							requiredPermissions={requiredPermissions}
							item={{
								...questionBuilderData,
								canDeleted: !deleted,
								canRestore: !!deleted,
								canEdit: true,
								translations: {},
								type: ''
							}}
							itemTitle={name}
							allowedUserTypes={[]}
							t={t}
							onClickDeleteButton={onClickDelete}
							onClickEditButton={({item}) =>
								onClickEdit({id: item._id})
							}
						/>
					</Flex>
				</Stack>
				<Flex justify="flex-end">
					<Stack gap="xs" maw="120px">
						<KbGradientCard>
							<Text size="xl" px="24px" py="7px">
								{questionsCount}
							</Text>
						</KbGradientCard>
						<Text size="xs">{t('no_of_questions')}</Text>
					</Stack>
				</Flex>
			</SimpleGrid>
		</KbListPrimaryCard>
	);
};

export default QuestionBuilderListQuestionCard;
