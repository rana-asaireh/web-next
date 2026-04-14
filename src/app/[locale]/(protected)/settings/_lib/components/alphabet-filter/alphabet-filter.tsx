'use client';

import {Group, ActionIcon, Text} from '@mantine/core';
import {useAlphabetFilter} from '@settings/_lib/hooks/use-alphabet-filter';
import {ReactNode} from 'react';

const AlphabetFilter = (): ReactNode => {
	const {alphabet, handleClick, isActiveLetter} = useAlphabetFilter();

	return (
		<Group gap="sm" wrap="wrap">
			{alphabet.map((letter) => (
				<ActionIcon
					key={letter}
					size="36"
					variant={isActiveLetter({letter}) ? '' : 'default'}
					c={isActiveLetter({letter}) ? 'white' : ''}
					bdrs="50%"
					bd="none"
					onClick={() => handleClick({letter})}
				>
					<Text fs="xl">{letter}</Text>
				</ActionIcon>
			))}
		</Group>
	);
};

export default AlphabetFilter;
