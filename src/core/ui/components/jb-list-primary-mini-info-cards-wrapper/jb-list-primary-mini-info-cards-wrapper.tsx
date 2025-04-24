import React, {ReactNode} from 'react';
import {Box} from '@mantine/core';
import JbLink from '@core/ui/components/jb-link/jb-link';
import {IMiniInfoCard} from '@core/ui/components/jb-list-primary-mini-info-cards-wrapper/models/jb-list-primary-mini-info-card.interface';
import JbMiniInfoCard from '@core/ui/components/jb-list-primary-mini-info-cards-wrapper/jb-mini-info-card';
import {ITranslateFunction} from '@core/models/translation.interface';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {CURSOR_TYPES, USER_TYPE} from '@/core/constants/general';

const JbListPrimaryMiniInfoCardsWrapper = ({
	miniInfoCards = [],
	t
}: {
	miniInfoCards: IMiniInfoCard[];
	t: ITranslateFunction;
}): ReactNode => {
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const miniCardsContent = miniInfoCards?.map((miniInfoCard) => {
		if (miniInfoCard.clickable) {
			const isHasPermission =
				hasPermission({
					requiredPermissions:
						miniInfoCard.requiredPermissions as string[]
				}) ||
				isAllowedUserTypeToPerformAction({
					userTypes: [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]
				});
			const cardLink = miniInfoCard?.link;

			return (
				<JbLink
					key={miniInfoCard.label}
					href={isHasPermission && cardLink ? cardLink : '#'}
					cursor={
						isHasPermission
							? CURSOR_TYPES.POINTER
							: CURSOR_TYPES.NOT_ALLOWED
					}
				>
					<JbMiniInfoCard
						miniCard={miniInfoCard}
						t={t}
					></JbMiniInfoCard>
				</JbLink>
			);
		} else {
			return (
				<Box key={miniInfoCard.label}>
					<JbMiniInfoCard
						miniCard={miniInfoCard}
						t={t}
					></JbMiniInfoCard>
				</Box>
			);
		}
	});

	return <>{miniCardsContent}</>;
};

export default JbListPrimaryMiniInfoCardsWrapper;
