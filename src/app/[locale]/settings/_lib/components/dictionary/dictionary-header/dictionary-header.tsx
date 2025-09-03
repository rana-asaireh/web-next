'use client';

import {Box, Flex} from '@mantine/core';
import {
	getAddNewDictionaryButtonSchema,
	getDictionaryFilterFormSchema,
	getSyncDictionaryButtonSchema
} from '@settings/_lib/utils/dictionary-schema';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {useTranslations} from 'next-intl';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';
import {KbDrawerFilterWrapper} from '@core-adapter/_lib/components/kb-primary-filter-wrapper/kb-drawer-filter-wrapper';
import {useSearchParams} from 'next/navigation';
import {DICTIONARY_LINKS} from '../../../constants/api';
import {KbButton, TopSearchWrapper, KbProtected} from '@bloovo/web-core/ui';
import useLoggedInUserPermissions from '@/app/[locale]/(users)/_lib/hooks/use-logged-in-user-permissions';
import {DICTIONARY_PERMISSIONS} from '../../../permissions/dictionary.permissions';

const DictionaryHeader = ({
	onClickAddButton
}: {
	onClickAddButton: () => void;
}): React.ReactNode => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const t = useTranslations('settings_dictionary');
	const {isLoadingSyncDictionary, syncTranslation} = useDictionary();

	return (
		<>
			<TopSearchWrapper>
				<Flex
					gap={{base: 'md', sm: 'sm'}}
					align="center"
					direction={{base: 'column', sm: 'row'}}
					justify="space-between"
				>
					<Flex gap="xs" align="center" w="100%">
						<KbTopSearchPrimaryInput />
						<Box mb="sm">
							<KbDrawerFilterWrapper
								searchParamsUrl={Object.fromEntries(
									useSearchParams()?.entries()
								)}
								filterSchema={getDictionaryFilterFormSchema({
									t
								})}
								apiLink={
									DICTIONARY_LINKS.GET_DICTIONARY_CATEGORIES
								}
							/>
						</Box>
					</Flex>

					<Flex
						gap="sm"
						w={{base: '100%', sm: 'auto'}}
						direction={{base: 'column', sm: 'row'}}
						mb="sm"
					>
						<KbProtected
							requiredPermissions={DICTIONARY_PERMISSIONS.DICTIONARY_SYNC()}
							hasPermission={hasPermission}
							isAllowedUserTypeToPerformAction={
								isAllowedUserTypeToPerformAction
							}
						>
							<KbButton
								schema={{
									...getSyncDictionaryButtonSchema({t}),
									loading: isLoadingSyncDictionary,
									variant: 'light'
								}}
								onClick={syncTranslation}
							/>
						</KbProtected>

						<KbProtected
							requiredPermissions={DICTIONARY_PERMISSIONS.DICTIONARY_CREATE()}
							hasPermission={hasPermission}
							isAllowedUserTypeToPerformAction={
								isAllowedUserTypeToPerformAction
							}
						>
							<KbButton
								schema={getAddNewDictionaryButtonSchema({t})}
								onClick={onClickAddButton}
							/>
						</KbProtected>
					</Flex>
				</Flex>
			</TopSearchWrapper>
		</>
	);
};

export default DictionaryHeader;
