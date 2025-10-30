import React, {ReactNode} from 'react';
import {getInputTypeDropdownSchema} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {useTranslations} from 'next-intl';
import {IKbOption, KbInputsRenderer} from '@bloovo/web-core/ui';

const InputBuilderInputTypeDropdown = ({
	inputTypesOptions
}: {
	inputTypesOptions?: IKbOption[];
}): ReactNode => {
	const t = useTranslations('input_builder');
	const inputSchema = getInputTypeDropdownSchema({
		t,
		defaultOptions: inputTypesOptions
	});

	return <KbInputsRenderer inputSchema={inputSchema} />;
};

export default InputBuilderInputTypeDropdown;
