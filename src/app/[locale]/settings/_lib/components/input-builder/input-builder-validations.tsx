import React, {ReactNode} from 'react';
import {getInputSchema} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {useTranslations} from 'next-intl';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {Stack, Title} from '@mantine/core';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';

const InputBuilderValidations = ({
	children
}: IInputBuilderBaseComponentProps): ReactNode => {
	const t = useTranslations('input_builder');
	const isRequiredSchema = getInputSchema({
		label: t('is_required'),
		name: 'isRequired',
		inputType: INPUT_TYPE.SWITCH
	});

	return (
		<Stack gap="sm">
			<Title order={6}>{t('input_validation')}</Title>
			<Stack gap="sm">
				<KbInputsRenderer inputSchema={isRequiredSchema} />
				{children}
			</Stack>
		</Stack>
	);
};

export default InputBuilderValidations;
