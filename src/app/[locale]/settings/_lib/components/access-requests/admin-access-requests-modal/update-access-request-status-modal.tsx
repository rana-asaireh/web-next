'use client';

import React, {ReactElement, useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {Box, Grid, GridCol, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {
	IRejectAccessRequestStatus,
	IRejectAccessRequestStatusPayload,
	IUpdateAccessRequestStatusModalProps
} from '@settings/_lib/models/admin-access-requests.interface';
import {FormProvider, SubmitHandler} from 'react-hook-form';
import {useAcceptRejectAccess} from '@settings/_lib/hooks/use-accept-reject-access';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {handleFormErrors} from '@bloovo/web-core/error';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';

export const UpdateAccessRequestStatusModal = ({
	opened,
	onClose,
	status,
	selectedRequestItem,
	methods,
	inputSchema,
	onSuccess,
	modalTitle,
	type
}: IUpdateAccessRequestStatusModalProps): ReactElement => {
	const t = useTranslations('access_requests');
	const {onSubmitAcceptRejectStatus, isLoadingChangeStatus, error} =
		useAcceptRejectAccess({t});

	const handleSubmit: SubmitHandler<IRejectAccessRequestStatus> = async (
		data: IRejectAccessRequestStatus
	) => {
		const payload = {
			reason: data.reason,
			_id: selectedRequestItem?._id,
			status,
			roles: data?.roles
		} as IRejectAccessRequestStatusPayload;
		await onSubmitAcceptRejectStatus({payload, onSuccess});
		methods?.reset({});
	};
	const methodsOnSubmit = methods.handleSubmit(
		handleSubmit,
		handleFormErrors
	);
	useEffect(() => {
		methods?.reset({});
	}, [opened]);

	return (
		<KbModal
			key={status}
			allowedUserTypes={
				ADMIN_SETTINGS_PERMISSIONS.canViewAccessRequestModal()
					.allowedUserTypes || []
			}
			modalSchema={{
				closeIcon: true,
				title: t('confirmation'),
				type,
				submitLabel: t('yes'),
				closeLabel: t('no')
			}}
			onSubmitClick={methodsOnSubmit}
			isModalFooterDisabled={isLoadingChangeStatus}
			onCloseModal={onClose}
			setOpened={onClose}
			opened={opened}
		>
			<FormProvider {...methods}>
				<form onSubmit={methodsOnSubmit}>
					<Text>{t(modalTitle)}</Text>
					<Grid gutter="md" mt="md">
						{inputSchema?.map(
							({component: Component, ...schema}) => (
								<GridCol key={schema.name}>
									{Component ? (
										<Component schema={schema}></Component>
									) : (
										<KbInputsRenderer
											inputSchema={schema}
										/>
									)}
								</GridCol>
							)
						)}
					</Grid>
					{error?.message && (
						<Box mt="lg">
							<KbBlockquoteMessage>
								<Text c={LAYOUT_COLORS.DANGER_COLOR}>
									{error?.message}
								</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};
