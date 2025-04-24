'use client';

import React, {FocusEventHandler, useState} from 'react';
import {PasswordInput, Progress, Popover} from '@mantine/core';
import {IJbPasswordInput} from './models/jb-password.interface';
import {
	getPasswordStrength,
	getPasswordStrengthColor
} from '@/core/utils/password';
import PasswordAcceptanceList from './password-acceptance-list';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';

const JbPassword: React.FC<{
	schema: IJbPasswordInput;
	value: string;
	onChange: React.Dispatch<React.SetStateAction<{value: string}>>;
	onBlur?: FocusEventHandler<HTMLInputElement> | undefined;
}> = ({schema, value = '', onChange, onBlur}) => {
	const [popoverOpened, setPopoverOpened] = useState(false);

	const {
		size = 'md',
		label,
		placeholder,
		description,
		radius,
		disabled,
		error,
		leftSection,
		rightSection,
		passwordAcceptanceList,
		passwordAcceptanceListPopoverPosition,
		visibilityToggleButtonProps
	} = schema;

	const passwordStrength = getPasswordStrength({
		password: value,
		passwordAcceptanceList: passwordAcceptanceList || []
	});

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		onChange({value: event.target.value});
	};

	const isRequired = isRequiredField({validations: schema.validations});

	return (
		<Popover
			opened={popoverOpened}
			position={passwordAcceptanceListPopoverPosition}
			width="target"
			transitionProps={{transition: 'pop'}}
		>
			<Popover.Target>
				<PasswordInput
					label={label}
					placeholder={placeholder}
					value={value}
					description={description}
					size={size}
					radius={radius}
					disabled={disabled}
					error={error}
					onChange={handleChange}
					onBlur={onBlur}
					leftSection={leftSection}
					rightSection={rightSection}
					withAsterisk={isRequired}
					visibilityToggleButtonProps={visibilityToggleButtonProps}
					onFocusCapture={() => setPopoverOpened(true)}
					onBlurCapture={() => setPopoverOpened(false)}
				/>
			</Popover.Target>
			{passwordAcceptanceList?.length && (
				<Popover.Dropdown>
					<Progress
						color={getPasswordStrengthColor({
							strength: passwordStrength
						})}
						value={passwordStrength}
						size={5}
						mb="xs"
					/>
					<PasswordAcceptanceList
						passwordAcceptanceList={passwordAcceptanceList || []}
						value={value}
					/>
				</Popover.Dropdown>
			)}
		</Popover>
	);
};

export default JbPassword;
