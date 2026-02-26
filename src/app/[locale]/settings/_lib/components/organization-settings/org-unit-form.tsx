'use client';

import {ReactNode} from 'react';
import {Box, Stack, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IOrgUnitFormProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {useOrgUnitForm} from '@settings/_lib/hooks/organization-settings/org-structure/use-org-unit-form';
import {FormProvider} from 'react-hook-form';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import OrgUnitApprovers from './org-unit-approvers';
import OrgUnitJobVacancyApprovers from './org-unit-job-vacancy-approvers';
import OrgUnitOfferRequisitionApprovers from './org-unit-offer-requisition-approvers';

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
	const {form, schemas, websiteSettings, handleSubmit, t} = useOrgUnitForm({
		initialValues,
		orgId,
		levels,
		onSubmit,
		opened
	});

	const {
		enable_multi_level_approvals,
		approver_cycle_for_offer_requisition,
		job_vacancy_approver_cycle_enabled,
		can_assign_recruiter
	} = websiteSettings || {};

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
				closeLabel: t('cancel'),
				closeIcon: true
			}}
			onSubmitClick={handleSubmit}
		>
			<FormProvider {...form}>
				<form onSubmit={handleSubmit}>
					<Stack>
						{schemas
							.filter(
								(schema: InputSchema) =>
									![
										'approvers',
										'approvers_multi_level',
										'approvers_levels',
										'approvers_counter',
										'job_vacancy_approvers',
										'job_vacancy_approvers_multi_level',
										'job_vacancy_approvers_levels',
										'job_vacancy_approvers_counter',
										'offer_requisition_approvers',
										'offer_requisition_approvers_multi_level',
										'offer_requisition_approvers_levels',
										'offer_requisition_approvers_counter',
										'can_assign_recruiter'
									].includes(schema.name)
							)
							.map((schema: InputSchema) => (
								<KbInputsRenderer key={schema.name} inputSchema={schema} />
							))}

						{enable_multi_level_approvals && <OrgUnitApprovers />}

						{can_assign_recruiter && (
							<KbInputsRenderer
								inputSchema={{
									inputType: INPUT_TYPE.SWITCH,
									name: 'can_assign_recruiter',
									label: t('can_assign_recruiter')
								}}
							/>
						)}

						{enable_multi_level_approvals && approver_cycle_for_offer_requisition && (
							<OrgUnitOfferRequisitionApprovers />
						)}

						{enable_multi_level_approvals && job_vacancy_approver_cycle_enabled && (
							<OrgUnitJobVacancyApprovers />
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
