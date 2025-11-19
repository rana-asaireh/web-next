import React, {useEffect} from 'react';
import {useLanguages} from '@settings/_lib/hooks/use-languages';
import {Stack} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {DEBOUNCE_TIME_VALUE} from '@bloovo/web-core/constants';
import {getInputBuilderTranslatedLabelInputSchema} from '@settings/_lib/utils/input-builder/input-builder-schema';
import {useLocale, useTranslations} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {getPrefixedFieldName} from '@settings/_lib/utils/input-builder/input-builder.utils';
import {IInputBuilderBaseComponentProps} from '@settings/_lib/models/input-builder/input-builder.interface';
import {useFormContext, useWatch} from 'react-hook-form';
import {useDebouncedCallback} from '@mantine/hooks';
import InputBuilderTranslatedLabelsLoading from './input-builder-translated-labels-loading';

const InputBuilderTranslatedLabels: React.FC<
	IInputBuilderBaseComponentProps
> = ({fieldNamePrefix}) => {
	const {languages, isLoading, defaultLanguage} = useLanguages();
	const locale = useLocale();
	const t = useTranslations('input_builder');
	const {control, setValue} = useFormContext();
	const defaultLanguageInputName = getPrefixedFieldName(
		`translations.${defaultLanguage?.abbreviation}.label`,
		fieldNamePrefix
	);
	const defaultLanguageInputValue = useWatch({
		control,
		name: defaultLanguageInputName
	});
	const setLabelValue = useDebouncedCallback((value: string) => {
		const fieldName = getPrefixedFieldName('label', fieldNamePrefix);
		setValue(fieldName, value);
	}, DEBOUNCE_TIME_VALUE);

	useEffect(() => {
		if (defaultLanguageInputValue) {
			setLabelValue(defaultLanguageInputValue);
		}
	}, [defaultLanguageInputValue]);

	if (!languages.length && isLoading) {
		return <InputBuilderTranslatedLabelsLoading />;
	}

	return (
		<Stack gap="md">
			{languages.map((language) => {
				const langLabel = getFieldTranslation({
					field: language,
					locale
				});
				const {_id, abbreviation, is_default} = language;

				return (
					<KbInputsRenderer
						key={_id}
						inputSchema={getInputBuilderTranslatedLabelInputSchema({
							name: `translations.${abbreviation}.label`,
							required: is_default,
							label: t('label_in_language', {
								language: langLabel
							})
						})}
					/>
				);
			})}
		</Stack>
	);
};

export default InputBuilderTranslatedLabels;
