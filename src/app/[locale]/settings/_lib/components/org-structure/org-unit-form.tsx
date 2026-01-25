'use client';

import {ReactNode} from 'react';
import {Box, Flex, InputLabel, Stack, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {
	IOrgUnitFormData,
	IOrgUnitFormProps,
	IProcessedSchema
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useOrgUnitForm} from '@settings/_lib/hooks/organization-settings/org-structure/use-org-unit-form';
import {FormProvider} from 'react-hook-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbDynamicFormArray} from '@settings/_lib/components/kb-dynamic-form-array/kb-dynamic-form-array';
import {getExtraApproverLevelSchema} from '@settings/_lib/utils/org-structure/org-structure-schema';
import {Path} from 'react-hook-form';

const OrgUnitForm = ({
	initialValues,
	orgId,
	levels,
	isLoading,
	error,
	opened,
	onSubmit,
	onCancel
}: IOrgUnitFormProps): ReactNode => {
	const {form, processedSchemas, getDynamicArrayForField, handleSubmit, t} = useOrgUnitForm({
		initialValues,
		orgId,
		levels,
		onSubmit
	});

	const renderApproverField = ({schema, multiLevelSchema}: IProcessedSchema): ReactNode => {
		const multiLevelFieldName = `${schema.name}_multi_level` as Path<IOrgUnitFormData>;
		const isMultiLevel = form.watch(multiLevelFieldName);
		const dynamicArray = getDynamicArrayForField({fieldName: schema.name});

		return (
			<Box key={schema.name}>
				<Flex justify="space-between" align="center">
					<InputLabel>{`${schema.label} (${t('you_can_select_multiple')})`}</InputLabel>
					{multiLevelSchema && (
						<KbInputsRenderer inputSchema={{...multiLevelSchema, label: t('multi_approval')}} />
					)}
				</Flex>
				{isMultiLevel && dynamicArray ? (
					<KbDynamicFormArray
						label={t('number_of_approvers')}
						counterValue={dynamicArray.counterValue}
						onIncrement={dynamicArray.handleIncrement}
						onDecrement={dynamicArray.handleDecrement}
						fields={dynamicArray.fields}
						renderItem={(field, index) => (
							<KbInputsRenderer
								key={field.id}
								inputSchema={getExtraApproverLevelSchema({
									t,
									orgId,
									index,
									namePrefix: dynamicArray.namePrefix
								})}
							/>
						)}
					/>
				) : (
					<KbInputsRenderer inputSchema={{...schema, label: ''}} />
				)}
			</Box>
		);
	};

	return (
		<KbModal
			opened={opened}
			onCloseModal={onCancel}
			isModalFooterDisabled={isLoading}
			modalSchema={{
				title: initialValues?._id ? t('edit_unit') : t('add_new_unit'),
				size: 'lg',
				submitLabel: initialValues?._id ? t('update') : t('create'),
				disabled: isLoading,
				closeLabel: t('cancel')
			}}
			onSubmitClick={handleSubmit}
		>
			<FormProvider {...form}>
				<form onSubmit={handleSubmit}>
					<Stack>
						{processedSchemas.map((processed) =>
							processed.isApproverField ? (
								renderApproverField(processed)
							) : (
								<KbInputsRenderer key={processed.schema.name} inputSchema={processed.schema} />
							)
						)}
					</Stack>
					{error?.message && (
						<Box mb="lg">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error.message}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};

export default OrgUnitForm;
