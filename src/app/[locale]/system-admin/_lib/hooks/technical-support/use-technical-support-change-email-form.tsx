'use client';

import {SubmitHandler} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {handleFormErrors} from '@bloovo/web-core/error';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {TECHNICAL_SUPPORT_APIS} from '@system-admin/_lib/constants/apis';
import {getTechnicalSupportChangeEmailSchema} from '@system-admin/_lib/utils/technical-support';
import {useDisclosure} from '@mantine/hooks';
import {useError} from '@bloovo/web-core/hooks';
import {
	ITechnicalSupportChangeEmailFormHookReturn,
	ITechnicalSupportChangeEmailFormValues
} from '@system-admin/_lib/models/technical-support.interface';

export const useTechnicalSupportChangeEmailForm = (): ITechnicalSupportChangeEmailFormHookReturn => {
	const t = useTranslations('technical_support');
	const {setErrors, resetErrors} = useError();
	const changeEmailSchema = getTechnicalSupportChangeEmailSchema({t});
	const methods = useZodForm<ITechnicalSupportChangeEmailFormValues>({
		inputSchema: changeEmailSchema
	});
	const [isConfirmModalOpened, {open: openConfirmModal, close: closeConfirmModal}] = useDisclosure(false);
	const onRequestChangeEmail: SubmitHandler<ITechnicalSupportChangeEmailFormValues> = () => {
		resetErrors();
		openConfirmModal();
	};

	const submitChangeEmailApi: SubmitHandler<ITechnicalSupportChangeEmailFormValues> = async ({email, new_email}) => {
		resetErrors();
		try {
			await kbFetch(TECHNICAL_SUPPORT_APIS.CHANGE_EMAIL, {
				method: 'POST',
				payload: {email, new_email}
			});
			showSuccessToast({
				message: t('email_changed_successfully')
			});
			closeConfirmModal();
		} catch (error) {
			setErrors(error as Error);
		}
	};

	const onConfirmChangeEmailClick = methods.handleSubmit(submitChangeEmailApi, handleFormErrors);

	return {
		methods,
		changeEmailSchema,
		isConfirmModalOpened,
		closeConfirmModal,
		onRequestChangeEmail,
		onConfirmChangeEmailClick
	};
};
