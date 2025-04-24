import {useState, useEffect} from 'react';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {IPermissions} from '@users/_lib/models/roles-permissions.interface';
import {ROLES_PERMISSIONS_APIS} from '@users/_lib/constants/apis';
import {useLocale} from 'next-intl';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import JbLabelWithIcon from '@/core/ui/components/jb-label-with-icon/jb-label-with-icon';
import {IJbCheckbox} from '@/core/ui/components/jb-inputs/jb-checkbox/models/jb-checkbox.interface';
import {PERMISSIONS_GROUPS_ICONS_MAP} from '@users/_lib/constants/permissions';

const usePermissions = (): {
	permissions: {
		optionsSchema: IJbCheckbox;
	}[];
	isLoading: boolean;
} => {
	const locale = useLocale().toUpperCase();
	const {data, isLoading} = useJbFetch<IPermissions[]>({
		url: ROLES_PERMISSIONS_APIS.GET_GENERAL_PERMISSIONS
	});
	const [permissions, setPermissions] = useState<
		{optionsSchema: IJbCheckbox}[]
	>([]);

	const formatPermissionsOptions = ({
		permissions
	}: {
		permissions: IPermissions['permissions'];
	}): IJbCheckbox['options'] => {
		return permissions?.map(
			({_id, key, translations, shouldSelect, shouldUnselect}) => ({
				id: _id,
				value: key,
				label:
					translations[locale as LanguagesAbbreviations]?.name || key,
				shouldSelect: shouldSelect || [],
				shouldUnSelect: shouldUnselect || []
			})
		);
	};

	const formatPermissions = (): {
		optionsSchema: IJbCheckbox;
	}[] => {
		return (
			data?.map((module) => ({
				optionsSchema: {
					inputType: INPUT_TYPE.CHECKBOX,
					name: module.name,
					iconLabel: (
						<JbLabelWithIcon
							icon={PERMISSIONS_GROUPS_ICONS_MAP[module.name]}
							label={
								module?.translations[
									locale as LanguagesAbbreviations
								]?.name || module.name
							}
						/>
					),
					size: 'xs',
					direction: 'row',
					type: 'indeterminateCheckbox',
					options: formatPermissionsOptions({
						permissions: module.permissions
					})
				}
			})) || []
		);
	};

	useEffect(() => {
		if (data) {
			setPermissions(formatPermissions());
		}
	}, [data]);

	return {permissions, isLoading};
};

export default usePermissions;
