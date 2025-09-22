'use client';

import {Flex} from '@mantine/core';
import {
	getAddNewDictionaryButtonSchema,
	getSyncDictionaryButtonSchema
} from '@settings/_lib/utils/dictionary-schema';
import useDictionary from '@settings/_lib/components/dictionary/hooks/use-dictionary';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {DICTIONARY_PERMISSIONS} from '@settings/_lib/permissions/dictionary.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useScreen} from '@bloovo/web-core/hooks';

const DictionaryHeader = ({
	onClickAddButton
}: {
	onClickAddButton: () => void;
}): React.ReactNode => {
	const t = useTranslations('settings_dictionary');
	const {isLoadingSyncDictionary, syncTranslation} = useDictionary();
	const {isMediumScreen} = useScreen();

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
					{...DICTIONARY_PERMISSIONS.isViewDictionarySyncPage()}
				>
					<KbButton
						schema={{
							...getSyncDictionaryButtonSchema({
								t,
								fullWidth: isMediumScreen
							}),
							loading: isLoadingSyncDictionary,
							variant: 'light'
						}}
						onClick={syncTranslation}
					/>
				</KbProtected>

				<KbProtected
					{...DICTIONARY_PERMISSIONS.isViewDictionaryCreatePage()}
				>
					<KbButton
						schema={getAddNewDictionaryButtonSchema({
							t,
							fullWidth: isMediumScreen
						})}
						onClick={onClickAddButton}
					/>
				</KbProtected>
			</Flex>
		</Flex>
	);
};

export default DictionaryHeader;
