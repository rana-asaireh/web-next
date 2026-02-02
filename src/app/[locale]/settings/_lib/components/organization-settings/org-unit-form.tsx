'use client';

import {ReactNode} from 'react';
import {Box, Stack, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IOrgUnitFormProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useOrgUnitForm} from '@settings/_lib/hooks/organization-settings/org-structure/use-org-unit-form';
import {FormProvider} from 'react-hook-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import OrgUnitApproverField from './org-unit-approver-field';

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
	const {form, processedSchemas, getApproverFieldConfig, handleSubmit, t} = useOrgUnitForm({
		initialValues,
		orgId,
		levels,
		onSubmit
	});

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
								<OrgUnitApproverField
									key={processed.schema.name}
									schema={processed.schema}
									multiLevelSchema={processed.multiLevelSchema}
									approverConfig={getApproverFieldConfig({fieldName: processed.schema.name})}
									form={form}
									orgId={orgId}
									t={t}
								/>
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
