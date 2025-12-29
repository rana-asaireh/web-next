'use client';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {ReactNode} from 'react';
import InviewsTargetProfileListHeader from './inviews-target-profile-list-header';
import {useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import useInviewsTargetProfile from '@settings/_lib/hooks/inviews/use-inviews-target-profile';
import {IInviewsTargetProfile} from '@settings/_lib/models/inviews.interface';
import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import InviewsTargetProfileCard from './inviews-target-profile-card';

const InviewTargetProfileList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const t = useTranslations('inviews');
	const {
		isLoading,
		targetProfiles,
		data,
		apiUrl,
		onClickAddButton,
		onClickDeleteButton,
		onClickEditButton
	} = useInviewsTargetProfile({searchParams, t});

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={targetProfiles?.length}
			page={data?.page}
			pages={data?.pages}
			numberOfCards={12}
			span={{base: 12, sm: 6, lg: 4}}
			searchResetConfig={{
				keepQueryParams: ['status', 'name'],
				keysToRevalidate: [
					`${INVIEWS_API_LINKS.GET_INVIEWS_TARGET_PROFILES}?page=1`
				]
			}}
			searchCustomConfigs={{
				customSearchKey: 'name'
			}}
			headerSecondaryChildren={
				<InviewsTargetProfileListHeader
					t={t}
					onClickAddButton={onClickAddButton}
					revalidateApiKey={apiUrl}
				/>
			}
		>
			{!!targetProfiles?.length && (
				<SimpleGrid spacing="sm" cols={{base: 1, sm: 2, lg: 3}}>
					{targetProfiles.map((item: IInviewsTargetProfile) => (
						<InviewsTargetProfileCard
							key={item._id}
							item={item}
							onClickDeleteButton={onClickDeleteButton}
							onClickEditButton={onClickEditButton}
						/>
					))}
				</SimpleGrid>
			)}
		</KbPrimaryListLayout>
	);
};

export default InviewTargetProfileList;
