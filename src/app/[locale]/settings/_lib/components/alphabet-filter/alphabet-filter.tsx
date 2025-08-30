'use client';

import {Group, ActionIcon, Text} from '@mantine/core';
import {useAlphabetFilter} from '@settings/_lib/hooks/use-alphabet-filter';
import {ReactNode} from 'react';

const AlphabetFilter = (): ReactNode => {
	const {alphabet, activeLetter, handleClick} = useAlphabetFilter();

	return (
		<Group gap="sm" wrap="wrap">
			{alphabet.map((letter) => (
				<ActionIcon
					key={letter}
					size="sm"
					variant={activeLetter === letter ? '' : 'default'}
					c={activeLetter === letter ? 'white' : ''}
					style={{borderRadius: '50%'}}
					onClick={() => handleClick({letter})}
				>
					<Text fs="xl">{letter}</Text>
				</ActionIcon>
			))}
		</Group>
	);
};

export default AlphabetFilter;
