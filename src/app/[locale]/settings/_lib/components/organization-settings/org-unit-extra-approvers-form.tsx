import {ReactNode} from 'react';
import {Control, FieldValues, UseFormSetValue} from 'react-hook-form';
import {IOrgUnitExtraApproversFormData} from '@settings/_lib/models/org-structure/org-structure.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import MultiSelectionDropdownApprovers from '@settings/_lib/components/dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';

const OrgUnitExtraApproversForm = ({
	control,
	setValue,
	t
}: {
	control: Control<IOrgUnitExtraApproversFormData>;
	setValue: UseFormSetValue<IOrgUnitExtraApproversFormData>;
	t: ITranslateFunction;
}): ReactNode => {
	return (
		<MultiSelectionDropdownApprovers
			name="currentFinalApprovers"
			counterName="approverLevelsCounter"
			control={control as unknown as Control<FieldValues>}
			setValue={setValue as unknown as UseFormSetValue<FieldValues>}
			label={t('number_of_approvers')}
			required
			dropdownConfig={{
				api: `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?limit=4000&status=active`,
				searchTermKey: 'name'
			}}
			t={t}
		/>
	);
};

export default OrgUnitExtraApproversForm;
