'use client';

import {Errors} from '@bloovo/web-core/models';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {SYSTEM_LANGUAGES_APIS} from '@system-admin/_lib/constants/apis';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {IconFileText} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import {getSystemLanguageCardItem, getSystemLanguageTitle} from '@system-admin/_lib/utils/languages';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import LanguagesHeader from '@system-admin/_lib/components/languages/languages-header';
import useSystemLanguageActions from '@system-admin/_lib/hooks/languages/use-system-language-actions';
import LanguagesModal from '@system-admin/_lib/components/languages/languages-modal';

const SystemAdminLanguagesPage = (): React.ReactNode => {
	const t = useTranslations('languages');
	const {allowedUserTypes = []} = SYSTEM_ADMIN_PERMISSIONS.canViewLanguagesTab();
	const {data, isLoading, error, url, selectedLanguage, isEditModalOpened, handleEdit, handleDelete, closeEditModal} =
		useSystemLanguageActions({});
	const {docs: languages = [], totalDocs = 0, page = 1, totalPages = 1} = data || {};
	const resolvedTotalDocs = totalDocs || languages.length;

	return (
		<>
			<KbPrimaryListLayout
				headerSecondaryChildren={<LanguagesHeader queryString={url} />}
				isLoading={isLoading}
				error={error as Errors}
				totalDocs={resolvedTotalDocs}
				page={page}
				pages={totalPages}
				numberOfCards={10}
				span={{base: 12, md: 6}}
				searchCustomConfigs={{customSearchKey: 'name'}}
				searchResetConfig={{keysToRevalidate: [SYSTEM_LANGUAGES_APIS.LIST]}}
			>
				<SimpleGrid cols={{base: 1, md: 2}}>
					{languages.map((language) => {
						const item = getSystemLanguageCardItem(language);

						return (
							<KbListSecondaryCard
								key={`${language._id}-${language.deleted ? 'deleted' : 'active'}`}
								item={item}
								allowedUserTypes={allowedUserTypes}
								icon={<IconFileText size={20} stroke={2} />}
								titleSchema={{fw: 'normal'}}
								title={getSystemLanguageTitle({language, t})}
								itemTitle={language.name}
								actionsModalSchema={{submitLabel: t('submit')}}
								t={t}
								onClickEditButton={() => handleEdit({item})}
								onClickDeleteButton={({actionType}) =>
									handleDelete({actionType: actionType as ActionType, item})
								}
							/>
						);
					})}
				</SimpleGrid>
			</KbPrimaryListLayout>

			<LanguagesModal opened={isEditModalOpened} onCloseAction={closeEditModal} language={selectedLanguage} />
		</>
	);
};

export default SystemAdminLanguagesPage;
