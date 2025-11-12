import React, {memo, ReactNode} from 'react';
import {
	getIsEmailSchema,
	getIsUniqueSchema
} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {useFormContext, useWatch} from 'react-hook-form';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';

const InputBuilderValidationEmail = ({
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const {control} = useFormContext();
	const emailSchema = getIsEmailSchema({t, fieldNamePrefix});
	const isUniqueSchema = getIsUniqueSchema({t, fieldNamePrefix});
	const emailprefix = getPrefixedFieldName(
		'validations.isEmail',
		fieldNamePrefix
	);
	const numberFieldName = getPrefixedFieldName(
		'validations.isFloat',
		fieldNamePrefix
	);

	const email = useWatch({
		control,
		name: emailprefix
	});
	const isNumber = useWatch({
		control,
		name: numberFieldName
	});

	return isNumber === true ? null : (
		<>
			<KbInputsRenderer inputSchema={emailSchema} />
			{email && <KbInputsRenderer inputSchema={isUniqueSchema} />}
		</>
	);
};

export default memo(InputBuilderValidationEmail);
