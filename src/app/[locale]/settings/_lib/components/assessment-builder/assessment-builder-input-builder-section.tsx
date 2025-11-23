import {
	ActionIcon,
	Divider,
	Flex,
	InputError,
	SimpleGrid,
	Stack,
	Title
} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React, {memo, useMemo} from 'react';
import {
	getInputBuilderSchemaForAssessmentBuilder,
	getQuestionTimeInputSchema,
	getQuestionTitleInputSchema,
	getQuestionWeightInputSchema
} from '@settings/_lib/utils/assessment-builder/assessment-builder-schema';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import InputBuilderForm from '@settings/_lib/components/input-builder/input-builder-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconTrash} from '@tabler/icons-react';
import {useDisclosure} from '@mantine/hooks';
import {IAssessmentBuilderInputBuilderSectionProps} from '@settings/_lib/models/assessment-builder/assessment-builder.interface';
import AssessmentBuilderDeleteInputBuilderModal from './assessment-builder-delete-input-builder-modal';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Controller, useFormContext} from 'react-hook-form';

const AssessmentBuilderInputBuilderSection: React.FC<
	IAssessmentBuilderInputBuilderSectionProps
> = ({
	assessmentBuilderIndex,
	fieldNamePrefix = '',
	showRemoveButton,
	removeForm
}) => {
	const t = useTranslations('assessment_builder');
	const tInputBuilder = useTranslations('input_builder');
	const {control} = useFormContext();
	const inputBuilderSchema = useMemo(
		() =>
			getInputBuilderSchemaForAssessmentBuilder({
				fieldNamePrefix: `${fieldNamePrefix}.input_definition`
			}),
		[tInputBuilder, fieldNamePrefix]
	);
	const extraSchemas = useMemo(
		() => [
			getQuestionTitleInputSchema({t, fieldNamePrefix}),
			getQuestionTimeInputSchema({t, fieldNamePrefix}),
			getQuestionWeightInputSchema({t, fieldNamePrefix})
		],
		[t, fieldNamePrefix]
	);
	const [opened, {open, close}] = useDisclosure(false);

	return (
		<Stack>
			<Flex justify="space-between" align="center">
				<Title c="black" order={6}>
					{t('question_no', {
						number: assessmentBuilderIndex + 1
					})}
				</Title>
				{showRemoveButton && (
					<ActionIcon
						variant="outline"
						c={LAYOUT_COLORS.DANGER_COLOR}
						color={LAYOUT_COLORS.DANGER_COLOR}
						onClick={open}
						size="md"
					>
						<IconTrash />
					</ActionIcon>
				)}
			</Flex>
			<KbListPrimaryCard>
				<Stack w="100%">
					<SimpleGrid cols={2}>
						{extraSchemas.map((schema) => (
							<KbInputsRenderer
								inputSchema={schema}
								key={schema.name}
							/>
						))}
					</SimpleGrid>
					<Divider my="sm" />
					<Controller
						control={control}
						name={`${fieldNamePrefix}.input_definition`}
						render={() => (
							<InputBuilderForm
								inputBuilderSchema={inputBuilderSchema}
								fieldNamePrefix={`${fieldNamePrefix}.input_definition`}
							/>
						)}
					/>
				</Stack>
			</KbListPrimaryCard>
			<AssessmentBuilderDeleteInputBuilderModal
				opened={opened}
				onClose={close}
				onSubmit={() => {
					removeForm();
					close();
				}}
			/>
			<InputError id={`${fieldNamePrefix}`}></InputError>
		</Stack>
	);
};

export default memo(AssessmentBuilderInputBuilderSection);
