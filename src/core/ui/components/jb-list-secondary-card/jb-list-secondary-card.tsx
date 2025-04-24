'use client';

import {Group, Title, ThemeIcon, Grid, GridCol} from '@mantine/core';
import {useLocale} from 'next-intl';
import JbListPrimaryCard from '../jb-list-primary-card/jb-list-primary-card';
import JbListSecondaryCardActions from './jb-list-secondary-card-actions';
import {IJbListSecondaryCardActions} from './models/jb-list-secondary-card-interface';
import {getJbListSecondaryCardName} from '@/core/utils/list-secondary-card';

const JbListSecondaryCard = ({
	item,
	icon,
	requiredPermissions,
	t,
	onClickDeleteButton,
	onClickEditButton
}: IJbListSecondaryCardActions): React.ReactNode => {
	const locale = useLocale();

	return (
		<JbListPrimaryCard schema={{shadow: 'none'}}>
			<Grid>
				<GridCol span={8}>
					<Group wrap="nowrap">
						{icon && (
							<ThemeIcon size="lg" variant="light">
								{icon}
							</ThemeIcon>
						)}
						<Title size="sm" className="text-ellipsis">
							{getJbListSecondaryCardName({locale, item})}
						</Title>
					</Group>
				</GridCol>
				<GridCol span={4}>
					<JbListSecondaryCardActions
						requiredPermissions={requiredPermissions}
						item={item}
						t={t}
						onClickDeleteButton={onClickDeleteButton}
						onClickEditButton={onClickEditButton}
					/>
				</GridCol>
			</Grid>
		</JbListPrimaryCard>
	);
};

export default JbListSecondaryCard;
