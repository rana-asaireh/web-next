import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getInviewTargetProfileFormSchema = ({
	t,
	options
}: {
	t: ITranslateFunction;
	options: IKbOption[];
}): InputSchema[] => {
	return [
		{
			name: 'name',
			label: t('targeted_profile_name'),
			placeholder: t('enter'),
			inputType: INPUT_TYPE.TEXT,
			validations: [{rule: 'required'}]
		},
		{
			name: 'target_profile_type',
			label: t('inviews_type'),
			placeholder: t('select'),
			inputType: INPUT_TYPE.DROPDOWN,
			validations: [{rule: 'required'}],
			SWRConfig,
			options: () => options
		}
	];
};

export const getInviewTargetProfileTestPassSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'test_pass_percentage',
		label: t('test_pass_percentage'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [{rule: 'required'}],
		min: 0,
		max: 100
	};
};

export const getInviewTargetProfilePersonalityWeightSchema = ({
	t,
	personalityName
}: {
	t: ITranslateFunction;
	personalityName: string;
}): InputSchema => {
	return {
		name: `${personalityName}_weight`,
		label: t('weight'),
		placeholder: t('enter'),
		inputType: INPUT_TYPE.NUMBER,
		validations: [{rule: 'required'}],
		min: 0,
		max: 100
	};
};
