import React, {ReactNode} from 'react';
import {getInputSchema} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';
import {INPUT_TYPE} from '@bloovo/web-core/constants';

const InputBuilderValidationPattern = (): ReactNode => {
	const t = useTranslations('input_builder');
	const patternSchema = getInputSchema({
		label: t('pattern'),
		name: 'pattern',
		inputType: INPUT_TYPE.TEXT
	});
	const {watch} = useFormContext();
	const isNumber = watch('number');

	if (isNumber) {
		return null;
	}

	return (
		<>
			<KbInputsRenderer inputSchema={patternSchema} />
		</>
	);
};

export default InputBuilderValidationPattern;
