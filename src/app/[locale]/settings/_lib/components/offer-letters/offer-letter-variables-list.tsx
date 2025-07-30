import {Divider, Flex, ScrollArea, Stack, Text} from '@mantine/core';
import {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {KbCopy} from '@bloovo/web-core/ui';

const OfferLetterVariablesList = (): ReactNode => {
	const t = useTranslations('offer_letters');
	const {data} = useKbFetch<{name: string}[]>({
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
							<KbCopy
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
