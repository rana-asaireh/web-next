import {useState, useMemo, useCallback, useEffect} from 'react';
import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IInviewsTargetProfileTypes,
	ITargetProfileType
} from '@settings/_lib/models/inviews.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {IKbOption} from '@bloovo/web-core/ui';
import {IS_MILITARY_INVIEWS_TARGET_PROFILE_TYPE} from '@settings/_lib/constants/inviews.constant';

/**
 * @description
 * Fetches all available Target Profile Types
 * (e.g. PROFESSIONALS, MILITARY, SCHOOL_STUDENTS)
 * and provides a selected option state with backend key tracking.
 */
export const useTargetProfileTypes = ({
	initialTypeId
}: {
	initialTypeId?: string;
}): {
	targetProfileTypesOptions: IKbOption[];
	isLoading: boolean;
	selectedTypeKey: string;
	visibleFields: string[];
	selectedTypeId: string;
	handleSelectedTargetProfileType: ({value}: {value: string}) => void;
} => {
	const locale = useLocale();
	const {data, isLoading} = useKbFetch<IInviewsTargetProfileTypes>({
		url: INVIEWS_API_LINKS.GET_TARGET_PROFILE_TYPES
	});

	const [selectedTypeKey, setSelectedTypeKey] =
		useState<string>('PROFESSIONALS');
	const [selectedTypeId, setSelectedTypeId] = useState<string>('');

	useEffect(() => {
		const matchedTargetProfileType = data?.docs?.find(
			(type) => type._id === initialTypeId || type.key === initialTypeId
		);
		if (matchedTargetProfileType?.key) {
			setSelectedTypeKey(matchedTargetProfileType.key);
		}
		setSelectedTypeId(initialTypeId || '');
	}, [data, initialTypeId]);

	const formatTypesAsOptions = useCallback(
		({types}: {types: ITargetProfileType[]}) =>
			types?.map((type) => ({
				label: getFieldTranslation({field: type, locale}) || type.name,
				value: type._id,
				id: type._id
			})),
		[locale]
	);

	const targetProfileTypesOptions = useMemo(
		() => formatTypesAsOptions({types: data?.docs || []}),
		[data, formatTypesAsOptions]
	);

	const handleSelectedTargetProfileType = useCallback(
		({value}: {value: string}) => {
			if (!data?.docs?.length) return;
			const selectedType = data.docs.find((item) => item._id === value);
			setSelectedTypeKey(selectedType?.key || 'PROFESSIONALS');
			setSelectedTypeId(selectedType?._id || '');
		},
		[data]
	);

	// Determine visible fields based on selected type
	const visibleFields = useMemo(() => {
		const baseFields = ['name', 'target_profile_type'];
		if (
			IS_MILITARY_INVIEWS_TARGET_PROFILE_TYPE({
				type: selectedTypeKey
			})
		) {
			return [...baseFields, 'test_pass_percentage'];
		}

		return baseFields;
	}, [selectedTypeKey]);

	return {
		targetProfileTypesOptions,
		isLoading,
		selectedTypeKey,
		visibleFields,
		selectedTypeId,
		handleSelectedTargetProfileType
	};
};
