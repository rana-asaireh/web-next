'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useLocale, useTranslations} from 'next-intl';
import {IconFileText} from '@tabler/icons-react';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {IHiringProgram} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {SETTINGS_HIRING_PROGRAM_PERMISSIONS} from '@settings/_lib/permissions/settings.hiring-program.permissions';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {HiringProgramHeaderActions} from '@settings/_lib/components/hiring-program/hiring-program-header-actions';
import {useHiringProgramList} from '@settings/_lib/hooks/hiring-program/use-hiring-program-list';
import {useHiringProgramActions} from '@settings/_lib/hooks/hiring-program/use-hiring-program-actions';
import {Errors} from '@bloovo/web-core/models';
import {HIRING_PROGRAM_API_LINKS} from '@settings/_lib/constants/api';

export const HiringProgramList = (): React.ReactElement => {
	const t = useTranslations('hiring_program');
	const locale = useLocale();
	const {hiringProgramListData, isLoadingHiringProgramList, hiringProgramListError} = useHiringProgramList();
	const {onClickCreateButton, onClickEditButton, onClickDeleteButton} = useHiringProgramActions();
	const {page, totalPages, totalDocs} = hiringProgramListData || {};
	const {docs: hiringPrograms} = hiringProgramListData || {};
	const requiredPermissions = {
		add: SETTINGS_HIRING_PROGRAM_PERMISSIONS.canViewHiringProgramsSettingsPage({}).requiredPermissions || [],
		edit: SETTINGS_HIRING_PROGRAM_PERMISSIONS.canViewHiringProgramsSettingsPage({}).requiredPermissions || [],
		deleteRestore:
			SETTINGS_HIRING_PROGRAM_PERMISSIONS.canViewHiringProgramsSettingsPage({}).requiredPermissions || []
	};

	return (
		<KbPrimaryListLayout
			isLoading={isLoadingHiringProgramList}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			error={hiringProgramListError as Errors | null}
			headerSecondaryChildren={<HiringProgramHeaderActions onClickCreateButton={onClickCreateButton} />}
			searchCustomConfigs={{customSearchKey: 'name'}}
			searchResetConfig={{keepQueryParams: ['name'], keysToRevalidate: [HIRING_PROGRAM_API_LINKS.GET_ALL]}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
				{hiringPrograms?.map((item: IHiringProgram) => {
					const name = getFieldTranslation({
						locale: locale,
						field: item,
						translationKey: 'name'
					});
					const createdOn = `${t('created_on')}: ${formatDate({dateString: item.created_at, locale})}`;

					return (
						<KbListSecondaryCard
							t={t}
							title={name}
							subTitle={createdOn}
							item={{
								...item,
								name: name,
								type: 'hiring_program',
								translations: {},
								canDeleted: !item?.deleted,
								canRestore: item?.deleted
							}}
							key={item._id}
							onClickEditButton={onClickEditButton}
							onClickDeleteButton={onClickDeleteButton}
							icon={<IconFileText stroke={1.5} size={20} />}
							requiredPermissions={requiredPermissions}
						/>
					);
				})}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};
