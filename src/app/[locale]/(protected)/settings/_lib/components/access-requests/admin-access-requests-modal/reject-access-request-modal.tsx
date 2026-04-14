import {
	AccessRequestStatusEnum,
	IAccessRequestStatusModalProps,
	IRejectAccessRequestStatus
} from '@settings/_lib/models/admin-access-requests.interface';
import {UpdateAccessRequestStatusModal} from '@settings/_lib/components/access-requests/admin-access-requests-modal/update-access-request-status-modal';
import {useTranslations} from 'next-intl';
import {ReactElement} from 'react';
import {getRejectAccessStatusInputSchema} from '@settings/_lib/utils/request-access-schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';

export const RejectAccessRequestModal = ({
	opened,
	onClose,
	selectedRequestItem,
	onSuccess
}: IAccessRequestStatusModalProps): ReactElement => {
	const t = useTranslations('access_requests');
	const inputSchema = getRejectAccessStatusInputSchema({t});
	const methods = useZodForm<IRejectAccessRequestStatus>({
		inputSchema
	});

	return (
		<UpdateAccessRequestStatusModal
			status={AccessRequestStatusEnum.REJECTED}
			selectedRequestItem={selectedRequestItem}
			onClose={onClose}
			opened={opened}
			onSuccess={onSuccess}
			methods={methods}
			inputSchema={inputSchema}
			modalTitle="reject_title_modal"
			type="danger"
		/>
	);
};
