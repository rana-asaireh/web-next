import {Divider, Flex, ScrollArea, Stack, Text} from '@mantine/core';
import {ReactNode} from 'react';
import JbCopy from '@/core/ui/components/jb-copy/jb-copy';
import {useTranslations} from 'next-intl';
import useJbFetch from '@/core/hooks/use-jb-fetch';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';

const OfferLetterVariablesList = (): ReactNode => {
	const t = useTranslations('offer_letters');
	const {data} = useJbFetch<{name: string}[]>({
		url: `${OFFERS_SETTINGS_API_LINKS.GET_OFFER_LETTERS_VARIABLES}`
	});

	return (
		<ScrollArea h="90vh">
			<Stack gap={0}>
				<Text fw="bold" fz={14} p="md">
					{t('list_of_variables')}
				</Text>
				<Divider />
				{data?.map((offerLetterVariable, index) => {
					return (
						<Flex direction="column" key={index}>
							<JbCopy
								fullWidth={true}
								variable={offerLetterVariable?.name}
							/>
							<Divider />
						</Flex>
					);
				})}
			</Stack>
		</ScrollArea>
	);
};

export default OfferLetterVariablesList;
