import React, {ReactNode} from 'react';
import {getPatternSchema} from '@settings/_lib/utils/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext} from 'react-hook-form';

const InputBuilderValidationPattern = (): ReactNode => {
	const t = useTranslations('input_builder');
	const patternSchema = getPatternSchema({t});
	const {watch} = useFormContext();
	const isNumber = watch('validations.isFloat');

	return isNumber ? null : <KbInputsRenderer inputSchema={patternSchema} />;
};

export default InputBuilderValidationPattern;
