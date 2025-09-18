'use client';

import {Flex} from '@mantine/core';
import {useMediaQuery} from '@mantine/hooks';
import {
	getAddNewDictionaryButtonSchema,
	getSyncDictionaryButtonSchema
} from '@settings/_lib/utils/dictionary-schema';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {useTranslations} from 'next-intl';
import {KbButton, KbProtected} from '@bloovo/web-core/ui';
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
	const isMd = useMediaQuery('(max-width: 768px)');

	return (
		<Flex
			gap={{base: 'md', sm: 'sm'}}
			align="center"
			direction={{base: 'column', lg: 'row'}}
			justify="space-between"
			w="100%"
		>
			<Flex
				gap="sm"
				w={{base: '100%', lg: 'auto'}}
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
							...getSyncDictionaryButtonSchema({
								t,
								fullWidth: isMd
							}),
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
						schema={getAddNewDictionaryButtonSchema({
							t,
							fullWidth: isMd
						})}
						onClick={onClickAddButton}
					/>
				</KbProtected>
			</Flex>
		</Flex>
	);
};

export default DictionaryHeader;
