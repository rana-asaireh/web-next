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
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';

export const RejectAccessRequest = ({
	opened,
	onClose,
	status,
	adminAccessRequest,
	onSuccess
}: IAccessRequestStatusModalProps): ReactElement => {
	const t = useTranslations('access_requests');
	const inputSchema = [
		{
			inputType: INPUT_TYPE.TEXT_AREA,
			autosize: true,
			resize: 'vertical',
			label: t('reason'),
			name: 'reason',
			placeholder: t('enter'),
			validations: [
				{rule: 'required'},
				{rule: 'min', value: 10},
				{rule: 'max', value: 256}
			],
			minRows: 3
		}
	] as InputSchema[];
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
