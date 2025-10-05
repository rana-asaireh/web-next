'use client';

import {useCallback} from 'react';

import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {IPermissionsForm} from '@settings/_lib/models/permissions.interface';
import {
	kbFetch,
	revalidateByBaseApiKeys,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import {useRouter} from 'next/navigation';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';

export const useSubmitRole = (
	form: ReturnType<typeof useZodForm<IPermissionsForm>>,
	isUpdate?: boolean,
	id?: string
): {
	handleFormSubmit: () => void;
} => {
	const t = useTranslations('user_roles_settings');
	const locale = useLocale();
	const router = useRouter();

	const onSubmit = useCallback(
		async (values: IPermissionsForm) => {
			try {
				const method = isUpdate ? 'PUT' : 'POST';
				const url = isUpdate
					? ROLES_LINKS.UPDATE_ROLE(id as string)
					: ROLES_LINKS.CREATE_ROLE;

				const payload: {
					name: string;
					permissions: string[];
					fixed: boolean;
				} = {
					name: values.name,
					permissions: values.permissions,
					fixed: false
				};

				await kbFetch(url, {
					method,
					body: JSON.stringify(payload)
				});

				showSuccessToast({
					message: t(
						isUpdate
							? 'edited_success_message'
							: 'created_success_message',
						{
							roleName: values.name
						}
					)
				});
				revalidateByBaseApiKeys({
					keysToRevalidate: [ROLES_LINKS.GET_ALL_ROLES],
					revalidate: true
				});
				router.push(`/${locale}/${SETTINGS_ROUTES.ROLES_SETTINGS}`);
			} catch (_error) {
				showDangerToast({
					message: t('name_already_exists')
				});
			}
		},
		[isUpdate, id, t, locale, router]
	);

	return {
		handleFormSubmit: form.handleSubmit(onSubmit)
	};
};
