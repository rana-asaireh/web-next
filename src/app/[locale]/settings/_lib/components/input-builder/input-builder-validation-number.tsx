import React, {ReactNode} from 'react';
import {getNumberSchema} from '@settings/_lib/utils/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';

const InputBuilderValidationNumber = (): ReactNode => {
	const t = useTranslations('input_builder');
	const numberSchema = getNumberSchema({t});
	const {watch} = useFormContext();
	const email = watch('validations.isEmail');

	return email ? null : <KbInputsRenderer inputSchema={numberSchema} />;
};

export default InputBuilderValidationNumber;
