import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbTableHead, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import dayjs from 'dayjs';

export const getBannedCandidateTableHeadSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbTableHead => [
	{key: 'candidate_id', value: t('candidate_id')},
	{key: 'ban_end_date', value: t('end_date')},
	{key: 'ban_reason', value: t('reason')},
	{key: 'actions', value: t('actions')}
];

export const getInputSchemaBannedCandidateForm = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			label: t('candidate_id'),
			name: 'candidate_id',
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DATE_PICKER,
			name: 'end_date',
			label: t('end_date'),
			placeholder: t('select'),
			minDate: dayjs(new Date()).add(1, 'day').toDate()
		},
		{
			inputType: INPUT_TYPE.TEXT_AREA,
			name: 'reason',
			placeholder: t('enter'),
			label: t('reason'),
			size: 'md',
			minRows: 5,
			validations: [{rule: 'required'}, {rule: 'min', value: 10}]
		}
	];
};
