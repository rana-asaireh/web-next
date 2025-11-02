'use client';

import {use} from 'react';
import {Flex, Stack} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import VisaManagementForm from '@settings/_lib/components/visa-management/visa-management-form';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useVisaManagementForm} from '@settings/_lib/hooks/visa-management/use-visa-management-form';
import {useTranslations} from 'next-intl';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {VISA_MANAGEMENT_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {VISA_MANAGEMENT_PERMISSIONS} from '@settings/_lib/permissions/settings.visa-management.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';

const VisaManagementUpdatePage = ({
	params
}: {
	params: Promise<{id: string}>;
}): React.ReactNode => {
	const {id} = use(params);
	const t = useTranslations('visa_management');
	const {form, isLoading, onSubmit} = useVisaManagementForm({visaId: id});
	const backRoute = getRouteWithLocale({
		route: VISA_MANAGEMENT_SETTINGS_ROUTES.VISA_MANAGEMENT
	});

	return (
		<Stack>
			<KbBackWithTitle
				title={t('update_visa')}
				withBack={true}
				route={backRoute}
			/>
			<FormProvider {...form}>
				<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
					<KbListPrimaryCard>
						<VisaManagementForm />
					</KbListPrimaryCard>
					<KbProtected
						{...VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementUpdate()}
					>
						<Flex justify="flex-end" mt="md">
							<KbButton
								schema={{
									label: t('update'),
									type: 'submit',
									isLoading:
										isLoading ||
										form.formState.isSubmitting,
									disabled:
										isLoading ||
										form.formState.isSubmitting,
									fullWidth: false,
									size: 'lg'
								}}
							/>
						</Flex>
					</KbProtected>
				</form>
			</FormProvider>
		</Stack>
	);
};

export default VisaManagementUpdatePage;
