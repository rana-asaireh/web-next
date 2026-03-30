'use client';

import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {encryptPassword} from '@auth/_lib/utils/user-encryption';
import {TECHNICAL_SUPPORT_APIS} from '@system-admin/_lib/constants/apis';
import {getTechnicalSupportDeletePasswordSchema} from '@system-admin/_lib/utils/technical-support-password-verification-schema';
import {
	ITechnicalSupportDeletePasswordFormValues,
	ITechnicalSupportDeletePasswordModalHookProps,
	ITechnicalSupportDeletePasswordModalHookReturn
} from '@system-admin/_lib/models/system-admin.interface';

export const useTechnicalSupportDeletePasswordModal = ({
	getDeleteContext,
	onAfterDelete,
	onRequestClose
}: ITechnicalSupportDeletePasswordModalHookProps): ITechnicalSupportDeletePasswordModalHookReturn => {
	const t = useTranslations('technical_support');
	const {setErrors, resetErrors} = useError();
	const passwordSchema = getTechnicalSupportDeletePasswordSchema({t});
	const passwordMethods = useZodForm<ITechnicalSupportDeletePasswordFormValues>({
		inputSchema: passwordSchema
	});

	const closePasswordModal = () => {
		passwordMethods.reset({password: ''});
		resetErrors();
		onRequestClose();
	};

	const confirmDeleteWithPassword = async ({password}: ITechnicalSupportDeletePasswordFormValues) => {
		resetErrors();
		const {model, ids} = getDeleteContext();
		try {
			const encryptedPassword = await encryptPassword({password});
			await kbFetch(TECHNICAL_SUPPORT_APIS.DELETE_IDS_FROM_MODEL(model), {
				method: 'DELETE',
				payload: {ids, password: encryptedPassword}
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [TECHNICAL_SUPPORT_APIS.GET_MODELS_BY_ID(model)]
			});
			showSuccessToast({
				message: t('ids_deleted_successfully')
			});
			closePasswordModal();
			onAfterDelete?.();
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		passwordMethods,
		passwordSchema,
		confirmDeleteWithPassword,
		closePasswordModal
	};
};
