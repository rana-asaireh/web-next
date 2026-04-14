import {useWatch, useFormContext} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {
	IOrgUnitFormData,
	IUseOrgUnitApproverProps,
	IUseOrgUnitApproverReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';

export const useOrgUnitApprover = ({
	name,
	levelsName,
	counterName,
	label
}: IUseOrgUnitApproverProps): IUseOrgUnitApproverReturn => {
	const t = useTranslations('org_structure_settings');
	const {control, setValue} = useFormContext<IOrgUnitFormData>();

	const multiLevelFieldName = `${name}_multi_level` as keyof IOrgUnitFormData;
	const isMultiLevel = useWatch({
		control,
		name: multiLevelFieldName
	});

	const apiUrl = ORG_STRUCTURE_API_LINKS.GET_ORG_APPROVERS;

	return {
		t,
		control,
		setValue,
		isMultiLevel: Boolean(isMultiLevel),
		config: {
			name: levelsName,
			counterName,
			label
		},
		apiUrl,
		multiLevelFieldName
	};
};
