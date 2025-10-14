'use client';

import React from 'react';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {FormProvider} from 'react-hook-form';
import {Grid, GridCol} from '@mantine/core';
import {useBannedCandidateForm} from '@settings/_lib/hooks/banned-candidates/use-banned-candidate-form';
import {IBannedCandidateModalProps} from '@settings/_lib/models/banned-candidates-interface';

export const BannedCandidateModal = ({
	isModalOpened,
	closeModal,
	initialValues
}: IBannedCandidateModalProps): React.ReactElement => {
	const t = useTranslations('banned_candidate');
	const {methods, inputSchema, title, isSubmitting, submitLabel, onSubmit} =
		useBannedCandidateForm({initialValues, closeModal});

	return (
		<KbModal
			allowedUserTypes={
				[]
				// SETTINGS_REMINDERS_PERMISSIONS.canCreateRemindersSettings()
				// 	.allowedUserTypes || []
			}
			modalSchema={{
				closeIcon: true,
				title,
				type: 'submit',
				closeLabel: t('close'),
				disabled: isSubmitting,
				submitLabel
			}}
			onSubmitClick={methods.handleSubmit(onSubmit)}
			isModalFooterDisabled={isSubmitting}
			onCloseModal={closeModal}
			setOpened={closeModal}
			opened={isModalOpened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit)}>
					<Grid>
						{inputSchema?.map((schema) => (
							<GridCol key={schema.name}>
								<KbInputsRenderer inputSchema={schema} />
							</GridCol>
						))}
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};
