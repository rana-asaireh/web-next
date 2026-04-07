'use client';

import {useTranslations} from 'next-intl';
import {useError} from '@bloovo/web-core/hooks';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {encryptPassword} from '@auth/_lib/utils/user-encryption';
import {TECHNICAL_SUPPORT_APIS} from '@system-admin/_lib/constants/apis';
import {getTechnicalSupportDeletePasswordSchema} from '@system-admin/_lib/utils/technical-support';
import {
	ITechnicalSupportDeletePasswordFormValues,
	ITechnicalSupportDeletePasswordModalHookProps,
	ITechnicalSupportDeletePasswordModalHookReturn
} from '@system-admin/_lib/models/technical-support.interface';

export const useTechnicalSupportDeletePasswordModal = ({
	getDeleteFormValues,
	onAfterRecordsDeleted,
	onRequestClose,
	modelObjectInputCacheId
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

	const confirmDeleteWithPassword = async ({password, close}: ITechnicalSupportDeletePasswordFormValues) => {
		resetErrors();
		const {selectedModel, ids} = getDeleteFormValues();
		try {
			const encryptedPassword = await encryptPassword({password});
			try {
				await kbFetch(TECHNICAL_SUPPORT_APIS.DELETE_IDS_FROM_MODEL(selectedModel), {
					method: 'DELETE',
					payload: {ids, password: encryptedPassword}
				});
			} catch (err) {
				setErrors(err as Errors);
			}
			showSuccessToast({
				message: t('ids_deleted_successfully')
			});
			modelObjectInputCacheId(Math.random());
			onAfterRecordsDeleted?.();
			close();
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
