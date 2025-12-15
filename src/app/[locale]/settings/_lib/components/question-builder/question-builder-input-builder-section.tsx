import {ActionIcon, Flex, InputError, Stack, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo} from 'react';
import {getInputBuilderSchemaFormQuestionBuilder} from '@settings/_lib/utils/question-builder/question-builder-schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import InputBuilderForm from '@settings/_lib/components/input-builder/input-builder-form';
import {IQuestionBuilderInputBuilderSectionProps} from '@settings/_lib/models/question-builder/question-builder.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import QuestionBuilderDeleteInputBuilderModal from './question-builder-delete-input-builder-modal';

const QuestionBuilderInputBuilderSection: React.FC<IQuestionBuilderInputBuilderSectionProps> = ({
	questionBuilderIndex,
	fieldNamePrefix = '',
	showRemoveButton,
	removeForm
}) => {
	const t = useTranslations();
	const tInputBuilder = useTranslations('input_builder');
	const inputBuilderSchema = getInputBuilderSchemaFormQuestionBuilder({
		t: tInputBuilder,
		fieldNamePrefix
	});
	const [opened, {open, close}] = useDisclosure(false);

	return (
		<Stack>
			<Flex justify="space-between" align="center">
				<Title c="black" order={6}>
					{t('question_builder.question_no', {
						number: questionBuilderIndex + 1
					})}
				</Title>
				{showRemoveButton && (
					<ActionIcon
						variant="outline"
						c={LAYOUT_COLORS.DANGER_COLOR}
						color={LAYOUT_COLORS.DANGER_COLOR}
						onClick={open}
						size="lg"
					>
						<IconTrash />
					</ActionIcon>
				)}
			</Flex>
			<KbListPrimaryCard>
				<InputBuilderForm inputBuilderSchema={inputBuilderSchema} fieldNamePrefix={fieldNamePrefix} />
				<InputError id={`${fieldNamePrefix}.validations`} mt="lg" />
			</KbListPrimaryCard>
			<QuestionBuilderDeleteInputBuilderModal
				opened={opened}
				onClose={close}
				onSubmit={() => {
					removeForm();
					close();
				}}
			/>
		</Stack>
	);
};

export default memo(QuestionBuilderInputBuilderSection);
