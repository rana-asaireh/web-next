'use client';

import {ReactNode} from 'react';
import {SimpleGrid, Stack} from '@mantine/core';
import {KbButton, KbInputsRenderer} from '@bloovo/web-core/ui';
import {KbFormButtonWrapper} from '@core-adapter/_lib/components/kb-form-button-wrapper/kb-form-button-wrapper';
import {ISmsSettingsFormFieldsProps} from '@system-admin/_lib/models/sms-settings.interface';

export const SmsSettingsFormFields = ({
	enabledField,
	serviceDropdownField,
	configFieldSchemas,
	fieldsLocked,
	onProviderChange,
	submitLabel,
	isSubmitting
}: ISmsSettingsFormFieldsProps): ReactNode => (
	<Stack>
		<KbInputsRenderer inputSchema={enabledField} />
		<SimpleGrid cols={{base: 1, sm: 3}} spacing="md">
			{serviceDropdownField && (
				<KbInputsRenderer
					inputSchema={{
						...serviceDropdownField,
						disabled: fieldsLocked
					}}
					onInputChange={({inputValue}) => {
						onProviderChange(`${inputValue}`);
					}}
				/>
			)}
			{configFieldSchemas.length > 0 &&
				configFieldSchemas.map((field) => <KbInputsRenderer key={field.name} inputSchema={field} />)}
		</SimpleGrid>
		<KbFormButtonWrapper>
			<KbButton
				schema={{
					type: 'submit',
					label: submitLabel,
					fullWidth: false,
					loading: isSubmitting,
					disabled: isSubmitting
				}}
			/>
		</KbFormButtonWrapper>
	</Stack>
);
