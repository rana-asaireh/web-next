'use client';

import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {Flex, InputLabel, Stack} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {formatApproversToOptions} from '@settings/_lib/utils/org-structure/org-structure';
import MultiSelectionDropdownApprovers from '@settings/_lib/components/dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers';
import {useOrgUnitApprover} from '@settings/_lib/hooks/organization-settings/org-structure/use-org-unit-approver';
import {Control, FieldValues, UseFormSetValue} from 'react-hook-form';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

const OrgUnitOfferRequisitionApprovers = (): ReactNode => {
	const t = useTranslations('org_structure_settings');
	const {settings: {enable_multi_level_approvals: isMultiLevelApproversEnabled} = {}} = useWebsiteSettings();
	const {control, setValue, isMultiLevel, config, apiUrl, multiLevelFieldName} = useOrgUnitApprover({
		name: 'offer_requisition_approvers',
		levelsName: 'offer_requisition_approvers_levels',
		counterName: 'offer_requisition_approvers_counter',
		label: t('offer_requisition_approvers')
	});

	return (
		<Stack gap="xs">
			<Flex justify="space-between" align="center">
				<InputLabel>{`${config.label}${isMultiLevelApproversEnabled ? ` ${t('you_can_select_multiple')}` : ''}`}</InputLabel>
				{isMultiLevelApproversEnabled && (
					<KbInputsRenderer
						inputSchema={{
							inputType: INPUT_TYPE.SWITCH,
							name: multiLevelFieldName,
							label: t('multi_approval')
						}}
					/>
				)}
			</Flex>

			{isMultiLevelApproversEnabled && isMultiLevel ? (
				<MultiSelectionDropdownApprovers
					name={config.name}
					counterName={config.counterName}
					control={control as unknown as Control<FieldValues>}
					setValue={setValue as unknown as UseFormSetValue<FieldValues>}
					label={t('number_of_approvers')}
					dropdownConfig={{
						api: apiUrl,
						searchTermKey: 'name'
					}}
					t={t}
				/>
			) : (
				<KbInputsRenderer
					inputSchema={{
						inputType: INPUT_TYPE.DROPDOWN,
						name: 'offer_requisition_approvers',
						label: '',
						placeholder: t('select'),
						clearable: true,
						multiselect: true,
						searchable: true,
						SWRConfig,
						options: ({data}) => formatApproversToOptions({data}),
						dropdownConfig: {
							api: apiUrl,
							searchTermKey: 'name'
						}
					}}
				/>
			)}
		</Stack>
	);
};

export default OrgUnitOfferRequisitionApprovers;
