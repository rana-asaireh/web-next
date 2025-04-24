import {FocusEventHandler} from 'react';
import 'react-international-phone/style.css';
import classes from './styles/jb-phone.module.css';
import {Stack} from '@mantine/core';
import {PhoneInput} from 'react-international-phone';
import {isRequiredField} from '@/core/utils/validations/schema-validations/form-schema.validation';
import {IJbPhoneInput} from './models/jb-phone-input.interface';
import {Input} from '@mantine/core';
import {useJbPhone} from './hooks/use-jb-phone';
import {DEFAULT_COUNTRY_PHONE_INTRO} from '@/core/constants/general';

const JbPhone: React.FC<{
	schema: IJbPhoneInput;
	value: string;
	onChange?: React.Dispatch<React.SetStateAction<{value: string}>>;
	onBlur?: FocusEventHandler<HTMLInputElement> | undefined;
}> = ({schema, value = DEFAULT_COUNTRY_PHONE_INTRO, onChange, onBlur}) => {
	const isFieldRequired = isRequiredField({validations: schema.validations});
	const {size = 'md'} = schema;

	const {
		handleJbNumberChange,
		countries,
		countrySelectorClassName,
		phoneInputClassName
	} = useJbPhone({
		schema,
		onChange
	});

	return (
		<Stack
			gap={0}
			className={`${classes.customPhoneInputContainer} ${classes?.[size]}`}
		>
			<Input.Label required={isFieldRequired}>{schema.label}</Input.Label>

			<PhoneInput
				className={`${classes.phoneInputContainer} ${phoneInputClassName}`}
				countrySelectorStyleProps={{
					buttonClassName: countrySelectorClassName
				}}
				value={value}
				defaultCountry="sa"
				countries={countries}
				onChange={(phone) => handleJbNumberChange(phone)}
				onBlur={onBlur}
			></PhoneInput>
			{<Input.Error>{schema.error}</Input.Error>}
		</Stack>
	);
};
export default JbPhone;
