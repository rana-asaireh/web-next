import React, {ReactNode} from 'react';
import {getInputSchema} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

const InputBuilderValidationEmail = (): ReactNode => {
	const t = useTranslations('input_builder');
	const emailSchema = getInputSchema({
		label: t('email'),
		name: 'email',
		inputType: INPUT_TYPE.SWITCH
	});
	const isUniqueSchema = getInputSchema({
		label: t('is_unique'),
		name: 'isUnique',
		inputType: INPUT_TYPE.SWITCH
	});
	const {watch} = useFormContext();
	const email = watch('email');
	const isNumber = watch('number');

	if (isNumber) {
		return null;
	}

	return (
		<>
			<KbInputsRenderer inputSchema={emailSchema} />
			{email && <KbInputsRenderer inputSchema={isUniqueSchema} />}
		</>
	);
};

export default InputBuilderValidationEmail;
