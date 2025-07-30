import {useState, useEffect} from 'react';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IPermissions} from '@users/_lib/models/roles-permissions.interface';
import {ROLES_PERMISSIONS_APIS} from '@users/_lib/constants/apis';
import {useLocale} from 'next-intl';
import {PERMISSIONS_GROUPS_ICONS_MAP} from '@users/_lib/constants/permissions';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbCheckbox} from '@bloovo/web-core/inputs';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {KbLabelWithIcon} from '@bloovo/web-core/ui';

const usePermissions = (): {
	permissions: {
		optionsSchema: IKbCheckbox;
	}[];
	isLoading: boolean;
} => {
	const locale = useLocale().toUpperCase();
	const {data, isLoading} = useKbFetch<IPermissions[]>({
		url: ROLES_PERMISSIONS_APIS.GET_GENERAL_PERMISSIONS
	});
	const [permissions, setPermissions] = useState<
		{optionsSchema: IKbCheckbox}[]
	>([]);

	const formatPermissionsOptions = ({
		permissions
	}: {
		permissions: IPermissions['permissions'];
	}): IKbCheckbox['options'] => {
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
		optionsSchema: IKbCheckbox;
	}[] => {
		return (
			data?.map((module) => ({
				optionsSchema: {
					inputType: INPUT_TYPE.CHECKBOX,
					name: module.name,
					iconLabel: (
						<KbLabelWithIcon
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
