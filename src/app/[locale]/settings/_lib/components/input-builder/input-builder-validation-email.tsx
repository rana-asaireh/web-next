import React, {ReactNode} from 'react';
import {
	getIsEmailSchema,
	getIsUniqueSchema
} from '@settings/_lib/utils/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';

const InputBuilderValidationEmail = (): ReactNode => {
	const t = useTranslations('input_builder');
	const emailSchema = getIsEmailSchema({t});
	const isUniqueSchema = getIsUniqueSchema({t});
	const {watch} = useFormContext();
	const [email, isNumber] = watch([
		'validations.isEmail',
		'validations.isFloat'
	]);

	return isNumber ? null : (
		<>
			<KbInputsRenderer inputSchema={emailSchema} />
			{email && <KbInputsRenderer inputSchema={isUniqueSchema} />}
		</>
	);
};

export default InputBuilderValidationEmail;
