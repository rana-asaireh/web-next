import React, {ReactNode} from 'react';
import {getInputSchema} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

const InputBuilderValidationNumber = (): ReactNode => {
	const t = useTranslations('input_builder');
	const numberSchema = getInputSchema({
		label: t('number'),
		name: 'number',
		inputType: INPUT_TYPE.SWITCH
	});
	const {watch} = useFormContext();
	const email = watch('email');

	if (email) {
		return null;
	}

	return (
		<>
			<KbInputsRenderer inputSchema={numberSchema} />
		</>
	);
};

export default InputBuilderValidationNumber;
