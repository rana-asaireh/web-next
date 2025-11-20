'use client';

import {useCallback} from 'react';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {ROLES_LINKS} from '@settings/_lib/constants/api';
import {IPermissionsForm} from '@settings/_lib/models/permissions.interface';
import {
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {useLocale, useTranslations} from 'next-intl';
import {SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useRouteHistory} from '@core-adapter/_lib/hooks/use-route-history';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useSubmitRole = (
	form: ReturnType<typeof useZodForm<IPermissionsForm>>,
	isUpdate?: boolean,
	id?: string
): {
	handleFormSubmit: () => void;
} => {
	const t = useTranslations('user_roles_settings');
	const locale = useLocale();
	const {redirectToPreviousRoute} = useRouteHistory();

	const roleActions = ({id}: {id?: string}) => {
		return {
			create: async ({
				name,
				permissions
			}: {
				name: string;
				permissions: string[];
			}) => {
				await kbFetch(ROLES_LINKS.CREATE_ROLE, {
					method: 'POST',
					payload: {name, permissions, fixed: false}
				});
			},
			update: async ({
				name,
				permissions
			}: {
				name: string;
				permissions: string[];
			}) => {
				await kbFetch(ROLES_LINKS.UPDATE_USER_ROLE(id as string), {
					method: 'PUT',
					payload: {name, permissions, fixed: false}
				});
			}
		};
	};

	const onSubmit = useCallback(
		async (values: IPermissionsForm) => {
			try {
				const actions = roleActions({id});
				const action = isUpdate ? actions.update : actions.create;

				await action({
					name: values.name,
					permissions: values.permissions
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
				await revalidateByBaseApiKeys({
					keysToRevalidate: [ROLES_LINKS.GET_ALL_ROLES],
					revalidate: true
				});
				redirectToPreviousRoute({
					defaultRoute: getRouteWithLocale({
						route: SETTINGS_ROUTES.USER_ROLES
					})
				});
			} catch (_error) {
				showDangerToast({
					message: t('name_already_exists')
				});
			}
		},
		[isUpdate, id, t, locale]
	);

	return {
		handleFormSubmit: form.handleSubmit(onSubmit)
	};
};
