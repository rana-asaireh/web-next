'use client';

import React, {ReactElement} from 'react';
import {useTranslations} from 'next-intl';
import {Box, Text} from '@mantine/core';
import {KbBlockquoteMessage, KbInputsRenderer} from '@bloovo/web-core/ui';
import {
	AccessRequestStatusEnum,
	IRejectAccessRequestStatus,
	IRejectAccessRequestStatusPayload,
	IUpdateAccessRequestStatusModalProps
} from '@settings/_lib/models/admin-access-requests.interface';
import {FormProvider, SubmitHandler} from 'react-hook-form';
import {useAcceptRejectAccess} from '@settings/_lib/hooks/use-accept-reject-access';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {handleFormErrors} from '@bloovo/web-core/error';

export const UpdateAccessRequestStatusModal = ({
	opened,
	onClose,
	status,
	selectedRequestItem,
	methods,
	inputSchema,
	onSuccess
}: IUpdateAccessRequestStatusModalProps): ReactElement => {
	const t = useTranslations('access_requests');
	const isAccepted = status === AccessRequestStatusEnum.ACCEPTED;
	const {onSubmitAcceptRejectStatus, isLoadingChangeStatus, error} =
		useAcceptRejectAccess({t, isAccepted});

	const modalTitle = isAccepted
		? t('accept_title_modal')
		: t('reject_title_modal');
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
		methods?.reset();
	};
	const methodsOnSubmit = methods.handleSubmit(
		handleSubmit,
		handleFormErrors
	);

	return (
		<KbModal
			key={status}
			allowedUserTypes={['admin']}
			modalSchema={{
				size: 'md',
				closeIcon: true,
				title: t('confirmation'),
				type: isAccepted ? 'submit' : 'danger',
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
					<Text>{modalTitle}</Text>
					{inputSchema?.map(({component: Component, ...schema}) => (
						<Box key={schema.name}>
							{Component ? (
								<Component schema={schema}></Component>
							) : (
								<KbInputsRenderer inputSchema={schema} />
							)}
						</Box>
					))}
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
