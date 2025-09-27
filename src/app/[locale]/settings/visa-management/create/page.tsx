'use client';

import {Flex, Stack, Text} from '@mantine/core';
import {KbButton} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import VisaManagementForm from '@settings/_lib/components/visa-management/visa-management-form/visa-management-form';
import {FormProvider} from 'react-hook-form';
import {handleFormErrors} from '@bloovo/web-core/error';
import {useVisaManagementForm} from '@settings/_lib/hooks/visa-management/use-visa-management-form';
import {useTranslations} from 'next-intl';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

const VisaManagementCreatePage = (): React.ReactNode => {
	const t = useTranslations('settings_visa_management');

	const {form, isLoading, onSubmit} = useVisaManagementForm({});

	return (
		<Stack>
			<Flex justify="space-between" align="center">
				<Text size="18px" fw={700}>
					{t('create_new_visa')}
				</Text>
				<KbBack />
			</Flex>
			<FormProvider {...form}>
				<form onSubmit={form.handleSubmit(onSubmit, handleFormErrors)}>
					<KbListPrimaryCard>
						<VisaManagementForm />
					</KbListPrimaryCard>

					<Flex justify="flex-end" mt="md">
						<KbButton
							schema={{
								label: t('create'),
								type: 'submit',
								isLoading,
								fullWidth: false
							}}
						/>
					</Flex>
				</form>
			</FormProvider>
		</Stack>
	);
};

export default VisaManagementCreatePage;
