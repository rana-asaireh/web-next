'use client';

import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {
	IInviewsTargetProfileTypes,
	ITargetProfileType
} from '@settings/_lib/models/inviews.interface';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useLocale} from 'next-intl';
import {IKbOption} from '@bloovo/web-core/ui';

/**
 * @description
 * Fetches all available Target Profile Types
 * (e.g. PROFESSIONALS, MILITARY, SCHOOL_STUDENTS)
 */
export const useTargetProfileTypes = (): {
	targetProfileTypesOptions: IKbOption[];
	isLoading: boolean;
} => {
	const locale = useLocale();
	const {data, isLoading} = useKbFetch<IInviewsTargetProfileTypes>({
		url: INVIEWS_API_LINKS.GET_TARGET_PROFILE_TYPES
	});

	const formatTypesAsOptions = ({types}: {types: ITargetProfileType[]}) => {
		return types?.map((type) => ({
			label: getFieldTranslation({field: type, locale}) || type.name,
			value: type.key,
			id: type._id
		}));
	};

	return {
		targetProfileTypesOptions: formatTypesAsOptions({
			types: data?.docs || []
		}),
		isLoading
	};
};
