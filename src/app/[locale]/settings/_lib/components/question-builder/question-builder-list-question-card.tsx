import {Flex, SimpleGrid, Stack, Text} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {
	KbCardActionButton,
	KbGradientCard,
	KbTruncatedText
} from '@bloovo/web-core/ui';
import {IconPencilMinus, IconTrash, IconRestore} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useLocale, useTranslations} from 'next-intl';
import {IQuestionBuilderListQuestionCardProps} from '@settings/_lib/models/question-builder/question-builder.interface';
import {formatDate} from '@bloovo/web-core/utils';
import QuestionBuilderDeleteRestoreModal from './question-builder-delete-restore-modal';
import {useQuestionBuilderDeleteRestoreModal} from '@settings/_lib/hooks/question-builder/use-question-builder-delete-restore-modal';
import {useQuestionBuilderCardActions} from '@settings/_lib/hooks/question-builder/use-question-builder-actions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {QUESTIONS_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.questions-builder.permssions';
import {useCurrentUserContext} from '@/providers/current-user-provider';

const QuestionBuilderListQuestionCard: React.FC<
	IQuestionBuilderListQuestionCardProps
> = ({questionBuilderData}) => {
	const t = useTranslations('question_builder');
	const locale = useLocale();
	const {userFullData} = useCurrentUserContext();

	const {created_at, questions, _id, name, deleted} = questionBuilderData;
	const questionsCount = questions.length;
	const formattedCreatedAt = formatDate({dateString: created_at, locale});
	const {onClickDelete, onClickEdit, isLoading} =
		useQuestionBuilderCardActions();
	const {openModal, closeModal, handleConfirm, isOpen} =
		useQuestionBuilderDeleteRestoreModal({
			onConfirm: onClickDelete
		});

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
					<Flex gap="sm">
						{!deleted && (
							<KbProtected
								{...QUESTIONS_BUILDER_PERMISSIONS.canUpdateQuestionsBuilder(
									{user: userFullData!}
								)}
							>
								<KbCardActionButton
									icon={IconPencilMinus}
									radius="md"
									wrapperSize="2.2rem"
									color={LAYOUT_COLORS.HEADING}
									onClick={() => onClickEdit({id: _id})}
								/>
							</KbProtected>
						)}
						<KbProtected
							{...QUESTIONS_BUILDER_PERMISSIONS.canDeleteQuestionsBuilder()}
						>
							<KbCardActionButton
								icon={deleted ? IconRestore : IconTrash}
								wrapperSize="2.2rem"
								radius="md"
								color={
									deleted
										? LAYOUT_COLORS.HEADING
										: LAYOUT_COLORS.DANGER_COLOR
								}
								onClick={openModal}
							/>
						</KbProtected>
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

			<QuestionBuilderDeleteRestoreModal
				opened={isOpen}
				isLoading={isLoading}
				onClose={closeModal}
				onConfirm={handleConfirm}
				questionBuilderData={questionBuilderData}
			/>
		</KbListPrimaryCard>
	);
};

export default QuestionBuilderListQuestionCard;
