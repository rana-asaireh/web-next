'use client';

import {ReactNode} from 'react';
import {Group, Text} from '@mantine/core';
import {IconArrowLeft, IconArrowRight} from '@tabler/icons-react';
import {useRouter} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';
import {getDirection} from '@/core/utils/general';
import {DIRECTIONS} from '@/core/constants/general';
import {getRouteFromQueryParamsGlobalState} from '@/core/utils/query-params-global-state';

function JbBack({title, route}: {title?: string; route?: string}): ReactNode {
	const t = useTranslations('core');
	const router = useRouter();
	const locale = useLocale();
	title = title ?? t('back');
	const Component =
		getDirection({locale}) === DIRECTIONS.LTR
			? IconArrowLeft
			: IconArrowRight;

	// TODO : if we face any issue from back behavior we will rollback the solution
	// const isBackButtonShown = !!route;

	const handleBackArrowClicked = () => {
		if (route) {
			const cachedRouteQueryParams = getRouteFromQueryParamsGlobalState({
				pagePathname: route
			});
			const url = cachedRouteQueryParams
				? `${route}?${cachedRouteQueryParams.queryParams}`
				: route;
			router.push(url);
		} else {
			router.back();
		}
	};

	return (
		<Group>
			<Component
				cursor="pointer"
				onClick={() => handleBackArrowClicked()}
			/>
			<Text fw="bold">{title}</Text>
		</Group>
	);
}

export default JbBack;
