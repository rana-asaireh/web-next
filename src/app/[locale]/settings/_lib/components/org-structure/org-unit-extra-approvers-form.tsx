import {KbDynamicFormArray} from '@settings/_lib/components/kb-dynamic-form-array/kb-dynamic-form-array';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {getExtraApproverLevelSchema} from '@settings/_lib/utils/org-structure/org-structure-schema';
import {FieldArrayWithId} from 'react-hook-form';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {ReactNode} from 'react';

const OrgUnitExtraApproversForm = ({
	orgId,
	fields,
	counterValue,
	handleIncrement,
	handleDecrement,
	t
}: {
	orgId: string;
	fields: FieldArrayWithId[];
	counterValue: number;
	handleIncrement: () => void;
	handleDecrement: () => void;
	t: ITranslateFunction;
}): ReactNode => {
	return (
		<KbDynamicFormArray
			label={t('number_of_approvers')}
			counterValue={counterValue}
			onIncrement={handleIncrement}
			onDecrement={handleDecrement}
			fields={fields}
			required
			renderItem={(field, index) => (
				<KbInputsRenderer
					key={field.id}
					inputSchema={getExtraApproverLevelSchema({
						t,
						orgId,
						index
					})}
				/>
			)}
		/>
	);
};

export default OrgUnitExtraApproversForm;
