import {INPUT_TYPE, VALIDATION_RULES} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {ILanguage} from '@settings/_lib/models/language';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const getStageBuilderTemplateInputSchema = ({
	t,
	locale,
	languages
}: {
	t: ITranslateFunction;
	locale: string;
	languages: ILanguage[];
}): InputSchema[] =>
	languages.map((language) => {
		const languageLabel = getFieldTranslation({field: language, locale});

		return {
			name: `translations.${language.abbreviation}.name`,
			inputType: INPUT_TYPE.TEXT,
			label: t('template_name_in_language', {language: languageLabel}),
			placeholder: t('enter'),
			validations: [{rule: VALIDATION_RULES.REQUIRED}]
		};
	});
