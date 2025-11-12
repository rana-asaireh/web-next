import React, {ReactNode, useMemo} from 'react';
import {getIsRequiredSchema} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack, Title} from '@mantine/core';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';

const InputBuilderValidations = ({
	children,
	fieldNamePrefix
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const isRequiredSchema = useMemo(
		() => getIsRequiredSchema({t, fieldNamePrefix}),
		[t, fieldNamePrefix]
	);

	return (
		<Stack gap="sm">
			<Title c="black" order={6}>
				{t('input_validation')}
			</Title>
			<Stack gap="sm">
				<KbInputsRenderer inputSchema={isRequiredSchema} />
				{children}
			</Stack>
		</Stack>
	);
};

export default InputBuilderValidations;
