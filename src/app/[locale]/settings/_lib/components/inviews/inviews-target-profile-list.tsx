'use client';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {ReactNode} from 'react';
import InviewsTargetProfileListHeader from './inviews-target-profile-list-header';
import {useLocale, useTranslations} from 'next-intl';
import {SimpleGrid} from '@mantine/core';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import useInviewsTargetProfile from '@settings/_lib/hooks/inviews/use-inviews-target-profile';
import {IInviewsTargetProfile} from '@settings/_lib/models/inviews.interface';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {IModalProps, TypeModal} from '@bloovo/web-core/ui';
import {INVIEWS_API_LINKS} from '@settings/_lib/constants/api';
import {SETTINGS_INVIEWS_PERMISSIONS} from '@settings/_lib/permissions/settings.inviews.permissions';
import {formatDate} from '@bloovo/web-core/utils';

const InviewTargetProfileList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): ReactNode => {
	const t = useTranslations('inviews');
	const locale = useLocale();
	const {
		isLoading,
		targetProfiles,
		data,
		apiUrl,
		onClickAddButton,
		onClickDeleteButton,
		onClickEditButton
	} = useInviewsTargetProfile({searchParams});

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={targetProfiles?.length}
			page={data?.page}
			pages={data?.pages}
			numberOfCards={12}
			span={{base: 12, sm: 6, lg: 4}}
			searchResetConfig={{
				keepQueryParams: ['record_status'],
				keysToRevalidate: [
					`${INVIEWS_API_LINKS.GET_INVIEWS_TARGET_PROFILES}?page=1`
				]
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
						<KbListSecondaryCard
							t={t}
							key={item._id}
							allowedUserTypes={[]}
							item={{
								...item,
								canDeleted:
									!item.deleted && !item?.is_ai_technical,
								canRestore: item.deleted,
								canEdit: !item.is_ai_technical
							}}
							subTitle={t('created_on', {
								date: formatDate({
									dateString: item?.created_at,
									locale
								})
							})}
							requiredPermissions={{
								add: SETTINGS_INVIEWS_PERMISSIONS.canAddInviewTargetProfiles()
									.requiredPermissions as string[],
								edit: SETTINGS_INVIEWS_PERMISSIONS.canEditInviewTargetProfiles()
									.requiredPermissions as string[],
								deleteRestore:
									SETTINGS_INVIEWS_PERMISSIONS.canDeleteInviewTargetProfiles()
										.requiredPermissions as string[]
							}}
							onClickDeleteButton={onClickDeleteButton}
							onClickEditButton={onClickEditButton}
							actionsModalSchema={{
								footer: (props: Partial<IModalProps>) => (
									<KbModalFooter
										{...props}
										modalSchema={{type: 'danger'}}
									/>
								),
								type: 'danger' as TypeModal,
								closeLabel: t('close')
							}}
						/>
					))}
				</SimpleGrid>
			)}
		</KbPrimaryListLayout>
	);
};

export default InviewTargetProfileList;
