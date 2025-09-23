'use client';

import React, {ReactElement} from 'react';
import {useTranslations} from 'next-intl';
import {Box, Text} from '@mantine/core';
import {
	KbBlockquoteMessage,
	KbInputsRenderer,
	KbModal
} from '@bloovo/web-core/ui';
import {
	EAccessRequestStatus,
	IRejectAccessRequestStatus,
	IRejectAccessRequestStatusPayload,
	IUpdateAccessRequestStatusModalProps
} from '@/app/[locale]/settings/_lib/models/admin-access-requests.interface';
import {FormProvider, SubmitHandler} from 'react-hook-form';
import {useAcceptRejectAccess} from '@settings/_lib/hooks/useAcceptRejectAccess';
import {UpdateAccessRequestStatusModalFooter} from '@settings/access-requests/_lib/components/update-access-request-status-modal/update-access-request-status-modal-footer';

export const UpdateAccessRequestStatusModal = ({
	opened,
	onClose,
	status,
	adminAccessRequest,
	methods,
	inputSchema
}: IUpdateAccessRequestStatusModalProps): ReactElement => {
	const t = useTranslations('access_requests');
	const isRejected = status === EAccessRequestStatus.REJECTED;
	const {onSubmit, loading, error} = useAcceptRejectAccess({t, isRejected});

	const modalTitle = isRejected
		? t('reject_title_modal')
		: t('accept_title_modal');
	const handleSubmit: SubmitHandler<IRejectAccessRequestStatus> = async (
		data: IRejectAccessRequestStatus
	) => {
		const payload = {
			reason: data.reason,
			_id: adminAccessRequest?._id,
			status,
			roles: data?.roles
		} as IRejectAccessRequestStatusPayload;
		await onSubmit(payload);
	};
	const methodsOnSubmit = methods.handleSubmit(handleSubmit);

	return (
		<KbModal
			key={status}
			allowedUserTypes={['admin']}
			modalSchema={{
				size: 'md',
				closeIcon: true,
				title: t('confirmation'),
				footer: (
					<UpdateAccessRequestStatusModalFooter
						loading={loading}
						onClose={onClose}
						isRejected={isRejected}
						handleSubmit={methodsOnSubmit}
					/>
				)
			}}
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
								<Text c="danger.5">{error?.message}</Text>
							</KbBlockquoteMessage>
						</Box>
					)}
				</form>
			</FormProvider>
		</KbModal>
	);
};
