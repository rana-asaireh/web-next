'use client';

import {ReactNode} from 'react';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {SimpleGrid, Stack} from '@mantine/core';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbButton, KbInputsRenderer, ValuesTypes} from '@bloovo/web-core/ui';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbFormButtonWrapper} from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {SmsProviderFieldsRenderer} from '@locale/(protected)/system-admin/_lib/components/sms-settings/sms-provider-fields';
import {useSmsSettingsForm} from '@locale/(protected)/system-admin/_lib/hooks/sms-settings/use-sms-settings';
import {useSmsSettingsFormFields} from '@locale/(protected)/system-admin/_lib/hooks/sms-settings/use-sms-settings-form-fields';
import {applySmsEnabledFromInputValue} from '@locale/(protected)/system-admin/_lib/utils/sms-settings-form-fields';
import {IUseSmsSettingsFormFieldsProps} from '@system-admin/_lib/models/sms-settings.interface';

export const SmsSettingsForm = ({inputSchema, defaultValues, providers}: IUseSmsSettingsFormFieldsProps): ReactNode => {
	const t = useTranslations('sms_settings');
	const {
		methods,
		formState,
		enabledField,
		serviceDropdownField,
		selectedProviderName,
		twilioFieldSchemas,
		unifonicFieldSchemas,
		fieldsLocked,
		applyProviderConfigTemplate,
		applySmsEnabledState
	} = useSmsSettingsFormFields({inputSchema, defaultValues, providers});
	const {onSubmit} = useSmsSettingsForm({providers});

	return (
		<FormProvider {...methods}>
			<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
				<KbListPrimaryCard>
					<Stack>
						<KbInputsRenderer
							inputSchema={enabledField}
							onInputChange={({inputValue}: {inputValue?: ValuesTypes}) => {
								applySmsEnabledFromInputValue({inputValue, applySmsEnabledState});
							}}
						/>
						<SimpleGrid cols={{base: 1, sm: 3}} spacing="md">
							{serviceDropdownField && (
								<KbInputsRenderer
									inputSchema={{
										...serviceDropdownField,
										disabled: fieldsLocked
									}}
									onInputChange={({inputValue}) => {
										applyProviderConfigTemplate(`${inputValue}`);
									}}
								/>
							)}
							<SmsProviderFieldsRenderer
								providerName={selectedProviderName}
								schemasByProvider={{
									twilio: twilioFieldSchemas,
									unifonic: unifonicFieldSchemas
								}}
							/>
						</SimpleGrid>
						<KbFormButtonWrapper>
							<KbButton
								schema={{
									type: 'submit',
									label: t('submit'),
									fullWidth: false,
									loading: formState.isSubmitting,
									disabled: formState.isSubmitting
								}}
							/>
						</KbFormButtonWrapper>
					</Stack>
				</KbListPrimaryCard>
			</form>
		</FormProvider>
	);
};
