import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';

export const getCandidateCheckboxSchema = ({candidateId}: {candidateId: string}): InputSchema => {
	return {
		inputType: INPUT_TYPE.CHECKBOX,
		name: 'listCheckboxCards',
		options: [
			{
				id: candidateId,
				label: '',
				value: candidateId
			}
		]
	};
};
