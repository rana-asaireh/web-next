import React, {ReactNode} from 'react';
import {getPatternSchema} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext, useWatch} from 'react-hook-form';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';

const InputBuilderValidationPattern = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control} = useFormContext();
	const patternSchema = getPatternSchema({t, fieldNamePrefix});
	const isNumber = useWatch({
		control,
		name: getPrefixedFieldName('validations.isFloat', fieldNamePrefix)
	});

	return isNumber ? null : <KbInputsRenderer inputSchema={patternSchema} />;
};

export default InputBuilderValidationPattern;
