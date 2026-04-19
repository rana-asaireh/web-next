import {Flex} from '@mantine/core';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {IDocumentFormCardProps} from '@agency/_lib/models/shared-documents.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {useLocale, useTranslations} from 'next-intl';
import {KbCardActionButton, KbTruncatedText} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconArrowBarToDown} from '@tabler/icons-react';
import React from 'react';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {FILES_ROUTES} from '@files/_lib/constants/routes.constants';
import {formatDate} from '@bloovo/web-core/utils';

export const SharedDocumentsCard = ({
	document,
	onClickEditButton,
	onClickDeleteButton,
	requiredPermissions
}: IDocumentFormCardProps): React.ReactElement => {
	const locale = useLocale();
	const t = useTranslations('agency');
	const {file_name, description, updated_at, deleted, file_key} = document;
	const documentRoute = getRouteWithLocale({route: `${FILES_ROUTES.VIEW}?fileKey=${file_key}`});
	const handleViewDocument = () => {
		window.open(documentRoute, '_blank', 'noopener,noreferrer');
	};

	return (
		<KbListPrimaryCard>
			<Flex justify="space-between" align="start" w="100%" gap="md" h="100%" wrap="nowrap" flex={1} miw={0}>
				<Flex gap={0} direction="column" flex={1} miw={0}>
					<KbTruncatedText tooltipText={file_name} textSchema={{fw: 'bold'}}>
						{file_name}
					</KbTruncatedText>
					<KbTruncatedText tooltipText={description} textSchema={{c: 'misc.5', size: 'sm'}}>
						{description}
					</KbTruncatedText>
					<KbTruncatedText
						tooltipText={formatDate({dateString: updated_at, locale})}
						textSchema={{c: 'misc.5', size: 'sm'}}
					>
						{formatDate({dateString: updated_at, locale})}
					</KbTruncatedText>
				</Flex>
				<Flex justify="center" mt="md">
					<KbListSecondaryCardActions
						item={{
							...document,
							canDeleted: !deleted,
							canRestore: deleted
						}}
						requiredPermissions={requiredPermissions}
						t={t}
						onClickDeleteButton={({actionType}) =>
							onClickDeleteButton({document, actionType: actionType as ActionType})
						}
						onClickEditButton={() => onClickEditButton({document})}
						extraActions={
							<KbCardActionButton
								color={LAYOUT_COLORS.BLACK}
								icon={IconArrowBarToDown}
								onClick={handleViewDocument}
							/>
						}
					/>
				</Flex>
			</Flex>
		</KbListPrimaryCard>
	);
};
