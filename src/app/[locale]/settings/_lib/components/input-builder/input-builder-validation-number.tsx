import React, {ReactNode} from 'react';
import {getNumberSchema} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext, useWatch} from 'react-hook-form';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';

const InputBuilderValidationNumber = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control} = useFormContext();
	const numberSchema = getNumberSchema({t, fieldNamePrefix});
	const isEmailFieldName = getPrefixedFieldName(
		'validations.isEmail',
		fieldNamePrefix
	);

	const email = useWatch({
		control,
		name: isEmailFieldName,
		exact: true
	});

	return email ? null : <KbInputsRenderer inputSchema={numberSchema} />;
};

export default InputBuilderValidationNumber;
