import {useForm} from 'react-hook-form';
import {
	IAccessRequestStatusModalProps,
	IRejectAccessRequestStatus
} from '@settings/_lib/models/admin-access-requests.interface';
import {zodResolver} from '@hookform/resolvers/zod';
import {createZodSchemaForVisibleFields} from '@bloovo/web-core/utils';
import {UpdateAccessRequestStatusModal} from '@settings/access-requests/_lib/components/update-access-request-status-modal/update-access-request-status-modal';
import {useTranslations} from 'next-intl';
import {ReactElement} from 'react';
import {getAcceptAccessStatusInputSchema} from '@settings/_lib/utils/accept-request-access-status-schema';

export const AcceptAccessRequest = ({
	opened,
	onClose,
	status,
	adminAccessRequest,
	onSuccess
}: IAccessRequestStatusModalProps): ReactElement => {
	const t = useTranslations('access_requests');
	const inputSchema = getAcceptAccessStatusInputSchema({t});
	const methods = useForm<IRejectAccessRequestStatus>({
		resolver: zodResolver(
			createZodSchemaForVisibleFields({
				inputSchema,
				validateDependencyFields: true
			})
		)
	});

	return (
		<UpdateAccessRequestStatusModal
			status={status}
			adminAccessRequest={adminAccessRequest}
			onClose={onClose}
			opened={opened}
			onSuccess={onSuccess}
			methods={methods}
			inputSchema={inputSchema}
		/>
	);
};
