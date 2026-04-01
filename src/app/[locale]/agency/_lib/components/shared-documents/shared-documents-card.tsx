import {Flex, Text} from '@mantine/core';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {IDocumentFormCardProps} from '@agency/_lib/models/shared-documents.interface';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {useTranslations} from 'next-intl';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconArrowBarToDown} from '@tabler/icons-react';
import React from 'react';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {FILES_ROUTES} from '@files/_lib/constants/routes.constants';

export const SharedDocumentsCard = ({
	document,
	requiredPermissions,
	onClickEditButton,
	onClickDeleteButton
}: IDocumentFormCardProps): React.ReactElement => {
	const t = useTranslations('agency');
	const {file_name, description, updated_at, deleted, file_key} = document;
	const documentRoute = getRouteWithLocale({route: `${FILES_ROUTES.DOWNLOAD}?fileKey=${file_key}`});
	const handleViewDocument = () => {
		window.open(documentRoute, '_blank', 'noopener,noreferrer');
	};

	return (
		<KbListPrimaryCard>
			<Flex justify="space-between" wrap="nowrap" align="start" w="100%" gap="md" h="100%">
				<Flex wrap="nowrap" h="100%" flex={1} miw={0} gap="sm">
					<Flex gap={0} direction="column" flex={1} miw={0}>
						<Text fw="bold" truncate={true} lineClamp={1}>
							{file_name}
						</Text>
						<Text size="sm" c="misc.5" span>
							{description}
						</Text>
						<Text size="sm" c="misc.5" span>
							{updated_at}
						</Text>
					</Flex>
					<Flex justify="center" mt="md">
						<KbListSecondaryCardActions
							requiredPermissions={requiredPermissions}
							item={{
								...document,
								canDeleted: !deleted,
								canRestore: deleted
							}}
							t={t}
							onClickDeleteButton={({actionType, item: _item}) =>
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
			</Flex>
		</KbListPrimaryCard>
	);
};
