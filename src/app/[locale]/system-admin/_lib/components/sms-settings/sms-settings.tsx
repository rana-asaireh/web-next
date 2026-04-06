'use client';

import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {Stack, Text} from '@mantine/core';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {SmsSettingsFormFields} from '@system-admin/_lib/components/sms-settings/sms-settings-form-fields';
import {useSmsSettingsFormFields} from '@system-admin/_lib/hooks/sms-settings/use-sms-settings-form-fields';
import {IUseSmsSettingsFormFieldsProps} from '@system-admin/_lib/models/system-admin.interface';

const SmsSettingsForm = ({inputSchema, defaultValues}: IUseSmsSettingsFormFieldsProps): ReactNode => {
	const t = useTranslations('sms_settings');
	const {
		methods,
		handleSubmit,
		formState,
		onSubmit,
		enabledField,
		serviceDropdownField,
		configFieldSchemas,
		fieldsLocked,
		applyProviderConfigTemplate
	} = useSmsSettingsFormFields({inputSchema, defaultValues});

	return (
		<Stack>
			<Text size="lg" fw={500}>
				{t('sms_settings')}
			</Text>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
					<KbListPrimaryCard>
						<SmsSettingsFormFields
							enabledField={enabledField}
							serviceDropdownField={serviceDropdownField}
							configFieldSchemas={configFieldSchemas}
							fieldsLocked={fieldsLocked}
							onProviderChange={applyProviderConfigTemplate}
							submitLabel={t('submit')}
							isSubmitting={formState.isSubmitting}
						/>
					</KbListPrimaryCard>
				</form>
			</FormProvider>
		</Stack>
	);
};

export default SmsSettingsForm;
