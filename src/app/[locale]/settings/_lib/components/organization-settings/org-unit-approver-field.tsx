'use client';

import {ReactNode} from 'react';
import {Box, Flex, InputLabel} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {FieldValues, Control, UseFormSetValue, Path, useWatch} from 'react-hook-form';
import MultiSelectionDropdownApprovers from '@settings/_lib/components/dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {
	IOrgUnitApproverFieldProps,
	IOrgUnitFormData
} from '@settings/_lib/models/org-structure/org-structure.interface';

const OrgUnitApproverField = ({
	schema,
	multiLevelSchema,
	approverConfig,
	form,
	orgId,
	t
}: IOrgUnitApproverFieldProps): ReactNode => {
	const multiLevelFieldName = `${schema.name}_multi_level` as Path<IOrgUnitFormData>;
	const isMultiLevel = useWatch({control: form.control, name: multiLevelFieldName});
	const showMultiLevelComponent = Boolean(isMultiLevel) && approverConfig !== null;

	return (
		<Box key={schema.name}>
			<Flex justify="space-between" align="center">
				<InputLabel>{`${schema.label} (${t('you_can_select_multiple')})`}</InputLabel>
				{multiLevelSchema && (
					<KbInputsRenderer inputSchema={{...multiLevelSchema, label: t('multi_approval')}} />
				)}
			</Flex>
			{showMultiLevelComponent ? (
				<MultiSelectionDropdownApprovers
					name={approverConfig.name}
					counterName={approverConfig.counterName}
					control={form.control as unknown as Control<FieldValues>}
					setValue={form.setValue as unknown as UseFormSetValue<FieldValues>}
					label={t('number_of_approvers')}
					required
					dropdownConfig={{
						api: approverConfig.useOrgIdInApi
							? `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?limit=4000&org_structures=${orgId}`
							: `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?limit=4000`,
						searchTermKey: 'name'
					}}
					t={t}
				/>
			) : (
				<KbInputsRenderer inputSchema={{...schema, label: ''}} />
			)}
		</Box>
	);
};

export default OrgUnitApproverField;
